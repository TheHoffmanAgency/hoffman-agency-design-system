#!/usr/bin/env python3
"""Build the Hoffman PowerPoint template (templates/powerpoint/Hoffman.potx).

The binary template POWERPOINT.md describes: the theme from its Section 2 table,
one slide master, and named slide layouts that implement the contracts in
templates/powerpoint/layout-manifest.json, with example slides.

Geometry is authored in px on the 1920x1080 canvas (1pt = 2px) and converted to
EMU, so it reads the same as templates/deck/Deck.dc.html.

    python3 tools/build_powerpoint_template.py             # writes Hoffman.potx, Hoffman.pptx + potx-index.json
    python3 tools/build_powerpoint_template.py --pptx X    # also a copy at X, for rendering checks

Hoffman.pptx is the same file declared as a presentation, because python-pptx refuses to open a .potx.

The package itself needs only the standard library. The example slides need
python-pptx (tools/requirements.txt); without it the template is written with a
single cover slide and the script says so.
"""

import argparse
import json
import os
import shutil
import zipfile
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'templates', 'powerpoint')
MEDIA_DIR = os.path.join(OUT_DIR, 'media')  # PNG renders of the approved SVGs in assets/

EMU = 6350  # 1px on the 1920x1080 canvas (13.333in x 7.5in)
W, H, M = 1920, 1080, 72

# ---------------------------------------------------------------- brand tokens
NAVY, LIME, LAV, PURPLE, CYAN, TEAL = '182D43', 'D2EB00', 'CB65FF', '6103B9', '86FFF1', '145F7B'
PAPER, WHITE, SAND = 'FAFAF7', 'FFFFFF', 'F1EFE7'
NAVY800, NAVY600, NAVY500, NAVY400, NAVY200 = '12253A', '233E58', '35526F', '5A7591', 'C8D2DD'
STONE100, LIME600, LIME050 = 'F3F2ED', '687600', 'FAFCE0'

# Theme slots exactly as the table in POWERPOINT.md Section 2.
THEME = [('dk1', NAVY), ('lt1', WHITE), ('dk2', NAVY), ('lt2', PAPER),
         ('accent1', LIME), ('accent2', LAV), ('accent3', PURPLE), ('accent4', CYAN),
         ('accent5', TEAL), ('accent6', LIME600), ('hlink', TEAL), ('folHlink', PURPLE)]
SCHEME = {NAVY: 'tx1', WHITE: 'bg1', PAPER: 'bg2', LIME: 'accent1', LAV: 'accent2',
          PURPLE: 'accent3', CYAN: 'accent4', TEAL: 'accent5', LIME600: 'accent6'}
CUSTOM = [('Navy 800', NAVY800), ('Navy 500', NAVY500), ('Navy 400', NAVY400), ('Navy 200', NAVY200),
          ('Sand', SAND), ('Stone 100', STONE100)]
# The font for each script, as in colors_and_type.css > Other languages. PowerPoint picks one by its language settings
# as long as <a:ea> stays empty: a name there would put one font on Japanese, Korean and Chinese alike.
SCRIPTS = [('Jpan', 'M PLUS 2'), ('Hang', 'Noto Sans KR'), ('Hans', 'Noto Sans SC'), ('Hant', 'Noto Sans TC'),
           ('Thai', 'Noto Sans Thai'), ('Viet', 'Noto Sans')]

# Slide type tiers in pt (layout-manifest.json > typeTiers; px / 2), biased to the top of each range.
# A layout uses at most three of these; a stat or giant word is the allowed fourth.
LABEL, BODY, SUBHEAD, TITLE = 12, 18, 22, 40
STATEMENT, DIVIDER, COVER, GIANT, STAT = 62, 66, 88, 180, 76
XBOLD, SEMI = 'Poppins ExtraBold', 'Poppins SemiBold'   # real weights, not a bold flag (POWERPOINT.md Section 3)
LOGO_RATIO = 4.645991                                    # horizontal wordmark, assets/asset-manifest.json
LOGO_W = 240                                             # recommendedChromeWidth

# Per-surface colour roles. Every pair clears WCAG AA at the size it is used.
# `logo` follows asset-manifest.json > surfaceToLogo.
SURFACES = {
    'paper':    dict(bg=PAPER,  fg=NAVY,  body=NAVY,  soft=NAVY500, label=NAVY500, accent=PURPLE, page=NAVY400, rule=NAVY200, slot=STONE100, logo='navy-lime'),
    'navy':     dict(bg=NAVY,   fg=PAPER, body=PAPER, soft=NAVY200, label=NAVY200, accent=LIME,   page=NAVY200, rule=NAVY600, slot=NAVY800,  logo='white'),
    'lime':     dict(bg=LIME,   fg=NAVY,  body=NAVY,  soft=NAVY,    label=NAVY,    accent=PURPLE, page=NAVY,    rule=NAVY,    slot=WHITE,    logo='navy'),
    'purple':   dict(bg=PURPLE, fg=PAPER, body=PAPER, soft=PAPER,   label=LIME,    accent=LIME,   page=PAPER,   rule=LAV,     slot=NAVY800,  logo='white'),
    'teal':     dict(bg=TEAL,   fg=PAPER, body=PAPER, soft=PAPER,   label=CYAN,    accent=CYAN,   page=PAPER,   rule=CYAN,    slot=NAVY800,  logo='white'),
    'lavender': dict(bg=LAV,    fg=NAVY,  body=NAVY,  soft=NAVY,    label=NAVY,    accent=PURPLE, page=NAVY,    rule=NAVY,    slot=WHITE,    logo='white'),
    'cyan':     dict(bg=CYAN,   fg=NAVY,  body=NAVY,  soft=NAVY,    label=NAVY,    accent=PURPLE, page=NAVY,    rule=NAVY,    slot=WHITE,    logo='navy'),
}

A = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"'
R = 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
P = 'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"'
XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'


# ---------------------------------------------------------------- xml helpers
def clr(hexval, alpha=None):
    a = '<a:alpha val="%d"/>' % (alpha * 1000) if alpha is not None else ''
    if hexval in SCHEME:
        return '<a:schemeClr val="%s">%s</a:schemeClr>' % (SCHEME[hexval], a) if a else '<a:schemeClr val="%s"/>' % SCHEME[hexval]
    return '<a:srgbClr val="%s">%s</a:srgbClr>' % (hexval, a) if a else '<a:srgbClr val="%s"/>' % hexval


def fill(hexval, alpha=None):
    return '<a:solidFill>%s</a:solidFill>' % clr(hexval, alpha)


def xfrm(x, y, w, h):
    return '<a:xfrm><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></a:xfrm>' % tuple(round(v * EMU) for v in (x, y, w, h))


def rpr(tag, size, color, bold=False, italic=False, caps=False, spc=0, font=None):
    attrs = 'sz="%d" b="%d" i="%d"' % (round(size * 100), 1 if bold else 0, 1 if italic else 0)
    if caps:
        attrs += ' cap="all"'
    if spc:
        attrs += ' spc="%d"' % round(spc)
    latin = '<a:latin typeface="%s"/>' % (font or '+mn-lt')
    return '<a:%s %s>%s%s</a:%s>' % (tag, attrs, fill(color), latin, tag)


