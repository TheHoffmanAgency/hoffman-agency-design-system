# PowerPoint route — building a native, editable Hoffman `.pptx`

> **Read this whenever the requested output is `.pptx` / `.potx` / PowerPoint / Keynote-for-Office.** It sits on top of the slide rules (`AGENTS.md` Sections 0–18, `LAYOUTS.md`) and adds the PowerPoint-native reliability layer the HTML system doesn't cover by itself. The two machine-readable companions to this file are `assets/asset-manifest.json` (logo geometry + protected zones) and `templates/powerpoint/layout-manifest.json` (the 56 layout contracts).

The visual system does not change in PowerPoint. Fonts, palette, the italic-emphasis move, the Storyline motif, "fill the frame," the slide type scale, imagery-by-default — all still apply exactly as in the HTML deck. What changes is that a `.pptx` is made of **fixed objects with no CSS, no grid, and no `@font-face`**, so every relationship the HTML system expresses in layout code has to be placed by hand and then **verified in the finished file**. A screenshot that "looks about right" is not proof: the diagnostic deck looked plausible while its logo geometry, theme fonts and layer order were all wrong.

---

## 1. Pick the path

| You are working in | Use |
|---|---|
| PowerPoint itself, or an add-in | The shipped template, `Hoffman.potx` |
| ChatGPT, Claude or any agent that runs Python | The same file as `Hoffman.pptx`, filled with python-pptx |
| Claude Design | Path A: export the HTML deck |
| Anything else, or a layout the template lacks | Path B: hand-build from the manifests |

<!-- Added in v3.1.0 (2 December 2026), after the handover. -->
### Inside PowerPoint — open the shipped template

`templates/powerpoint/Hoffman.potx` is the binary template this file specifies: the Section 2 theme, one slide master, and 38 named slide layouts that implement the contracts in `layout-manifest.json`, each with an example slide. Use it when the deck is built in PowerPoint itself (the Claude or ChatGPT add-in, or a person restyling an existing deck), because an add-in builds from the open file's theme and layouts.

- **Start:** open the template, keep the example slides you need and delete the rest.
- **Restyling an existing deck:** apply the template to it (Design ▸ Themes ▸ Browse for Themes), then switch each slide to the layout whose contract fits its content (Home ▸ Layout). Never change a fact, number or quote while restyling.
- **Finding a layout:** names carry the code and the surface (`L02 Section · teal`, `L28 Split · navy, image left`). `templates/powerpoint/Hoffman-layouts.jpg` shows them all; `potx-index.json` lists every placeholder and its word cap.
- **Coverage:** 20 of the 56 codes. The eleven in `coreForKnowledgeWorkers`, plus L09, L11, L24, L27, L29, L32, L45, L58 and L59, and three uncoded utilities (chart + takeaway, title only, blank). For any other layout use Path B (or Path A in Claude Design).
- **Text does not shrink to fit.** If copy overflows a placeholder, cut words or split the slide; never reduce the size.
- **The emphasis word is set by hand:** Libre Baskerville, Italic, not bold, in the surface's accent colour. The example slides show it. In Japanese, Korean, Chinese, Thai and Vietnamese it looks different: see "Another language" below.
- **One full-strength Storyline per deck** (Section 5): `L01 Cover · navy` carries it, so `L30 Closing · navy` carries the faded line. Use `L30 Closing · navy, Storyline` only when the cover does not.
- Sections 3 to 9 still apply to the finished file. The template meets checks 2 to 4 and 6 to 8 by construction; the rest depend on what goes into it.
- **Rebuild, never hand-edit:** `python3 tools/build_powerpoint_template.py` regenerates the `.potx`, the `.pptx` copy, their index and nothing else.

### In ChatGPT, Claude or a script — fill `Hoffman.pptx`

`templates/powerpoint/Hoffman.pptx` is the template saved as a presentation, because python-pptx refuses to open a `.potx`. Download it from https://thehoffmanagency.github.io/hoffman-agency-design-system/templates/powerpoint/Hoffman.pptx. If your tools can't download it, ask the person to attach it. Never rebuild the theme from memory instead.