def level(n, size, color, bold=False, italic=False, caps=False, spc=0, font=None, align='l',
          ln=100, before=0, after=0, bullet=None, bullet_color=None, indent=0):
    """One <a:lvlNpPr>. `bullet` is None, a character, or 'num'. `indent` is the hanging indent in px."""
    mar = (n - 1) * 0 + indent
    out = '<a:lvl%dpPr marL="%d" indent="%d" algn="%s">' % (n, mar * EMU, -indent * EMU if bullet else 0, align)
    out += '<a:lnSpc><a:spcPct val="%d"/></a:lnSpc>' % (ln * 1000)
    out += '<a:spcBef><a:spcPts val="%d"/></a:spcBef><a:spcAft><a:spcPts val="%d"/></a:spcAft>' % (before * 100, after * 100)
    if bullet:
        out += '<a:buClr>%s</a:buClr>' % clr(bullet_color or color)
        out += '<a:buFont typeface="Arial"/>'
        out += '<a:buAutoNum type="arabicPeriod"/>' if bullet == 'num' else '<a:buChar char="%s"/>' % bullet
    else:
        out += '<a:buNone/>'
    out += rpr('defRPr', size, color, bold, italic, caps, spc, font)
    return out + '</a:lvl%dpPr>' % n


class Layout:
    """Collects shapes for one slide layout."""

    def __init__(self, name, surface, use, kind=None, base=None):
        self.name, self.surface, self.use, self.kind = name, surface, use, kind
        self.base = base or name.split(' ')[0]
        self.s = SURFACES[surface]
        self.shapes, self.media, self.index = [], [], []
        self._id = 1

    def nid(self):
        self._id += 1
        return self._id

    # -- placeholders ---------------------------------------------------------
    def text(self, role, ph, x, y, w, h, levels, prompt, anchor='t', box=None, inset=(0, 0, 0, 0),
             idx=None, words=None, alpha=None, line=None):
        sid = self.nid()
        ph_attr = 'type="%s"' % ph if idx is None else 'type="%s" idx="%d"' % (ph, idx)
        if ph == 'obj':
            ph_attr = 'idx="%d"' % idx
        sp_fill = fill(box, alpha) if box else ''
        if line:
            sp_fill += '<a:ln w="%d">%s</a:ln>' % (round(line[1] * EMU), fill(line[0]))
        ins = 'lIns="%d" tIns="%d" rIns="%d" bIns="%d"' % tuple(v * EMU for v in inset)
        self.shapes.append(
            '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
            '<p:nvPr><p:ph %s/></p:nvPr></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>%s</p:spPr>'
            '<p:txBody><a:bodyPr vert="horz" wrap="square" %s rtlCol="0" anchor="%s"><a:noAutofit/></a:bodyPr>'
            '<a:lstStyle>%s</a:lstStyle><a:p><a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r></a:p></p:txBody></p:sp>'
            % (sid, escape(role), ph_attr, xfrm(x, y, w, h), sp_fill, ins, anchor, levels, escape(prompt)))
        self.index.append(dict(role=role, type=ph, idx=idx, prompt=prompt, **({'max_words': words} if words else {})))

    def picture(self, role, idx, x, y, w, h, prompt, slot=True):
        """Picture placeholder. No outline (it would frame the inserted image); photo slots get a quiet fill."""
        sid = self.nid()
        s = self.s
        sp_fill = fill(s['slot']) if slot else '<a:noFill/>'
        lab = NAVY200 if (slot and s['slot'] == NAVY800) else (NAVY500 if slot else s['soft'])
        self.shapes.append(
            '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
            '<p:nvPr><p:ph type="pic" idx="%d"/></p:nvPr></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>%s</p:spPr>'
            '<p:txBody><a:bodyPr lIns="%d" tIns="%d" rIns="%d" bIns="%d" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle>%s</a:lstStyle>'
            '<a:p><a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r></a:p></p:txBody></p:sp>'
            % (sid, escape(role), idx, xfrm(x, y, w, h), sp_fill, 24 * EMU, 24 * EMU, 24 * EMU, 24 * EMU,
               level(1, LABEL, lab, align='ctr'), escape(prompt)))
        self.index.append(dict(role=role, type='pic', idx=idx, prompt=prompt))

    def page_number(self, x=W - M - 100, align='r', color=None):
        sid = self.nid()
        self.shapes.append(
            '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="Slide number"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
            '<p:nvPr><p:ph type="sldNum" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'
            '<p:txBody><a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="b"><a:noAutofit/></a:bodyPr><a:lstStyle>%s</a:lstStyle>'
            '<a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr lang="en-US"/><a:t>&#8249;#&#8250;</a:t></a:fld>'
            '<a:endParaRPr lang="en-US"/></a:p></p:txBody></p:sp>'
            % (sid, xfrm(x, 1004, 100, 28), level(1, 10, color or self.s['page'], align=align)))

    # -- static art -----------------------------------------------------------
    def rect(self, x, y, w, h, color, name='Shape'):
        self.shapes.append(
            '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr>'
            '<p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>%s<a:ln><a:noFill/></a:ln></p:spPr></p:sp>'
            % (self.nid(), name, xfrm(x, y, w, h), fill(color)))

    def image(self, filename, x, y, w, h, name, alpha=None):
        if filename not in self.media:
            self.media.append(filename)
        rid = 'rId%d' % (self.media.index(filename) + 2)
        fade = '<a:alphaModFix amt="%d"/>' % (alpha * 1000) if alpha else ''
        blip = '<a:blip r:embed="%s">%s</a:blip>' % (rid, fade) if fade else '<a:blip r:embed="%s"/>' % rid
        self.shapes.append(
            '<p:pic><p:nvPicPr><p:cNvPr id="%d" name="%s" descr="%s"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr>'
            '<p:nvPr userDrawn="1"/></p:nvPicPr><p:blipFill>%s<a:stretch><a:fillRect/></a:stretch></p:blipFill>'
            '<p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'
            % (self.nid(), name, name, blip, xfrm(x, y, w, h)))

    def logo(self, x=M):
        """Page-chrome wordmark: one size and position, height derived from the manifest ratio, variant by surface."""
        h = LOGO_W / LOGO_RATIO
        self.image('logo-horizontal-%s.png' % self.s['logo'], x, H - 40 - h, LOGO_W, h, 'The Hoffman Agency')

    def storyline(self, alpha=None):
        """Full-frame line as a background layer. Full strength once per deck; elsewhere faded (POWERPOINT.md Section 5)."""
        self.image('storyline-line-lime.png', 0, 0, W, H, 'Storyline', alpha)

    def connector(self, x1, x2, y, color=NAVY400):
        """An arrow that runs edge to edge between two nodes (POWERPOINT.md Section 6)."""
        self.shapes.append(
            '<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="%d" name="Connector"/><p:cNvCxnSpPr/><p:nvPr userDrawn="1"/></p:nvCxnSpPr>'
            '<p:spPr>%s<a:prstGeom prst="straightConnector1"><a:avLst/></a:prstGeom><a:ln w="%d">%s<a:tailEnd type="triangle" w="med" len="med"/></a:ln></p:spPr></p:cxnSp>'
            % (self.nid(), xfrm(x1, y, x2 - x1, 0), 4 * EMU, fill(color)))

    # -- shared text recipes --------------------------------------------------
    def eyebrow(self, x=M, y=M, w=1200, color=None, prompt='EYEBROW · 2-4 WORDS', words=4):
        self.text('Eyebrow', 'body', x, y, w, 30, level(1, LABEL, color or self.s['label'], bold=True, caps=True, spc=150),
                  prompt, idx=13, words=words)

    def title(self, x, y, w, h, size=TITLE, color=None, anchor='t', ph='title', align='l',
              prompt='Headline with a point of view, max 8 words', box=None, inset=(0, 0, 0, 0), alpha=None, ln=82, words=8):
        track = -size * (3.0 if size >= 80 else 2.5 if size >= 50 else 2.0)
        self.text('Title', ph, x, y, w, h,
                  level(1, size, color or self.s['fg'], bold=size < 60, spc=track, font=XBOLD if size >= 60 else '+mj-lt', ln=ln, align=align),
                  prompt, anchor=anchor, box=box, inset=inset, alpha=alpha, words=words)

    def header(self, w=1500, prompt='Headline with a point of view, max 8 words'):
        self.eyebrow()
        self.title(M, 116, w, 200, prompt=prompt)

    def body_levels(self, color=None, soft=None, size=BODY, listed=False, lead=False, after=8):
        """lvl1 paragraph (or bullet when `listed`, or bold lead when `lead`); lvl2 is the brand bullet / supporting line."""
        s = self.s
        color, soft = color or s['body'], soft or s['soft']
        if lead:
            return (level(1, size, color, bold=True, ln=95, after=6)
                    + level(2, size, soft, after=after + 8)
                    + level(3, size, soft, bullet='•', bullet_color=s['accent'], indent=30, after=after))
        if listed:
            return (level(1, size, color, bullet='•', bullet_color=s['accent'], indent=30, after=after + 4)
                    + level(2, size, soft, bullet='–', bullet_color=s['accent'], indent=30, after=after))
        return (level(1, size, color, after=after + 4)
                + level(2, size, color, bullet='•', bullet_color=s['accent'], indent=30, after=after)
                + level(3, size, soft, bullet='–', bullet_color=s['accent'], indent=30, after=after))

    # -- output ---------------------------------------------------------------
    def xml(self):
        t = ' type="%s"' % self.kind if self.kind else ''
        return (XML + '<p:sldLayout %s %s %s%s preserve="1" userDrawn="1"><p:cSld name="%s">'
                '<p:bg><p:bgPr>%s<a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
                '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
                '%s</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'
                % (A, R, P, t, escape(self.name), fill(self.s['bg']), ''.join(self.shapes)))

    def rels(self):
        out = '<Relationship Id="rId1" Type="%s/slideMaster" Target="../slideMasters/slideMaster1.xml"/>' % REL
        for i, f in enumerate(self.media):
            out += '<Relationship Id="rId%d" Type="%s/image" Target="../media/%s"/>' % (i + 2, REL, f)
        return XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s</Relationships>' % out


# ============================================================ SPEC: the layouts
IMG = {  # art-direction prompt per slot shape: Type · Aspect · generate WxHpx (AGENTS.md Section 4)
    'tall':   'Image · 4:5 · generate 1080×1350px — candid, natural light, bright, neutral white balance, business-casual',
    'narrow': 'Image · 3:4 · generate 1080×1440px — candid, natural light, bright, neutral white balance, business-casual',
    'half':   'Image · 1:1 · generate 1280×1280px — candid, natural light, bright, neutral white balance, business-casual',
    'wide':   'Image · 16:9 · generate 1920×1080px — candid, natural light, bright, neutral white balance, business-casual',
    'emoji':  'Fluent emoji (PNG from assets/emoji/3d)',
}
COLS = [M, 680, 1288]  # three-column grid, 560 wide, 48 gutter


def build_layouts():
    """Each layout implements the contract of the same code in layout-manifest.json."""
    L = []

    def add(name, surface, use, kind=None, base=None):
        lay = Layout(name, surface, use, kind, base)
        L.append(lay)
        return lay

    def emoji(y, idx=20, x=1624, top=84, size=200, role='Emoji'):
        y.picture(role, idx, x, top, size, size, IMG['emoji'], slot=False)

    # ---- L01 Cover ----------------------------------------------------------
    for surface in ('navy', 'lime'):
        y = add('L01 Cover · %s' % surface, surface, 'Open the deck. One idea, huge. No agenda, no body copy.', 'title')
        if surface == 'navy':
            y.storyline()
        else:
            emoji(y)
        y.eyebrow(prompt='CLIENT · ENGAGEMENT · DATE', words=6)
        y.title(M, 180, 1776, 520, COVER, anchor='b', ph='ctrTitle', prompt='The deck’s one idea.')
        y.text('Subtitle', 'subTitle', M, 732, 940, 150, level(1, SUBHEAD, y.s['soft'], ln=95),
               'One line that frames the idea, max 14 words', idx=1, words=14)
        y.logo()
        y.page_number()

    # ---- L02 / L32 Section dividers: a different surface for each part ------
    for surface in ('lime', 'purple', 'teal', 'lavender', 'cyan'):
        y = add('L02 Section · %s' % surface, surface, 'Start a new part. One or two words. Rotate the colour from section to section.', 'secHead')
        emoji(y)
        y.text('Part', 'body', M, 372, 800, 34, level(1, LABEL, y.s['label'], bold=True, caps=True, spc=168), 'PART 01', idx=13, words=2)
        y.title(M, 424, 1560, 380, DIVIDER, prompt='Section name.', words=3)
        y.page_number()
    y = add('L32 Section · navy bar', 'navy', 'Start a new part with the spectrum edge bar instead of a colour flood.', 'secHead')
    for i, c in enumerate((LIME, CYAN, TEAL, PURPLE, LAV)):
        y.rect(0, i * 216, 16, 216, c, 'Spectrum bar')
    emoji(y)
    y.text('Part', 'body', 160, 372, 800, 34, level(1, LABEL, LIME, bold=True, caps=True, spc=168), 'PART 01', idx=13, words=2)
    y.title(160, 424, 1480, 380, DIVIDER, prompt='Section name.', words=2)
    y.page_number()

    # ---- L03 Agenda ---------------------------------------------------------
    y = add('L03 Agenda · paper', 'paper', 'Table of contents. 3-5 items, titles only, no descriptions.')
    y.eyebrow(prompt='IN THIS DECK')
    y.text('Agenda items', 'body', M, 230, 940, 660,
           level(1, 24, NAVY, font=SEMI, bullet='num', bullet_color=PURPLE, indent=76, after=34, ln=92),
           'Agenda item, max 4 words', idx=1, anchor='ctr', words=20)
    y.title(1060, 380, 788, 320, 75, anchor='ctr', prompt='Agenda')
    y.page_number()

    # ---- L08 Statement + support --------------------------------------------
    y = add('L08 Statement + image · paper', 'paper', 'Land one point of view beside one emotive image. The support extends the claim, never restates it.')
    y.picture('Image', 20, 1075, 0, 845, H, IMG['tall'])
    y.eyebrow(y=170, w=900)
    y.title(M, 218, 940, 500, STATEMENT, prompt='One claim, one italic word.')
    y.text('Support', 'body', M, 790, 800, 160, level(1, SUBHEAD, NAVY500, ln=95), 'Punchy support, max 14 words', idx=1, anchor='b', words=14)
    y.page_number(x=M, align='l')
    for surface in ('navy', 'purple'):
        y = add('L08 Statement · %s' % surface, surface, 'One bold claim on a full colour surface. Type-led; one emoji can carry the feeling.')
        emoji(y)
        y.eyebrow()
        y.title(M, 190, 1500, 560, STATEMENT, anchor='ctr', prompt='One bold claim.')
        y.text('Support', 'body', M, 790, 1200, 160, level(1, SUBHEAD, y.s['soft'], ln=95), 'Support line, max 14 words', idx=1, anchor='b', words=14)
        y.page_number()

    # ---- L09 Big-idea split -------------------------------------------------
    y = add('L09 Big-idea split · paper', 'paper', 'A campaign idea or strategic what-if, with a feeling beside it. One setup paragraph, one role line.')
    y.picture('Image', 20, 1152, 0, 768, H, IMG['narrow'])
    y.eyebrow(y=104, w=900)
    y.title(M, 152, 1000, 384, prompt='A provocative question or claim?')
    y.text('Setup', 'body', M, 560, 980, 210, level(1, BODY, NAVY500), 'The setup, max 30 words', idx=1, words=30)
    y.text('Role box', 'body', M, 800, 980, 136, level(1, BODY, NAVY, bold=True), 'Our role: one line', idx=14, anchor='ctr',
           box=LIME, inset=(32, 16, 32, 16), words=14)
    y.page_number(x=M, align='l')

    # ---- L47 Centered motif opener ------------------------------------------
    y = add('L47 Centered motif · navy', 'navy', 'A light section opener or rally cry: one emoji centred above a huge line.')
    y.text('Setup', 'body', 160, 304, 1600, 70, level(1, SUBHEAD, PAPER, bold=True, align='ctr'), 'Setup, max 6 words', idx=1, anchor='b', words=6)
    emoji(y, x=885, top=398, size=150, role='Motif')
    y.title(160, 572, 1600, 230, 75, color=LIME, align='ctr', prompt='Max 4 words', words=4)
    y.page_number()

    # ---- L28 Split 50/50 ----------------------------------------------------
    y = add('L28 Split · navy, image left', 'navy', 'A claim and an image with equal weight. Keep air in the type half.')
    y.picture('Image', 20, 0, 0, 960, H, IMG['half'])
    y.eyebrow(x=1032, y=220, w=800)
    y.title(1032, 268, 816, 300, prompt='A claim worth half the frame.')
    y.text('Body', 'body', 1032, 660, 800, 290, y.body_levels(color=NAVY200), 'Lead with the punchline, max 30 words', idx=1, anchor='b', words=30)
    y.page_number()
    y = add('L28 Split · paper, image right', 'paper', 'A claim and an image with equal weight (mirrored, light).')
    y.picture('Image', 20, 960, 0, 960, H, IMG['half'])
    y.eyebrow(y=220, w=800)
    y.title(M, 268, 816, 300, prompt='A claim worth half the frame.')
    y.text('Body', 'body', M, 660, 800, 290, y.body_levels(color=NAVY500), 'Lead with the punchline, max 30 words', idx=1, anchor='b', words=30)
    y.page_number(x=M, align='l')

    # ---- L46 Two-beat statement ---------------------------------------------
    for surface in ('purple', 'teal'):
        y = add('L46 Two-beat · %s' % surface, surface, 'A setup and a turn on one surface. Two short beats, nothing between; set the hinge word in white.')
        y.text('Beat 1', 'body', 96, 150, 1000, 340, level(1, 38, LIME, font=XBOLD, spc=-76, ln=84), 'First beat, max 6 words', idx=1, words=6)
        emoji(y, idx=20, x=1640, top=120, size=150, role='Emoji 1')
        emoji(y, idx=21, x=150, top=790, size=130, role='Emoji 2')
        y.text('Beat 2', 'body', 824, 560, 1000, 340, level(1, 38, CYAN, font=XBOLD, spc=-76, ln=84, align='r'), 'Second beat, max 6 words',
               idx=14, anchor='b', words=6)
        y.page_number()

    # ---- L27 Full-bleed image -----------------------------------------------
    y = add('L27 Full-bleed image + panel', 'navy', 'One emotive beat carried by a photo. One line of type on a navy panel.')
    y.picture('Image', 20, 0, 0, W, H, IMG['wide'])
    y.title(0, 560, 1180, 520, 55, color=PAPER, prompt='One line over the image.', box=NAVY, alpha=90, inset=(M, 112, 64, 96))
    y.eyebrow(y=616, w=1000, color=LIME)
    y.page_number(x=M, align='l', color=NAVY200)

    # ---- L29 Pull quote -----------------------------------------------------
    for surface, attr in (('teal', CYAN), ('purple', LIME)):
        y = add('L29 Pull quote · %s' % surface, surface, 'A client voice that proves the work. One quote, max 20 words.')
        y.eyebrow(prompt='IN THEIR WORDS')
        y.text('Quote', 'body', M, 180, 1640, 620, level(1, 46, PAPER, italic=True, font='Libre Baskerville', ln=108),
               '“The quote, in their words.”', idx=1, anchor='ctr', words=20)
        y.text('Attribution', 'body', M, 840, 1200, 60, level(1, LABEL, attr, bold=True, caps=True, spc=168), 'NAME · ROLE, COMPANY', idx=14, words=8)
        y.page_number()

    # ---- L58 Numbered step: the default content slide -----------------------
    y = add('L58 Numbered step · paper', 'paper', 'The default content slide. A numbered rail, one heading, and the proof as short bullets.')
    y.rect(0, 0, 365, H, NAVY, 'Rail')
    y.text('Step number', 'body', M, 96, 280, 200, level(1, 84, LIME, font=XBOLD, spc=-336, ln=80), '1.', idx=16, words=1)
    y.title(453, 170, 1395, 340, 33, anchor='b', prompt='The heading carries the point, max 14 words', words=14)
    y.text('Bullets', 'body', 453, 558, 1395, 410,
           level(1, BODY, NAVY, bullet='•', bullet_color=NAVY400, indent=36, after=20)
           + level(2, BODY, NAVY500, bullet='–', bullet_color=NAVY400, indent=36, after=12),
           'The proof, max 16 words a bullet. Tab for a supporting line.', idx=1, words=48)
    y.page_number()

    # ---- L59 Principles pause -----------------------------------------------
    y = add('L59 Principles pause · purple', 'purple', 'A pause on the principles behind the process. Purple only, white type, no image, no emoji.')
    y.title(96, 170, 1728, 160, 44, color=PAPER, anchor='b', prompt='Max 4 words', words=4)
    y.text('Intro', 'body', 96, 366, 1560, 120, level(1, BODY, PAPER), 'One line of framing, max 24 words', idx=1, words=24)
    y.text('Principles', 'body', 144, 520, 1560, 440, level(1, BODY, PAPER, bullet='•', bullet_color=LAV, indent=40, after=28),
           'One principle per bullet, max 22 words', idx=14, words=88)
    y.page_number()

    # ---- L11 Three-column image cards ---------------------------------------
    y = add('L11 Three columns + images · paper', 'paper', 'Three parallel points, each with a picture. Equal weight; three columns at most.')
    y.header()
    for i, x in enumerate(COLS):
        y.picture('Image %d' % (i + 1), 20 + i, x, 350, 560, 350, IMG['wide'])
        y.text('Column %d' % (i + 1), 'body', x, 728, 560, 240, y.body_levels(lead=True), 'Bold lead. Tab for one supporting line.',
               idx=(1, 14, 15)[i], words=24)
    y.page_number()

    # ---- L37 Numbered points (vertical rules, not boxes) ----------------------
    for surface in ('paper', 'navy'):
        y = add('L37 Numbered points · %s' % surface, surface, 'Three parallel points separated by thin rules, not boxes. One line per point.')
        y.header()
        for i, x in enumerate(COLS):
            if i:
                y.rect(x - 49, 380, 2, 570, y.s['rule'], 'Rule')
            y.text('Number %d' % (i + 1), 'body', x, 380, 400, 150, level(1, 56, y.s['accent'], font=XBOLD, spc=-168, ln=82),
                   '0%d' % (i + 1), idx=16 + i, words=1)
            y.text('Point %d' % (i + 1), 'body', x, 556, 520, 390, y.body_levels(lead=True), 'Point title. Tab for one line.',
                   idx=(1, 14, 15)[i], words=18)
        y.page_number()

    # ---- L35 Highlight box + arrows (before → after) --------------------------
    y = add('L35 Highlight box + arrows · paper', 'paper', 'A shift or mechanism read left to right. Three boxes, one highlighted, arrows from edge to edge.')
    y.header()
    xs = (M, 700, 1328)
    for i, x in enumerate(xs):
        hi = i == 1
        y.text(('Start', 'Highlight', 'End')[i], 'body', x, 420, 520, 400, y.body_levels(lead=True),
               ('Where it starts.', 'The key concept.', 'Where it ends.')[i] + ' Tab for one line.', idx=(1, 14, 15)[i], anchor='ctr',
               box=LIME050 if hi else WHITE, line=(LIME, 5) if hi else (NAVY200, 2), inset=(40, 36, 40, 36), words=18)
    y.connector(xs[0] + 520 + 10, xs[1] - 10, 620)
    y.connector(xs[1] + 520 + 10, xs[2] - 10, 620)
    y.page_number()

    # ---- L19 Stat strip -----------------------------------------------------
    for surface in ('paper', 'navy'):
        y = add('L19 Stat strip · %s' % surface, surface, 'Prove it with numbers. Max 3 stats; the biggest is the one that matters.')
        y.header()
        num = NAVY if surface == 'paper' else LIME
        for i, x in enumerate(COLS):
            if i:
                y.rect(x - 49, 380, 2, 520, y.s['rule'], 'Rule')
            y.text('Stat %d' % (i + 1), 'body', x, 350, 540, 280, level(1, STAT, num, font=XBOLD, spc=-228, ln=82), '2.3×', idx=16 + i,
                   anchor='b', words=1)
            y.text('Label %d' % (i + 1), 'body', x, 656, 520, 244, level(1, LABEL, y.s['label'], bold=True, caps=True, spc=168, after=10)
                   + level(2, BODY, y.s['soft']), 'STAT LABEL, MAX 4 WORDS', idx=(1, 14, 15)[i], words=4)
        y.page_number()

    # ---- L24 Scope table ----------------------------------------------------
    y = add('L24 Scope table · paper', 'paper', 'A true reference table: deliverables by market. Document mode; the one place dense text is correct.')
    y.header()
    y.text('Table', 'obj', M, 350, 1776, 618, y.body_levels(), 'Insert a native table', idx=1)
    y.page_number()

    # ---- L45 Punchline ------------------------------------------------------
    y = add('L45 Punchline · navy', 'navy', 'One hinge word, set enormous. The loudest moment in the deck; once per deck.')
    emoji(y, x=1600, top=760, size=220)
    y.text('Setup', 'body', M, 226, 1400, 70, level(1, SUBHEAD, PAPER, bold=True), 'The setup, max 5 words', idx=1, words=5)
    y.title(M, 306, 1500, 480, GIANT, color=LIME, prompt='BUT', words=1)
    y.page_number()

    # ---- L30 Closing --------------------------------------------------------
    def closing(name, surface, line):
        y = add(name, surface, 'Sign off with a verb and a way to reach you. No recap, no bullets.')
        if line:
            y.storyline(None if line == 'full' else 12)
        y.title(M, 230, 1300, 480, STATEMENT, anchor='b', prompt='Let’s tell your story.', words=6)
        y.text('Contact', 'body', M, 744, 900, 120, level(1, BODY, y.s['soft'], after=4), 'name@hoffman.com · hoffman.com', idx=1, words=10)
        y.logo()
        y.page_number()
    closing('L30 Closing · navy', 'navy', 'faded')
    closing('L30 Closing · navy, Storyline', 'navy', 'full')
    closing('L30 Closing · lime', 'lime', None)

    # ---- Utilities (no layout code: free composition) -------------------------
    y = add('Chart + takeaway · paper', 'paper', 'One native chart or table and the finding it proves. Not a coded layout.', base='Chart + takeaway')
    y.header(prompt='The finding, not the chart title')
    y.text('Chart or table', 'obj', M, 350, 1120, 618, y.body_levels(), 'Insert a native chart or table', idx=1)
    y.text('Takeaway', 'body', 1240, 350, 608, 618, y.body_levels(lead=True), 'What this means. Tab once for a line, twice for up to 3 short points.', idx=14,
           box=WHITE, inset=(44, 44, 44, 44), words=40)
    y.page_number()
    for surface in ('paper', 'navy'):
        y = add('Title only · %s' % surface, surface, 'A headline over a diagram or composition you build by hand.', 'titleOnly', base='Title only')
        y.header()
        y.page_number()
    y = add('Blank · paper', 'paper', 'Empty canvas with page number only.', 'blank', base='Blank')
    y.page_number()
    return L