This script clears the example slides and adds two of your own:

```python
import copy, re
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.oxml.ns import qn

LANG = 'en'   # or ja, ko, zh-Hant, zh-Hans, th, vi: see "Another language" below. Leave 'en' for German, French, Indonesian and so on

prs = Presentation('Hoffman.pptx')
layouts = {layout.name: layout for layout in prs.slide_layouts}

# Remove every example slide first. Keeping some and then adding slides can write two slides under one name.
for item in list(prs.slides._sldIdLst):
    prs.part.drop_rel(item.rId)
    prs.slides._sldIdLst.remove(item)

if LANG != 'en':
    code, font = {'ja': ('ja-JP', 'M PLUS 2'), 'ko': ('ko-KR', 'Noto Sans KR'), 'zh-Hant': ('zh-TW', 'Noto Sans TC'),
                  'zh-Hans': ('zh-CN', 'Noto Sans SC'), 'th': ('th-TH', 'Noto Sans Thai'), 'vi': ('vi-VN', 'Noto Sans')}[LANG]
    # Name the font in the theme, so charts, tables and new text boxes follow. Poppins lacks most Vietnamese letters.
    theme = prs.slide_master.part.part_related_by(RT.THEME)
    theme._blob = re.sub('<a:(%s) typeface="[^"]*"' % ('latin|ea|cs' if LANG == 'vi' else 'ea|cs'),
                         r'<a:\1 typeface="%s"' % font, theme.blob.decode()).encode()
    for layout in prs.slide_layouts:
        for style in layout._element.iter(qn('a:defRPr')):
            latin = style.find(qn('a:latin'))
            if latin.get('typeface')[0] != '+':                # ExtraBold, SemiBold and Baskerville: Latin letters only
                style.set('b', '1' if 'Poppins' in latin.get('typeface') else '0')
                latin.set('typeface', '+mj-lt')
            if LANG != 'vi':                                   # no italic and no tight letter spacing in the other scripts
                style.set('i', '0')                            # and no letter spacing at all in Thai
                style.set('spc', '0' if LANG == 'th' else str(max(int(style.get('spc', 0)), 0)))
        for lines in layout._element.iter(qn('a:spcPct')):     # titles set tight for English collide in these scripts
            lines.set('val', str(max(int(lines.get('val')), 110000 if LANG == 'th' else 100000)))

def add(layout, accent, text, images={}, notes=''):
    """text and images are {placeholder idx: value}. *word* is the emphasis, | a line break,
    a new line a new paragraph, and a tab at its start one level down."""
    slide = prs.slides.add_slide(layouts[layout])
    for ph in list(slide.placeholders):
        idx = ph.placeholder_format.idx
        if idx in images:
            ph.insert_picture(images[idx])
        elif idx in text:
            for n, line in enumerate(text[idx].split('\n')):
                para = ph.text_frame.paragraphs[0] if n == 0 else ph.text_frame.add_paragraph()
                para.level = len(line) - len(line.lstrip('\t'))
                for k, part in enumerate(line.lstrip('\t').split('|')):
                    if k:
                        para.add_line_break()
                    for j, piece in enumerate(re.split(r'\*(.+?)\*', part)):
                        if piece:
                            run = para.add_run()
                            run.text = piece
                            if j % 2:
                                run.font.color.rgb = RGBColor.from_string(accent)
                                if LANG == 'en':
                                    run.font.name, run.font.italic, run.font.bold = 'Libre Baskerville', True, False
                                elif LANG == 'vi':
                                    run.font.italic = True   # elsewhere colour alone marks the word
                if LANG != 'en':
                    for item in [run._r.get_or_add_rPr() for run in para.runs] + [para._p.get_or_add_endParaRPr()]:
                        item.set('lang', code)
        else:
            ph._element.getparent().remove(ph._element)   # an unused placeholder shows as an empty box
    for ph in slide.slide_layout.placeholders:            # python-pptx leaves the page number out
        if ph.placeholder_format.idx == 12:
            slide.shapes._spTree.append(copy.deepcopy(ph._element))
    slide.notes_slide.notes_text_frame.text = notes
    return slide

add('L01 Cover · navy', 'D2EB00', {13: 'CLIENT · ENGAGEMENT · DATE', 0: 'Complexity out.|*Clarity* in.'}, notes='What to say here.')
add('L58 Numbered step · paper', '6103B9', {16: '1.', 0: 'The heading makes|the *point*.', 1: 'First proof.\nSecond proof.'})
prs.save('deck.pptx')
```

- **Placeholder numbers and word caps** are in `potx-index.json`. The title is always 0; its `null` there means 0.
- **Accent colour of the emphasis word**: lime `D2EB00` on navy and purple, cyan `86FFF1` on teal, purple `6103B9` on paper, lime, lavender and cyan. On both `L46 Two-beat` layouts it is white `FFFFFF`.
- **A chart or table** (`Chart + takeaway`, `L24`): leave placeholder 1 out and draw at its size, as below. Set the colours yourself: the defaults are lime bars on paper and white text on lime, and both fail contrast.
- **Pictures** go into the placeholder with `images={20: 'photo.jpg'}`, which crops them to fit instead of stretching. The house photos are listed in `assets/photography/README.md`.
- **Fonts**: you can build without them installed, because the file keeps their names. You need them only to render and check. The file doesn't carry them, so tell the person to install Poppins and Libre Baskerville (both free on Google Fonts) before opening it.
- **Not in English?** Set `LANG`: see "Another language" below.
- Then run Section 9 on the saved file.

A chart, before `prs.save`:

```python
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE

slide = add('Chart + takeaway · paper', '6103B9', {0: 'What the chart *shows*', 14: 'What it means.\n\tOne line of support.\n\t\tA short point.'})
box = next(p for p in slide.slide_layout.placeholders if p.placeholder_format.idx == 1)
data = CategoryChartData()
data.categories = ['One', 'Two', 'Three']
data.add_series('Label', (3, 2, 1))
chart = slide.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, box.left, box.top, box.width, box.height, data).chart
chart.has_title = chart.has_legend = chart.value_axis.has_major_gridlines = chart.value_axis.visible = False
chart.category_axis.reverse_order = True   # the first category on top
chart.plots[0].has_data_labels = True
fill = chart.plots[0].series[0].format.fill
fill.solid()
fill.fore_color.rgb = RGBColor.from_string('182D43')
```

For a table, call `slide.shapes.add_table(rows, columns, box.left, box.top, box.width, box.height).table` and give it the navy header:

```python
table._tbl.tblPr[0].text = '{073A0DAA-6AF3-43AB-8588-CEC1D06C72B9}'
```

### Another language

Set `LANG` at the top of the script. Language code, fonts, bold titles, line height, letter spacing and the emphasis word then follow by themselves. Languages that Poppins covers, such as German, French, Indonesian and Malay, stay on `en`.

| `LANG` | Language | Font | Emphasis word |
|---|---|---|---|
| `ja` | Japanese | M PLUS 2 | Upright, in the title's own weight and the accent colour |
| `ko` | Korean | Noto Sans KR | The same |
| `zh-Hant`, `zh-Hans` | Traditional, Simplified Chinese | Noto Sans TC, Noto Sans SC | The same |
| `th` | Thai | Noto Sans Thai | The same |
| `vi` | Vietnamese | Noto Sans for every letter | Italic, in Noto Sans |