# ============================================================ package parts
def theme_xml():
    colours = ''.join('<a:%s><a:srgbClr val="%s"/></a:%s>' % (k, v, k) for k, v in THEME)
    scripts = ''.join('<a:font script="%s" typeface="%s"/>' % s for s in SCRIPTS)
    fonts = ''.join('<a:%sFont><a:latin typeface="Poppins"/><a:ea typeface=""/><a:cs typeface="Noto Sans Thai"/>%s</a:%sFont>' % (k, scripts, k) for k in ('major', 'minor'))
    custom = ''.join('<a:custClr name="%s"><a:srgbClr val="%s"/></a:custClr>' % (escape(n), v) for n, v in CUSTOM)
    fmt = ('<a:fmtScheme name="Hoffman"><a:fillStyleLst>' + '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>' * 3 + '</a:fillStyleLst>'
           '<a:lnStyleLst>' + ''.join('<a:ln w="%d" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>' % w for w in (9525, 19050, 28575)) + '</a:lnStyleLst>'
           '<a:effectStyleLst>' + '<a:effectStyle><a:effectLst/></a:effectStyle>' * 3 + '</a:effectStyleLst>'
           '<a:bgFillStyleLst>' + '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>' * 3 + '</a:bgFillStyleLst></a:fmtScheme>')
    # Default shape: flat navy, no outline or shadow, paper text. Default line: navy hairline.
    defaults = ('<a:objectDefaults><a:spDef><a:spPr><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:ln><a:noFill/></a:ln></a:spPr>'
                '<a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle><a:defPPr algn="l"><a:defRPr sz="1600"><a:solidFill><a:schemeClr val="bg1"/></a:solidFill></a:defRPr></a:defPPr></a:lstStyle></a:spDef>'
                '<a:lnDef><a:spPr><a:ln w="19050"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill></a:ln></a:spPr><a:bodyPr/><a:lstStyle/></a:lnDef>'
                '<a:txDef><a:spPr><a:noFill/></a:spPr><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0"><a:noAutofit/></a:bodyPr>'
                '<a:lstStyle><a:defPPr algn="l"><a:defRPr sz="1600"/></a:defPPr></a:lstStyle></a:txDef></a:objectDefaults>')
    return (XML + '<a:theme %s name="The Hoffman Agency"><a:themeElements><a:clrScheme name="Hoffman">%s</a:clrScheme>'
            '<a:fontScheme name="Hoffman">%s</a:fontScheme>%s</a:themeElements>%s<a:extraClrSchemeLst/><a:custClrLst>%s</a:custClrLst></a:theme>'
            % (A, colours, fonts, fmt, defaults, custom))