- **Latin letters and numbers** stay Poppins, in Bold instead of ExtraBold so they match the letters beside them.
- **The person who opens the file needs the font.** The file names it but doesn't carry it. Tell them to install it with Poppins (all free on Google Fonts). Without it PowerPoint shows their system's font: still bold and readable, but lines can break elsewhere.
- **Send a PDF as well** when the deck goes to a client or to anyone who may not install fonts. Export it on a machine that has them.
- **Title length:** Chinese, Japanese and Korean characters are about as wide as the type is high, so count characters, not words. A line holds 10 on the cover, 11 on a section slide and 18 in a full-width content title. Narrower titles hold less: 4 on L45, 5 on L03, 7 on L08 with an image, 9 on L27, 10 on L28, L30 and L47, 12 on L09 and the other L08, 13 on L46. Set the breaks with `|`.
- **Title height:** titles in all six languages are taller than in English. Keep them to two lines on the cover, on L27, L47 and L59, and above columns, a table or a chart. A third line runs into the eyebrow, the page number or the content, or off the slide.
- **On `L01 Cover · navy`** keep the emphasis word in the left half. Further right it runs over the lime Storyline.
- **By hand in PowerPoint:** `Poppins ExtraBold` and `Poppins SemiBold` are heavy for Latin letters only. Set that text to Poppins with Bold on, and its line spacing to 1.0 (Thai 1.1, with the character spacing on Normal). For Vietnamese, first change the theme fonts to Noto Sans (Design ▸ Variants ▸ Fonts), then use Noto Sans with Bold on: Poppins lacks the letters. Mark the emphasis word as in the table above, not in Libre Baskerville.

### Path A — export the HTML deck to PPTX (Claude Design only)

Build the deck as HTML from `templates/deck/Deck.dc.html` following all slide rules, then export to **editable** PPTX. This works well in Claude Design because the layout, type scale, palette, logo geometry and image proportions are already correct on the canvas, and the export emits native PowerPoint text boxes, shapes and images.

- Author the deck; decide Presenter XOR Document mode first (`AGENTS.md Section 12`).
- Export with the "Export as PPTX (editable)" flow. Supply Poppins + Libre Baskerville so the exporter reflows with the real metrics (font swaps / Google-font import), set the slide size to **1920×1080**, and hide deck chrome (nav arrows, progress) before capture.
- Then run the **finished-file validation** in Section 9 on the exported `.pptx` — the export is not the finish line.
- *Outside Claude Design this system ships no exporter: fill `Hoffman.pptx` instead.*

Screenshots-mode export (a PNG per slide) is pixel-perfect but **not editable** and embeds no fonts to preserve; use it only when the client explicitly wants flat images.

### Path B — hand-build the `.pptx` (python-pptx, Apps Script, etc.)

For a layout the template lacks, or a tool that can't open it. Where you can, still start from `Hoffman.pptx` and draw on its `Title only` or `Blank` layout, so the theme and logo stay right. The HTML deck is the **visual and structural reference**, but the implementation source is this file plus the two manifests. Do not rebuild the theme, brand chrome or common layouts from scratch and from memory — read the coordinates, ratios and the theme spec below. If the tool cannot preserve the fonts or the theme, it must **say so** rather than silently approximating.

---

## 2. The native PowerPoint theme (build the theme, don't just paint shapes)

The most common structural failure is a deck that is *painted* to resemble Hoffman (hard-coded hex on individual shapes) while the underlying Office theme stays generic (`ChatGPT` / `Calibri`). Any new text box a user adds then defaults to Calibri, off-palette. **Set the theme itself.**

Theme font scheme — **major and minor Latin both `Poppins`**, with a font for each other script (`minorFont` is the same):

```
<a:majorFont><a:latin typeface="Poppins"/><a:ea typeface=""/><a:cs typeface="Noto Sans Thai"/>
  <a:font script="Jpan" typeface="M PLUS 2"/><a:font script="Hang" typeface="Noto Sans KR"/>
  <a:font script="Hans" typeface="Noto Sans SC"/><a:font script="Hant" typeface="Noto Sans TC"/>
  <a:font script="Thai" typeface="Noto Sans Thai"/><a:font script="Viet" typeface="Noto Sans"/></a:majorFont>
```

`ea` stays empty in the template, so PowerPoint picks from the list. A deck in one language names its font there, as the script in Section 1 does.

Theme colour scheme (map Office slots → Hoffman tokens):

| Office slot | Hoffman token | Hex |
|---|---|---|
| `dk1` (text 1) | navy | `182D43` |
| `lt1` (bg 1) | white | `FFFFFF` |
| `dk2` (text 2) | navy | `182D43` |
| `lt2` (bg 2) | paper | `FAFAF7` |
| `accent1` | lime | `D2EB00` |
| `accent2` | violet | `CB65FF` |
| `accent3` | purple | `6103B9` |
| `accent4` | aqua / cyan | `86FFF1` |
| `accent5` | teal | `145F7B` |
| `accent6` | lime-600 (AA text on light) | `687600` |
| `hlink` | teal | `145F7B` |
| `folHlink` | purple | `6103B9` |

Slide size: **13.333in × 7.5in** (16:9, = 1920×1080 at 96 dpi). Put logos and recurring page furniture on **slide masters / locked background layers**, not re-placed per slide. Ship example slides that demonstrate correct use, not empty placeholders — including one **mixed-font headline** (Poppins with a single Libre Baskerville Italic word).

If you are producing the binary `.potx`/`.pptx`/`.thmx` outside this environment, the table above plus `assets/asset-manifest.json` and `templates/powerpoint/layout-manifest.json` are the complete spec to build from. The shipped `Hoffman.potx` is built from exactly that spec by `tools/build_powerpoint_template.py`.

---

## 3. Fonts — presence is not use

**Font files being present in this repository does not make PowerPoint use them.** Filling the shipped `Hoffman.pptx` needs no fonts, because it already names them (Section 1). Before creating or exporting a `.pptx` any other way, the required fonts must be **installed, registered in the generation environment, or embedded in the finished file**. CSS `@font-face` only solves the HTML case. See `fonts/README.md` for the per-platform workflow.

Requirements:

- **Poppins is the default for all PowerPoint text** — set it as the theme major+minor font, and use the correct family/weight (e.g. `Poppins SemiBold`) rather than only a bold flag where the tool allows.
- **Libre Baskerville Italic is used only for the approved emphasis word or pull-quote.** Never upright Libre Baskerville for body or display.
- **In Japanese, Korean, Chinese, Thai and Vietnamese**, bold and emphasis follow "Another language" in Section 1 instead.
- A fallback is allowed only for emergency compatibility, and it must be **disclosed, never silently substituted**.

**Preflight (before generating):** confirm Poppins and Libre Baskerville Italic are available to the authoring tool; render a short specimen if availability is uncertain; **stop** if the tool cannot preserve the fonts and no fallback has been authorised.

**Finished-file test (after export):** inspect the theme fonts; inspect explicit `typeface` declarations in text runs; detect Calibri / Aptos / Arial or other unintended fallbacks; confirm fonts are embedded when portability requires it; and **open or render the actual `.pptx`**, not just the source HTML.

---

## 4. Logos — geometry is a contract

Every ratio lives in `assets/asset-manifest.json`. Verified intrinsics:

| Asset | Intrinsic | Ratio W:H |
|---|---|---|
| horizontal wordmark | 417.21 × 89.8 | 4.645991 : 1 |
| stacked wordmark | 311.39 × 162.49 | 1.916364 : 1 |
| boxed Storyline mark | 99.72 × 99.72 | 1 : 1 |
| full-frame Storyline line | 1920 × 1080 | 16 : 9 |

**Never set a logo's width and height independently.** Set **one** dimension and derive the other:

```
height = width / ratio          width = height * ratio
horizontal: 330px wide → 330 / 4.645991 = 71.03px tall   (NOT 86px)
```

The diagnostic deck placed the 330px-wide horizontal logo at 86px tall — a 3.837:1 ratio, ~21% too tall. In PowerPoint, enable **Lock aspect ratio**. **Any placed logo whose ratio differs from the manifest by more than 1% fails review.** For page chrome, use one approved size + position per layout family (e.g. 240px wide → 51.66px tall in a corner inside the 72px margin) — don't leave the chrome logo's dimensions to each slide.

**Surface → variant** (from `asset-manifest.json > surfaceToLogo`, never a generic light/dark binary):

- paper / white / sand → **2-colour** logo (`navy-lime`)
- **lime → 1-colour NAVY** logo (`navy`). The 2-colour logo is forbidden on lime — the lime accent disappears. This is the single most-missed rule.
- navy / purple / teal / lavender / dark image overlay → **1-colour pure white** (`white`; `white-lime` allowed on navy if the accent clears contrast)
- aqua / cyan → light surface → **navy** logo

---

## 5. Protected areas