def master_xml(n_layouts):
    paper = Layout('master', 'paper', '')

    def scripts(levels, k):
        """Point Asian and Thai text at the theme fonts too. Every layout inherits this."""
        return levels.replace('<a:latin typeface="+%s-lt"/>' % k, '<a:latin typeface="+{0}-lt"/><a:ea typeface="+{0}-ea"/><a:cs typeface="+{0}-cs"/>'.format(k))

    def ph(sid, name, attr, x, y, w, h, anchor, levels, prompt, field=None):
        run = ('<a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr lang="en-US"/><a:t>&#8249;#&#8250;</a:t></a:fld><a:endParaRPr lang="en-US"/>'
               if field else '<a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r>' % escape(prompt))
        return ('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph %s/></p:nvPr></p:nvSpPr>'
                '<p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert="horz" wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="%s"><a:noAutofit/></a:bodyPr>'
                '<a:lstStyle>%s</a:lstStyle><a:p>%s</a:p></p:txBody></p:sp>' % (sid, name, attr, xfrm(x, y, w, h), anchor, levels, run))

    shapes = (ph(2, 'Title', 'type="title"', M, 116, 1500, 200, 't', '', 'Headline with a point of view')
              + ph(3, 'Body', 'type="body" idx="1"', M, 350, 1776, 618, 't', '', 'Body copy')
              + ph(4, 'Slide number', 'type="sldNum" sz="quarter" idx="12"', W - M - 100, 1004, 100, 28, 'b',
                   level(1, 10, NAVY400, align='r'), '', field=True))
    title_style = level(1, TITLE, NAVY, bold=True, spc=-TITLE * 2.0, font='+mj-lt', ln=82)
    body_style = paper.body_levels() + ''.join(level(n, BODY, NAVY500, bullet='–', bullet_color=PURPLE, indent=30, after=8) for n in range(4, 10))
    other = '<a:defPPr><a:defRPr lang="en-US"/></a:defPPr>' + ''.join(
        '<a:lvl%dpPr marL="0" algn="l"><a:defRPr sz="1600"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl%dpPr>' % (n, n) for n in range(1, 10))
    ids = ''.join('<p:sldLayoutId id="%d" r:id="rId%d"/>' % (2147483649 + i, i + 1) for i in range(n_layouts))
    return (XML + '<p:sldMaster %s %s %s><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg2"/></p:bgRef></p:bg><p:spTree>'
            '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
            '%s</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>'
            '<p:sldLayoutIdLst>%s</p:sldLayoutIdLst><p:txStyles><p:titleStyle>%s</p:titleStyle><p:bodyStyle>%s</p:bodyStyle><p:otherStyle>%s</p:otherStyle></p:txStyles></p:sldMaster>'
            % (A, R, P, shapes, ids, scripts(title_style, 'mj'), scripts(body_style, 'mn'), scripts(other, 'mn')))