Wordmarks and the **boxed Storyline monogram** are protected page elements. **No text, panel, image, card, chip, bar, diagram, arrow or decoration may enter the asset's bounding box plus its clearspace.** Compute the protected rect as the placed asset grown by its clearspace on all sides, and keep every other element out of it. Lock these on the master where the format allows.

Two Storyline treatments, two different rules:

- **Boxed monogram** on a light/non-navy surface behaves like a **corner lockup → protected**. (The diagnostic agenda deck put a third agenda bar over it — a 54×150px collision. Don't.)
- **Full-frame line** on a dark slide is a **background layer** — it sits above the fill and **behind content, which may overlap it**. It is not a protected zone. **One full-strength use per deck:** the bold line goes on the cover OR the closing (not both); on any other slide use it only faded to a low-opacity background texture (≈8–15%), never solid — a plain navy field has no line.

Protected zones should be visible as guides during layout and hidden in final output.

---

## 6. Layouts are contracts, and arrows must connect

**A layout code is a contract, not a descriptive label.** If a slide is labelled L03, L20, L35, L37 (or any code), preserve that layout's slot roles, hierarchy, element relationships and defining visual behaviour from `templates/powerpoint/layout-manifest.json`. If the content doesn't fit the layout, **choose a different layout** — never invent a new composition under the old code. (The diagnostic deck labelled workflow holding slides L02 (a one-word section divider) and a workflow slide L02 again; it called a three-circle diagram L20 (which wants 4–6 nodes on the arc) and rounded cards L37 (which wants vertical rules). Those are compliance failures the manifest is meant to prevent.)

**Workflow / live-demo slides (source → AI tool → output)** use **L35**: three horizontal nodes, source left, tool highlighted centre, output right, arrows anchored **between node edges**, one consistent geometry reused across every demo/holding slide.

**Connector rules:**

- Every arrow **connects two named elements**, starting at the source boundary and terminating at the target boundary or centreline. It may **not** terminate in open space.
- Use real connectors or grouped arrow components — **not an oversized arrow glyph floating between text boxes**.
- Build arrows in the **same layout pass** as their nodes so endpoints track the visible node/text, not an oversized textbox bounding box (the diagnostic down-arrow landed in the empty right half of a very wide "PowerPoint deck" text box — the visible words weren't under it).
- Reuse one shared workflow component across repeated demo slides.

---

## 7. Images — quality gates

- Preserve the original aspect ratio unless a deliberate crop is specified; **never stretch** an image to fill a frame. Use crop-to-fill or contain-with-space **explicitly**.
- Don't upscale a low-resolution image beyond a sane threshold; inspect the exported deck for pixelation.
- If no suitable approved image exists, use the **Hoffman placeholder** (`AGENTS.md Section 4`) — never insert a weak, stretched or irrelevant image to avoid a placeholder. Placeholders keep their label, aspect, generation size, art direction and prompt.
- **Fluent emoji are embedded files, never links.** A `.pptx` must render with no network: download every Fluent emoji used from `github.com/microsoft/fluentui-emoji` and insert it as a real asset — **PNG** for static **3D** (the storytelling default) and **Flat** (utility icons), **GIF/APNG** for animated 3D (PowerPoint plays GIF natively; reserve motion for the one emotional peak). Never hotlink a CDN URL and **never type raw Unicode emoji as icons** — they re-render per OS and break brand consistency (`AGENTS.md Section 8`).
- Test: compare each image's source pixel dimensions against its displayed dimensions in the exported deck.

---

## 8. Full-size visual review (every slide)

A contact sheet shows rhythm; it does not prove compliance. **Render every slide from the finished `.pptx` and inspect each at full size** — logos, fonts, alignment, image quality, text wrapping, arrows. Compare representative slides against the layout reference, re-open in PowerPoint when possible, and record pass/fail for every hard check below. "The file opened" and "nothing spilled off-canvas" are not proof the system was followed.

---

## 9. Finished-`.pptx` validation checklist

Run against the **finished file**, not the source used to make it. (These are also in `CHECKLIST.md` under "Finished PowerPoint file".)

**Precondition — the render has to be real.** A contact sheet or screenshot counts as evidence only when the renderer has Poppins (including ExtraBold), Libre Baskerville Italic and the font of the deck's language installed; LibreOffice without them substitutes fonts that wrap differently, and the sheet then hides mid-phrase title breaks and dead lower thirds (that is how one client deck shipped). Check `fc-list` for each family before rendering, and stamp any sheet rendered without them "FONTS MISSING — NOT EVIDENCE".

**Hard checks — fail the deck:**

1. File opens; slide count is as expected.
2. Slide size is 16:9 (13.333in × 7.5in / 1920×1080).
3. Theme colours match the Hoffman palette (Section 2).
4. Theme fonts are Poppins (major + minor); Noto Sans in a Vietnamese deck.
5. No unintended fallback font (Calibri / Aptos / Arial) in any slide text run.
6. Only approved logo files are used.
7. Every logo's aspect ratio is within 1% of the manifest ratio.
8. Logo variant matches the slide surface (lime → navy logo, etc.).
9. No content overlaps a protected logo / boxed-Storyline zone.
10. No element extends unintentionally beyond the slide.
11. No image is stretched (displayed ratio ≈ source ratio).
12. No low-resolution image enlarged beyond tolerance.
13. Every Fluent emoji is an embedded PNG/GIF asset (no external/CDN link, no raw Unicode emoji glyph in a text run doing icon duty).
14. Every diagram arrow connects to a visible target (not open space, not an oversized textbox edge).
15. No unresolved image placeholder or production note remains (unless intentionally requested).
16. Speaker notes are present when Presenter mode requires them.
17. No display heading wraps on its own: every heading's line count in the finished file equals its authored `<br>` count + 1, and no line exceeds its box width in the embedded font's metrics. An HTML → PPTX exporter that meets more rendered lines than authored breaks stops and names the slide; it never splits at the browser's wrap (`AGENTS.md Section 2.5`, "The break is authored").

**Advisory — warn, review, don't auto-fail:**

- More than 3 distinct type sizes on a slide.
- Presenter-mode visible word count above 15.
- More than ~7 visual groups on a slide.
- Excessive rounded rectangles (square corners are the default).
- A headline with no Libre Baskerville Italic emphasis word (Japanese, Korean, Chinese, Thai and Vietnamese follow Section 1 instead).
- A layout code whose structure doesn't match its manifest contract.

> `tools/title_check.js` covers check 17 on the HTML before export, in any browser with no install (`tools/title_check.py` is the CI runner). A validator for checks 1–13 and 16 exists in another deck project but is not part of this system yet, so until it lands in `tools/`, run those checks by hand against the finished file. When automated, it should inspect the OOXML package (theme fonts/colours, `<a:off>/<a:ext>` on logo pictures vs. the manifest ratios, picture source vs. displayed size, connector geometry) and report per-check pass/fail.

---

## 10. Copy-ready rule block (summarised in `AGENTS.md` Section 13)

> **Native PowerPoint rule.** When the requested output is `.pptx`, start from `templates/powerpoint/Hoffman.pptx` and fill its layouts; when hand-building a layout it lacks, use this file + the two manifests as the implementation source. Do not rebuild the theme, brand chrome or common layouts from scratch. Confirm Poppins + Libre Baskerville Italic are available to the creation environment before authoring — font files in this repo is not sufficient — and set the PowerPoint **theme** fonts to Poppins (Noto Sans in a Vietnamese deck). Use logos only through the asset manifest or master elements: preserve the approved ratio, lock it, choose the variant the background requires, and keep content outside the protected clearspace. Named layouts are contracts — preserve the structure or pick another layout. Every arrow must visibly connect a source and target. If no approved image is available, use the Hoffman placeholder — never stretch or pixelate. Validate and render the finished `.pptx`; do not deliver with fallback fonts, distorted logos, a wrong logo variant, protected-area collisions, stretched images or disconnected arrows.

---

## 11. Confidentiality

`references/` is confidential source material. **Never include it** in any `.pptx`, `.potx`, zip, published URL, PDF or handoff. Read it for context only; exclude it from everything that leaves the project.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