def presentation_xml():
    levels = ''.join('<a:lvl%dpPr marL="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1600" kern="1200">'
                     '<a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl%dpPr>' % (n, n)
                     for n in range(1, 10))
    return (XML + '<p:presentation %s %s %s saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>'
            '<p:sldIdLst><p:sldId id="256" r:id="rId6"/></p:sldIdLst><p:sldSz cx="%d" cy="%d"/><p:notesSz cx="6858000" cy="9144000"/>'
            '<p:defaultTextStyle><a:defPPr><a:defRPr lang="en-US"/></a:defPPr>%s</p:defaultTextStyle></p:presentation>'
            % (A, R, P, W * EMU, H * EMU, levels))


def first_slide_xml(cover):
    """One empty cover slide so a new deck opens on the Hoffman cover."""
    shapes, sid = '', 1
    for item in cover.index:
        sid += 1
        attr = 'type="%s"' % item['type'] if item['idx'] is None else 'type="%s" idx="%d"' % (item['type'], item['idx'])
        shapes += ('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph %s/></p:nvPr></p:nvSpPr>'
                   '<p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody></p:sp>' % (sid, escape(item['role']), attr))
    return (XML + '<p:sld %s %s %s><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
            '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>%s</p:spTree></p:cSld>'
            '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>' % (A, R, P, shapes))


def rels(items):
    return XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s</Relationships>' % ''.join(
        '<Relationship Id="%s" Type="%s" Target="%s"/>' % i for i in items)


def write_package(path, layouts, template):
    main = 'template' if template else 'presentation'
    ct = ('<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>'
          '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.%s.main+xml"/>'
          '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>'
          '<Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'
          '<Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>'
          '<Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/>'
          '<Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>'
          '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
          '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
          '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>' % main)
    ct += ''.join('<Override PartName="/ppt/slideLayouts/slideLayout%d.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>' % (i + 1)
                  for i in range(len(layouts)))
    parts = {
        '[Content_Types].xml': XML + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">%s</Types>' % ct,
        '_rels/.rels': rels([('rId1', REL + '/officeDocument', 'ppt/presentation.xml'),
                             ('rId2', 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', 'docProps/core.xml'),
                             ('rId3', REL + '/extended-properties', 'docProps/app.xml')]),
        'docProps/core.xml': XML + ('<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" '
                                    'xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>The Hoffman Agency — presentation template</dc:title>'
                                    '<dc:creator>The Hoffman Agency</dc:creator></cp:coreProperties>'),
        'docProps/app.xml': XML + ('<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Office PowerPoint</Application>'
                                   '<PresentationFormat>Widescreen</PresentationFormat><Slides>1</Slides><AppVersion>16.0000</AppVersion></Properties>'),
        'ppt/presentation.xml': presentation_xml(),
        'ppt/_rels/presentation.xml.rels': rels([('rId1', REL + '/slideMaster', 'slideMasters/slideMaster1.xml'), ('rId2', REL + '/presProps', 'presProps.xml'),
                                                 ('rId3', REL + '/viewProps', 'viewProps.xml'), ('rId4', REL + '/theme', 'theme/theme1.xml'),
                                                 ('rId5', REL + '/tableStyles', 'tableStyles.xml'), ('rId6', REL + '/slide', 'slides/slide1.xml')]),
        'ppt/presProps.xml': XML + '<p:presentationPr %s %s %s/>' % (A, R, P),
        'ppt/viewProps.xml': XML + ('<p:viewPr %s %s %s><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr>'
                                    '<p:slideViewPr><p:cSldViewPr snapToGrid="0"><p:cViewPr varScale="1"><p:scale><a:sx n="100" d="100"/><a:sy n="100" d="100"/></p:scale><p:origin x="0" y="0"/></p:cViewPr>'
                                    '<p:guideLst/></p:cSldViewPr></p:slideViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>' % (A, R, P)),
        'ppt/tableStyles.xml': XML + '<a:tblStyleLst %s def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>' % A,
        'ppt/theme/theme1.xml': theme_xml(),
        'ppt/slideMasters/slideMaster1.xml': master_xml(len(layouts)),
        'ppt/slideMasters/_rels/slideMaster1.xml.rels': rels(
            [('rId%d' % (i + 1), REL + '/slideLayout', '../slideLayouts/slideLayout%d.xml' % (i + 1)) for i in range(len(layouts))]
            + [('rId%d' % (len(layouts) + 1), REL + '/theme', '../theme/theme1.xml')]),
        'ppt/slides/slide1.xml': first_slide_xml(layouts[0]),
        'ppt/slides/_rels/slide1.xml.rels': rels([('rId1', REL + '/slideLayout', '../slideLayouts/slideLayout1.xml')]),
    }
    media = set()
    for i, lay in enumerate(layouts):
        parts['ppt/slideLayouts/slideLayout%d.xml' % (i + 1)] = lay.xml()
        parts['ppt/slideLayouts/_rels/slideLayout%d.xml.rels' % (i + 1)] = lay.rels()
        media.update(lay.media)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in ['[Content_Types].xml'] + sorted(k for k in parts if k != '[Content_Types].xml'):
            info = zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))  # fixed stamp: rebuilds are byte-stable
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, parts[name].encode('utf-8'))
        for f in sorted(media):
            info = zipfile.ZipInfo('ppt/media/' + f, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            with open(os.path.join(MEDIA_DIR, f), 'rb') as fh:
                z.writestr(info, fh.read())


# ============================================================ example slides
# POWERPOINT.md Section 2: ship example slides that demonstrate correct use, including a
# mixed-font headline. Keys are placeholder roles; "\n" starts a paragraph, a leading "\t"
# indents one level, "|" is an authored line break, *word* is the Baskerville-italic emphasis.
COPY = {
    'L01': {'Eyebrow': 'Client · engagement · 2026', 'Title': 'Complexity out.|*Clarity* in.', 'Subtitle': 'A short, confident line that frames the single idea of this deck.', 'Emoji': 'sparkles'},
    'L02': {'Part': 'Part 01', 'Title': 'The *situation.*', 'Emoji': 'compass'},
    'L32': {'Part': 'Part 02', 'Title': 'The *opportunity.*', 'Emoji': 'rocket'},
    'L03': {'Eyebrow': 'In this deck', 'Agenda items': 'The landscape\nYour audience\nOur ideas\nWhat success looks like', 'Title': 'Agenda'},
    'L08 Statement + image': {'Eyebrow': 'Point of view', 'Title': 'Trust matters|more than|*attention.*', 'Support': 'Anyone can be loud. We make you worth listening to.'},
    'L08 Statement': {'Eyebrow': 'Point of view', 'Title': 'Counsel without|conviction is just|*consulting.*', 'Support': 'We turn opinion into the influence that moves markets.', 'Emoji': 'direct-hit'},
    'L09': {'Eyebrow': 'Builders', 'Title': 'What if the hardest|idea became the one|people *repeat?*',
            'Setup': 'The category hides in specs and acronyms, so the audience tunes out, and the better story sits unspoken, quietly losing ground.',
            'Role box': 'Our role: find the story buried in the product and make it impossible to ignore.'},
    'L47': {'Setup': 'Final stretch. Eyes on the prize.', 'Title': 'Let’s GO', 'Motif': 'rocket'},
    'L28': {'Eyebrow': 'The approach', 'Title': 'From complex|to *compelling.*', 'Body': 'We make sense of complexity, turning the technical and the nuanced into stories that earn attention.'},
    'L46': {'Beat 1': 'Let’s not pop the|champagne yet.', 'Beat 2': 'We’re not quite|out of the woods.', 'Emoji 1': 'party-popper', 'Emoji 2': 'sparkles'},
    'L27': {'Eyebrow': 'The approach', 'Title': 'Put the story|*in* the room.'},
    'L29': {'Eyebrow': 'In their words', 'Quote': '“They didn’t make us louder. They made us worth quoting.”', 'Attribution': 'Name · Role, Company'},
    'L58': {'Step number': '1.', 'Title': 'The brief lands on our doorstep,|and the first *hour* decides the week.',
            'Bullets': 'The recipient runs the basic vetting before anyone else is pulled in\n\tDoes the budget clear our minimum?\n\tIs there a conflict with a current client?\nIf it passes, the pitch lead is named the same day'},
    'L59': {'Title': 'Before going further', 'Intro': 'It is worth calling out the *spirit* of the process that raises the odds of winning:',
            'Principles': 'Did we differentiate the proposal, or will the other agencies say the same?\nDid we answer the priorities the brief named?\nWhat are we telling them that they did not already know?\nAre the ideas creative, and is it clear we can execute them?'},
    'L11': {'Eyebrow': 'What we heard', 'Title': 'Same behaviour. *Different* hunger.',
            'Column 1': 'Practitioners want proof\n\tPrice still decides the shortlist.', 'Column 2': 'Buying is a team sport\n\tConsensus is the real lead.',
            'Column 3': 'The category is consolidating\n\tDemand for a platform people can standardise on.'},
    'L37': {'Eyebrow': 'Our approach', 'Title': 'Three beats, *one* rhythm.', 'Number 1': '01', 'Number 2': '02', 'Number 3': '03',
            'Point 1': 'Listen first\n\tStart from the market, not the brief.', 'Point 2': 'Sharpen the idea\n\tCut until one thing is unmistakable.',
            'Point 3': 'Make it travel\n\tBuild it to move across every market.'},
    'L35': {'Eyebrow': 'How it works', 'Title': 'From scattered noise|to a *single* signal.', 'Start': 'The before\n\tEffort spread thin across too many messages.',
            'Highlight': 'The shift\n\tOne sharp idea everything else can hang from.', 'End': 'The after\n\tAttention compounds because the story is clear.'},
    'L19': {'Eyebrow': 'The proof', 'Title': 'Outcomes, not *outputs.*', 'Stat 1': '2.3×', 'Stat 2': '38.2M', 'Stat 3': '14',
            'Label 1': 'Tier-1 pickup', 'Label 2': 'Earned reach', 'Label 3': 'Markets live'},
    'L24': {'Eyebrow': 'Scope of work', 'Title': 'What we *commit* to.'},
    'L45': {'Setup': 'Yes. There’s always a', 'Title': 'BUT', 'Emoji': 'eyes'},
    'L30': {'Title': 'Let’s tell|your *story.*', 'Contact': 'name@hoffman.com · hoffman.com'},
    'Chart + takeaway': {'Eyebrow': 'By the numbers', 'Title': 'Six in ten chose *Answer A.*',
                         'Takeaway': 'Sample figures: replace every number.\n\tThen say what they mean.\n\t\tA leads B by three to one\n\t\tOnly 5% chose D'},
    'Title only': {'Eyebrow': 'How it works', 'Title': 'A headline over your own *diagram.*'},
    'Blank': {},
}


def add_examples(layouts, src, out, cards=False):
    """Fill one example slide per layout with python-pptx and save. Returns False if python-pptx is missing."""
    try:
        from pptx import Presentation
        from pptx.chart.data import CategoryChartData
        from pptx.dml.color import RGBColor
        from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
        from pptx.oxml import parse_xml
        from pptx.util import Pt
    except ImportError:
        return False
    import re
    import tempfile
    emoji_dir = os.path.join(ROOT, 'assets', 'emoji', '3d')
    prs = Presentation(src)
    first = prs.slides._sldIdLst[0]
    prs.part.drop_rel(first.rId)
    prs.slides._sldIdLst.remove(first)

    def write(ph, text, accent):
        tf = ph.text_frame
        for i, para_text in enumerate(text.split('\n')):
            para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            para.level = len(para_text) - len(para_text.lstrip('\t'))
            for k, line in enumerate(para_text.lstrip('\t').split('|')):
                if k:
                    para.add_line_break()
                for j, seg in enumerate(re.split(r'\*(.+?)\*', line)):
                    if not seg:
                        continue
                    run = para.add_run()
                    run.text = seg
                    if j % 2:  # the italic emphasis: Libre Baskerville Italic, regular weight, accent colour
                        run.font.name, run.font.italic, run.font.bold = 'Libre Baskerville', True, False
                        run.font.color.rgb = RGBColor.from_string(accent)

    def card(ph, label, dark, path):
        from PIL import Image, ImageDraw, ImageFont
        scale = 960 / max(ph.width, ph.height)
        cw, ch = int(ph.width * scale), int(ph.height * scale)
        bg, ink = ((18, 37, 58), (200, 210, 221)) if dark else ((243, 242, 237), (53, 82, 111))
        img = Image.new('RGB', (cw, ch), bg)
        d = ImageDraw.Draw(img)
        for x in range(18, cw - 18, 28):
            d.line([(x, 18), (min(x + 14, cw - 18), 18)], fill=ink, width=2)
            d.line([(x, ch - 18), (min(x + 14, cw - 18), ch - 18)], fill=ink, width=2)
        for yy in range(18, ch - 18, 28):
            d.line([(18, yy), (18, min(yy + 14, ch - 18))], fill=ink, width=2)
            d.line([(cw - 18, yy), (cw - 18, min(yy + 14, ch - 18))], fill=ink, width=2)
        font = ImageFont.truetype(os.path.join(ROOT, 'fonts', 'Poppins-SemiBold.ttf'), 22)
        head = label.partition(' — ')[0]
        d.text(((cw - d.textlength(head, font=font)) / 2, ch / 2 - 14), head, fill=ink, font=font)
        img.save(path)

    tmp = tempfile.mkdtemp()
    for n, (lay, layout) in enumerate(zip(layouts, prs.slide_layouts)):
        assert layout.name == lay.name, (layout.name, lay.name)
        slide = prs.slides.add_slide(layout)
        copy = COPY.get(lay.name.split(' · ')[0]) or COPY[lay.base]
        by_idx = {p.placeholder_format.idx: p for p in slide.placeholders}
        for item in lay.index:
            ph = by_idx.get(item['idx'] if item['idx'] is not None else 0)
            value = copy.get(item['role'])
            if ph is None:
                continue
            if item['type'] == 'pic':
                if value and os.path.exists(os.path.join(emoji_dir, value + '.png')):
                    ph.insert_picture(os.path.join(emoji_dir, value + '.png'))
                elif cards and 'Image' in item['role']:
                    path = os.path.join(tmp, 'card-%d-%d.png' % (n, item['idx']))
                    card(ph, item['prompt'], lay.s['slot'] == NAVY800, path)
                    ph.insert_picture(path)
            elif item['type'] == 'obj':
                if lay.base == 'L24':
                    rows = [('Deliverable', 'Market A', 'Market B'), ('Strategic counsel and account management', 'Monthly', 'Monthly'),
                            ('Media engagements', '6', '6'), ('Content development and pitching', '4', '3'), ('Quarterly measurement report', 'Yes', 'Yes')]
                    table = slide.shapes.add_table(len(rows), 3, ph.left, ph.top, ph.width, int(ph.height * 0.72)).table
                    table.columns[0].width = int(ph.width * 0.6)
                    table.columns[1].width = table.columns[2].width = int(ph.width * 0.2)
                    for r, row in enumerate(rows):
                        for c, cell_text in enumerate(row):
                            cell = table.cell(r, c)
                            cell.text = cell_text
                            cell.fill.solid()
                            cell.fill.fore_color.rgb = RGBColor.from_string(NAVY if r == 0 else WHITE)
                            run = cell.text_frame.paragraphs[0].runs[0]
                            run.font.size, run.font.bold = Pt(16), r == 0
                            run.font.color.rgb = RGBColor.from_string(PAPER if r == 0 else NAVY)
                else:
                    data = CategoryChartData()
                    data.categories = ['Answer A', 'Answer B', 'Answer C', 'Answer D']   # made up, the same as deck layout L41
                    data.add_series('Sample figures: your survey question (%)', (60, 20, 15, 5))
                    chart = slide.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, ph.left, ph.top, ph.width, ph.height, data).chart
                    chart.has_legend, chart.has_title = False, False
                    chart.font.size = Pt(14)
                    chart.value_axis.visible = False
                    chart.value_axis.has_major_gridlines = False
                    chart.category_axis.reverse_order = True
                    chart.category_axis.format.line.fill.background()
                    plot = chart.plots[0]
                    plot.gap_width = 60
                    plot.has_data_labels = True
                    plot.data_labels.position = XL_LABEL_POSITION.OUTSIDE_END
                    plot.data_labels.font.bold = True
                    fill_ = plot.series[0].format.fill
                    fill_.solid()
                    fill_.fore_color.rgb = RGBColor.from_string(NAVY)   # one series is navy; lime is a fill for highlights
                ph._element.getparent().remove(ph._element)
            elif value:
                accent = {'Card A': PURPLE, 'Card B': LIME, 'Beat 1': WHITE, 'Beat 2': WHITE}.get(item['role'], lay.s['accent'])
                write(ph, value, accent)
        slide.shapes._spTree.append(parse_xml(
            '<p:sp xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
            '<p:nvSpPr><p:cNvPr id="99" name="Slide number"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="sldNum" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr>'
            '<p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr lang="en-US"/><a:t>&#8249;#&#8250;</a:t></a:fld>'
            '<a:endParaRPr lang="en-US"/></a:p></p:txBody></p:sp>'))
        slide.notes_slide.notes_text_frame.text = '%s. %s' % (lay.name, lay.use)
    prs.save(out)
    return True


def as_template(pptx_path, potx_path):
    """Same package, with the main part declared as a template."""
    old = b'presentationml.presentation.main+xml'
    with zipfile.ZipFile(pptx_path) as src, zipfile.ZipFile(potx_path, 'w', zipfile.ZIP_DEFLATED) as dst:
        for item in src.infolist():
            data = src.read(item.filename)
            if item.filename == '[Content_Types].xml':
                assert old in data
                data = data.replace(old, b'presentationml.template.main+xml')
            dst.writestr(item, data)


def main():
    import tempfile
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--pptx', help='also write a .pptx copy to this path (for LibreOffice / thumbnail checks)')
    ap.add_argument('--cards', action='store_true', help='in the --pptx copy, fill photo slots with labelled placeholder cards')
    args = ap.parse_args()
    layouts = build_layouts()
    names = [l.name for l in layouts]
    assert len(names) == len(set(names)), 'duplicate layout name'
    potx = os.path.join(OUT_DIR, 'Hoffman.potx')
    pptx = os.path.join(OUT_DIR, 'Hoffman.pptx')
    tmp = tempfile.mkdtemp()
    base = os.path.join(tmp, 'base.pptx')
    write_package(base, layouts, template=False)
    filled = os.path.join(tmp, 'filled.pptx')
    if add_examples(layouts, base, filled):
        as_template(filled, potx)
        shutil.copyfile(filled, pptx)
        if args.pptx:
            add_examples(layouts, base, args.pptx, cards=args.cards)
        note = 'with %d example slides' % len(layouts)
    else:
        write_package(potx, layouts, template=True)
        write_package(pptx, layouts, template=False)
        if args.pptx:
            write_package(args.pptx, layouts, template=False)
        note = 'WITHOUT example slides (python-pptx is not installed: pip install -r tools/requirements.txt)'
    index = dict(
        template='templates/powerpoint/Hoffman.potx', presentation='templates/powerpoint/Hoffman.pptx', contracts='templates/powerpoint/layout-manifest.json',
        canvas='13.333in x 7.5in (1920x1080 px, 1pt = 2px)', fonts=['Poppins', 'Poppins SemiBold', 'Poppins ExtraBold', 'Libre Baskerville (italic only)'],
        theme_colors={k: '#' + v for k, v in THEME},
        type_scale_pt=dict(label=LABEL, body=BODY, subhead=SUBHEAD, title=TITLE, statement=STATEMENT, divider=DIVIDER, cover=COVER, giant=GIANT, stat=STAT),
        layouts=[dict(name=l.name, code=l.base if l.base.startswith('L') else None, surface=l.surface, use=l.use, placeholders=l.index) for l in layouts])
    with open(os.path.join(OUT_DIR, 'potx-index.json'), 'w', encoding='utf-8') as fh:
        json.dump(index, fh, indent=2, ensure_ascii=False)
        fh.write('\n')
    print('Wrote %s and .pptx: %d layouts, %s' % (os.path.relpath(potx, ROOT), len(layouts), note))


if __name__ == '__main__':
    main()
