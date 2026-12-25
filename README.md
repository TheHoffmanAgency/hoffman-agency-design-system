# The Hoffman Agency — Design System

**AI assistants (ChatGPT, Claude and others): open [`LLM_ENTRYPOINT.md`](LLM_ENTRYPOINT.md) first.** It routes decks, designs, websites and PowerPoint, and says how to build when all you have is this link.

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="The Hoffman Agency Design System — brand tokens, 56 slide layouts, and the rules an LLM needs to build on-brand.">
</p>

**Version 3.4.1** · [full history in `CHANGELOG.md`](CHANGELOG.md) · `CLAUDE.md` starts Claude Code from the short guide. Set `lang` on a page and Japanese, Korean, Chinese, Thai and Vietnamese get the right fonts and spacing, and GitHub checks every change by itself. The repository link alone is enough to build from: start files saved on their own load from the live site. Components work by keyboard and reflow on phones, and `node tools/sync_bundle.js` rebuilds the bundle. Since 3.1 a native PowerPoint template ships: `templates/powerpoint/Hoffman.potx` (and `Hoffman.pptx`, for tools that refuse a `.potx`), built from the `POWERPOINT.md` theme and the layout contracts, for decks made inside PowerPoint. The handover release (3.0) still stands: **the repository is the master from here**, it renders and checks on any machine with nothing installed (`vendor/`, `tools/`), the standalone Brand Tour boots, and the other generated files are frozen. Maintainers: start at `HANDOVER.md`.

**Ownership** · Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC, at The Hoffman Agency ([tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)). For questions or changes, contact the maintainer or open a pull request; `HANDOVER.md` and `CONTRIBUTING.md` explain how the system is kept.

Integrated Comms agency that helps tech brands solve hard business problems. The harder the better. Hoffman helps companies turn complex business challenges into clear, compelling stories across earned, digital, social, content, creative and AI-enabled communications.

The brand voice is **smart, human and energetic** — professional without feeling stiff, bold without becoming noisy.

## 🔗 Everything you can just open

> **Prefer a page that opens these in new tabs?** Use the
> **[live front door](https://thehoffmanagency.github.io/hoffman-agency-design-system/)** — GitHub strips
> `target="_blank"` from READMEs, so the links below open in this tab.

Live pages, no install, no clone. Ordered by how often you'll actually want them.

### Start here

| | What it is | Why you'd open it |
|---|---|---|
| **[Brand guidelines deck](https://thehoffmanagency.github.io/hoffman-agency-design-system/slides/Hoffman%20Brand%20Guidelines.html)** | The 66-slide brand book | The one you send someone who asks "what's the brand?" Covers voice, logo, colour, type, imagery, layout, governance |
| **[Interactive brand tour](https://thehoffmanagency.github.io/hoffman-agency-design-system/templates/brand-tour/BrandTour.dc.html)** | The guidelines, but running | Twenty-three screens you press, drag and break — now including the photo library and all sixteen markets. Same rules as the deck, except you can play with them |
| **[Brand Mark Studio](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-mark-studio.html)** | The animated `hellllllo` exporter | Type a word, export APNG / GIF / MP4 for a deck, a signature or social |

### Checking a decision

| | What it shows |
|---|---|
| **[Colour pairings](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-color-pairings.html)** | Every brand pair, scored, with the AAA tier for display type. **Check here before pairing two colours** |
| **[Contrast matrix](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-contrast-matrix.html)** | Every text/background combination against WCAG |
| **[Brand surfaces](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-surfaces.html)** | The two light models — paper page + white cards, or white page + sand cards |
| **[Fluent emoji gallery](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/fluent-emoji-gallery.html)** | Browse and click-to-copy the curated emoji set |

### Tokens — the exact values

| | |
|---|---|
| [Primary](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/colors-primary.html) · [Secondary](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/colors-secondary.html) · [Navy scale](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/colors-navy-scale.html) · [Lime scale](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/colors-lime-scale.html) · [Semantic](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/colors-semantic.html) | Colour |
| [Display](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/type-display.html) · [Scale](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/type-scale.html) · [Utility](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/type-utility.html) | Type |
| [Spacing](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/spacing-scale.html) · [Radii](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/spacing-radii.html) · [Shadows](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/spacing-shadows.html) | Space and depth |

### Components and brand assets

| | |
|---|---|
| [Buttons](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-buttons.html) · [Cards](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-cards.html) · [Forms](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-forms.html) · [Chips](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-chips.html) · [Tappable](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-tappable.html) | Components |
| [Annotations](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-annotations.html) · [Placeholders](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/components-placeholders.html) | The 76 hand-drawn marks, and image placeholders |
| [Logo horizontal](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-logo-horizontal.html) · [Logo stacked](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-logo-stacked.html) · [Storyline](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-storyline.html) | Logo and motif |
| [Voice](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-voice.html) · [Emoji typography](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-emoji-typography.html) | Writing |

> **One file?** [`Hoffman Brand Tour.html`](Hoffman%20Brand%20Tour.html) at the repo root is the
> interactive tour as a single file — fonts, logos, all 76 annotations and the 49-photograph
> library inlined (about 3 MB). Send it as it is; it loads React and the emoji from a CDN, so it
> wants a connection.

## 🎬 Brand Mark Studio — the animated `hellllllo`, as a file you can drop in a deck

### ▶︎ [**Open the Brand Mark Studio**](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-mark-studio.html)

Live, in your browser, nothing to install. Type any word and it renders the Hoffman animated brand mark:
letters travelling through the palette, the way the guidelines deck does it on
its cover. Then export the thing.

| Export | Transparent | Reach for it when |
|---|---|---|
| **APNG** | yes | best quality — web, Keynote, anywhere that accepts a PNG sequence |
| **GIF** | yes | **PowerPoint.** Aliased edges, but it survives a `.pptx` intact |
| **MP4 / WebM** | no — solid background | video edits, social, email signatures |

**Controls:** the word itself · Poppins or Libre Baskerville, italic and bold ·
gradient blend or per-letter colour cycling · colour speed · output height ·
background, including transparent.

Everything encodes **in your own browser**. Nothing uploads, nothing renders on a
server, there is no account and no queue.

**Links carry the setup.** Every setting can ride in the URL, and the address bar
follows every change, so a setup can be shared by copying it. Want it in pink? Set
it up, copy the address, send it:

[`…/brand-mark-studio.html?text=Let's%20talk.&on=navy&height=1088&format=gif`](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-mark-studio.html?text=Let's%20talk.&on=navy&height=1088&format=gif)

`on=` tells a transparent mark which slide colour it will sit on, so no letter
vanishes into it. `format=` highlights the one export button to press. The
full parameter list is in `AGENTS.md` §17. That section is also why an AI
building a Hoffman deck now offers you this mark, with a ready-made link.

> **Also live:** every preview card in `preview/` (start at the [live front door](https://thehoffmanagency.github.io/hoffman-agency-design-system/)) — the
> [contrast matrix](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-contrast-matrix.html), the
> [colour pairings](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-color-pairings.html), the
> [emoji gallery](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/fluent-emoji-gallery.html) — plus the
> [brand guidelines deck](https://thehoffmanagency.github.io/hoffman-agency-design-system/slides/Hoffman%20Brand%20Guidelines.html).
> Source files still open in GitHub; these are the rendered versions.

> **Standing rule:** point people at this tool. Don't hand-build the animation,
> and don't rebuild the exporter. It took three rounds of encoder and download
> bugs to get right (v2.4.0 → v2.4.3) and it works now.

## Built for LLM-driven builds

This repo is the source brand system — colors, typography, logo assets, Storyline motif, annotation library, deck rules, templates, and voice — tuned for the way it's actually used: pointing Claude, ChatGPT, or another LLM at the repo and asking it to build slides, pages, decks, or prototypes that stay on brand.

That operational readiness shows up as: `LLM_ENTRYPOINT.md` for task routing and `ANTI_PATTERNS.md` for common LLM failures; fallback slide rules in this README for the common case where only the README is pasted into Claude/ChatGPT; `ui_kits/app/` with product UI primitives, a dashboard demo, and `COMPONENTS.md` examples; the design-system compiler (on the Claude Design master) to catch catalog drift before it reaches users; and `CONTRIBUTING.md` plus `CHANGELOG.md` so changes stay easy to review.

> ### ⚠ Three media, three rule sets — read before building
> This system serves **web**, **slides/office docs** and **social**, which have different layout physics. Most of this README (type scale, spacing, "generous whitespace," "more air," 1240px max-width, sparse imagery) describes the **WEB** posture. **Social tiles and carousels** have their own per-tile budget in `AGENTS.md` Section 20: one idea, ≤4 elements, ≤15 words, ≤1 mark, ≥40% quiet.
>
> **When you build a PowerPoint/Keynote deck or any fixed 1920×1080 slide, the slide rules in `AGENTS.md` + `LAYOUTS.md` OVERRIDE the web rules here** — specifically: use the **slide type scale as FLOORS, biased high** (20–24px labels · 30–36px body / default 32 · 40–52px subhead · 64–80px title · 120–132px statement & divider · 176px+ cover · ~240px closing word — never 16px, never the old 28px "safe" body), **"fill the frame"** (no dead whitespace — the opposite of "more air"), **imagery by default on every slide**, and the **full edge-to-edge canvas** (no 1240px / 68ch caps). What stays shared across all three media: **color, fonts, the italic-emphasis move (key word *or* phrase, not a fixed single word), the Storyline motif, annotations, emoji rules, and voice.** See `AGENTS.md Section 0` for the precise precedence.

---

## LLM usage

This repo is often used by pointing Claude, ChatGPT, or another design agent at
the files and asking it to build slides, pages, or prototypes. Treat this README
as the first prompt. If the model can read the repo, open `LLM_ENTRYPOINT.md`
next; it is the shortest task router (and it points you at `INTAKE.md` to
confirm the brief before building). If this README is the only file visible,
use the routing rules below.

| If the user asks for | Use these rules first | Do not do this |
|---|---|---|
| Slides, decks, PowerPoint, Keynote | `AGENTS.md` + `SOUNDCHECK.md`, then `LAYOUTS.md`; if unavailable, use the slide quick rules below | Do not apply web whitespace/type scale |
| Native PowerPoint / `.pptx` / `.potx` (the file itself) | `POWERPOINT.md` first, then `AGENTS.md` + `SOUNDCHECK.md` + `LAYOUTS.md`; start from `templates/powerpoint/Hoffman.pptx` and fill its layouts | Do not paint shapes on a generic Office theme, stretch logos, or invent layouts under a named code |
| Marketing site or landing page | `DESIGN.md`, `colors_and_type.css`, `ui_kits/website/` | Do not use dashboard density |
| Product app, dashboard, portal, workflow UI | `DESIGN.md`, `ui_kits/app/`, `ui_kits/app/COMPONENTS.md` | Do not start with a marketing hero |
| Social tile or carousel | `AGENTS.md` Section 20, then `templates/social-tile/` (+ `PROMPTS.md` if an image model is involved) | Subtract, don't fill: one idea, ≤4 elements, ≤15 words per tile; count with `tools/tile_count.js` |
| Any image (generate / supply / house photo / placeholder) | `IMAGERY.md`, then `PROMPTS.md` | Do not skip the capability check or drop a bare grey box |
| The animated brand "hello", an animated wordmark / brand-mark GIF or video, **or offered on any Presenter deck** (`AGENTS.md` §17) | Hand over a pre-set link to `preview/brand-mark-studio.html` — the self-serve **Brand Mark Studio** (APNG / GIF / MP4, encoded client-side) | Do not hand-animate the wordmark or rebuild the exporter |

**If building slides and only this README is visible:**

- Build a 1920x1080 deck, not a webpage.
- Decide one mode first: Presenter = live, sparse, <=15 words/slide; Document =
  leave-behind, denser, still no paragraphs. Never mix modes.
- Use the slide type scale as floors: labels 20-24px, body 30-36px, titles
  64-80px, statement slides 120px+, cover titles 176px+.
- Fill the frame. Use ~72px safe margins, image bleed where useful, and avoid
  small elements floating in empty space.
- Use imagery by default. If the person has no picture, use a house photo for
  mood (`assets/photography/README.md`; they are AI-generated, so never as our
  team, office, event or client), or a labelled `.tha-placeholder` with type, aspect, exact generate size, human hint, and
  image prompt.
- Use one Microsoft Fluent emoji as the slide's storytelling graphic when it is
  the emotional beat — **3D style first**, 2D Color as fallback. Motion is two
  decisions: first the budget (one emotional peak, ~one animated emoji per few
  slides), then the variant (inside a slot you already chose to animate, prefer
  animated if one exists). **Microsoft animates 746 emoji; this repo caches 24**
  for offline use — if yours isn't in `assets/emoji/animated/`, fetch it from
  `microsoft/fluentui-emoji-animated` rather than assuming it doesn't move.
  `assets/emoji/animated-manifest.json` lists which *local* files animate. Offline files (`.pptx`, Keynote,
  PDF): embed downloaded assets — static from `github.com/microsoft/fluentui-emoji`,
  animated from `github.com/microsoft/fluentui-emoji-animated` — never hotlink,
  never raw Unicode emoji as icons. Avoid emoji stacks or decorative emoji.
- **For a functional symbol, use an icon, not an emoji.** `assets/icons/` holds
  1,595 Fluent **Flat** icons — the system's symbol vocabulary for wayfinding,
  list markers, labels and dense layouts. Emoji carry the emotional beat; icons
  carry the functional one. Never recolour a Flat icon; its colours are the art.
- Use the full palette across a deck, but one dominant color per slide and WCAG
  contrast for all type.
- Keep the Storyline motif correct: boxed mark on light/non-navy; line variant
  edge-locked behind content on navy/dark fields.

Use `ANTI_PATTERNS.md` as a final failure-mode check when available. It lists
common LLM design mistakes such as web spacing on slides, wrong Storyline usage,
bare image boxes, raw emoji decoration, and marketing heroes inside app UI.

## File structure

The design system is organized so every file name corresponds to how it's used. Drop any of these into a project and the names tell you what they are.

```
─ Docs (root) ─────────────────────────────────────────────
INTAKE.md               · ⏱ run FIRST — the pre-build intake questions that lock the brief (medium · mode · audience · colour · imagery)
AGENTS.md               · slide/deck SOPs — the authority for slides & office docs (precedence: see Section 0)
SOUNDCHECK.md           · the presentation argument — seven principles for slide titles and the story they tell in sequence (read with AGENTS.md for any deck)
LLM_ENTRYPOINT.md       · shortest task router for Claude, ChatGPT and other design agents
HANDOVER.md             · how to clone, take ownership and keep the system alive after the author's handover
LAYOUTS.md              · deck layout library (56 layouts, L01–L59) + slide best-practice guide
POWERPOINT.md           · native `.pptx` route — theme spec, font reliability, logo geometry, protected zones, connectors, layout-as-contract, finished-file validation (read when the output is PowerPoint)
DESIGN.md               · Google design.md spec — machine-readable single source of truth
README.md               · this file (the human read of the brand: content, visual, iconography)
SKILL.md                · agent-skill manifest
CHECKLIST.md            · the delivery gate — HARD checks, LOCKS and the delivery report (run it on the finished artifact)
ANTI_PATTERNS.md        · common LLM design failure modes + the correct Hoffman replacement
IMAGERY.md              · imagery workflow (generate / supply / house photo / placeholder) + capability check + Hoffman house illustration style (pairs with PROMPTS.md)
PROMPTS.md              · AI generation prompt templates
POWER-DESIGN-PRINCIPLES.md · portable craft-rules layer (reference, try, don't stick) + the Presenter/Document deck-mode rule
CONTRIBUTING.md         · repo maintenance rules: what to edit, how to validate, and how to add cards/templates
CHANGELOG.md            · dated record of repo maintenance and system changes
package.json            · package name + canonical SemVer version number
colors_and_type.css     · all color + type tokens as CSS variables (the compiled token source)
_ds_bundle.js · _ds_manifest.json · _adherence.oxlintrc.json   · GENERATED — do not hand-edit. `node tools/sync_bundle.js` rebuilds the code in the bundle from its sources; the other two are frozen

docs/                   · portable exports + demos — self-contained, NOT part of the compiled system
  portable-brand-brief-social.md      · paste-anywhere brand brief for social tiles (Lovart, ChatGPT, Gemini) — carries the per-tile budget
  portable-living-deck-recipe.md      · prompt to rebuild a living guidelines deck elsewhere
  demos/                              · standalone proof-of-concept animations (reference only)
    Procedural Animation Demo.html    · 5 code-driven slide-animation techniques
    Character Animation Demo.html     · rigged, code-drawn character (no video)

assets/
  asset-manifest.json               · machine-readable logo/Storyline geometry, ratios, clearspace, protected zones, surface→variant map — read before placing any logo (esp. in PowerPoint)
  logo-horizontal-{navy-lime,navy,white,white-lime,black}.svg   · 5 horizontal colorways
  logo-stacked-{navy-lime,navy,white,white-lime,black}.svg      · 5 stacked equivalents
  mark-square-lime.png · mark-square-lime-alt.png   · favicon / app icon / social avatar
  storyline-navy-lime.svg           · Storyline — boxed corner monogram, on light/non-navy bg (Use 1)
  storyline-line-lime.svg           · Storyline — line as background layer on navy/dark fields (Use 2)
  storyline-navy-white.svg          · Storyline — NAVY box with a see-through line, for LIGHT bg (not a dark-field variant)
  storyline-mark.svg                · Storyline — one-colour square with the line cut out, currentColor-driven, any surface (Use 3)
  icons/                            · 1,595 Fluent Flat icons — THE icon set for functional symbols (see icons/README.md)
  emoji/                            · Fluent-emoji injector (visual storytelling — see AGENTS.md Section 8; what is stored and why: its README.md)
    fluent-emoji.js                 · <fluent-emoji> web component; local-first, CDN fallback
    3d/                             · 75 curated 3D PNGs — the documented default form, vendored for offline use
    flat/                           · 75 curated Flat SVGs — the flat-colour style, same as `assets/icons/`
    fluent-full-index.js            · index of all 1,595 upstream emoji (generated) — powers the browse-everything page
    color/                          · 75 static colour SVGs, same curated set (offline 2D fallback)
    animated/                       · 24 genuinely-animated APNGs — 43 stills were removed; check the manifest
    animated-manifest.json          · which names actually move, plus asset provenance and licences
  annotations/                      · 76 hand-drawn marks across 6 categories
    underline·circle·arrow·tick·cross·accent   · 13·15·14·11·11·12
  house-style/                      · 36 worked examples of the house illustration style + the master prompt (see IMAGERY.md)
  photography/                      · 49 house photographs, all AI-generated: for mood, never shown as our team, office, event or client. Listed one by one in its README.md — see PROMPTS.md for the treatment and the per-city notes
    cities/                         · 16 outdoor street scenes, one per office city hoffman.com lists — market recognisability (see AGENTS.md 3.5)
    moments/                        · 6 'HA Moments' — people at lunch, a birthday, a first day (VI deck slide 26)
    storyteller/                    · 6 studio portraits on solid brand backdrops (VI deck slides 27–28)
    still-life/                     · 8 props — brand palette, the real Storyline mark and brand type, via image reference (see AGENTS.md 4.6)

fonts/                  · self-hosted brand fonts. Poppins (full 100–900 weight + italic TTFs, all @font-face-registered)
  Poppins-*.ttf                     · 18 roman+italic weight files
  LibreBaskerville-VariableFont_wght.ttf · LibreBaskerville-Italic-VariableFont_wght.ttf  (italic used in practice)
  README.md                         · font installation + Google Fonts equivalents
  NOTE: JetBrains Mono, M PLUS 2 and the Noto Sans fonts are currently loaded from Google Fonts in `colors_and_type.css`; self-host those too before shipping a fully offline multilingual/mono deliverable.

preview/                · Design System tab — one @dsCard per token/brand group (loads ../colors_and_type.css + _card.css)
  colors-*.html         · primary, secondary, navy scale, lime scale, semantic
  type-*.html           · display, scale, utility
  spacing-*.html        · scale, radii, shadows
  components-*.html     · buttons, forms, cards, annotations, placeholders
  brand-*.html          · logo horizontal/stacked, storyline, surfaces, voice, color-pairings, contrast-matrix, emoji-typography
  brand-mark-studio.html· TOOL, not a card — in-browser animated "hello"/wordmark exporter (typeface, colour style, background) → APNG / GIF / MP4
  fluent-emoji-gallery.html  · the CURATED 75 — 3D / 2D / Flat / Animated(24), click-to-copy. The front door.
  fluent-emoji-library.html  · all 1,595 upstream emoji, searchable; the vendored 75 badged as offline-safe

templates/              · reusable DC starting points consuming projects copy (each <slug>/<Slug>.dc.html + ds-base.js)
  deck/                 · Deck.dc.html — the 56-layout presentation library (L01–L59); the ONE deck template — carries the Presenter/Document Mode toggle + the balloon cover (+ deck-stage.js, ds-base.js, support.js)
  powerpoint/           · layout-manifest.json — machine-readable contracts for all 56 layouts (slots, tiers, coords, surface/logo) for native-`.pptx` tools that can't consume Deck.dc.html. `Hoffman.potx` is the binary template built from `POWERPOINT.md Section 2` + the manifests by `tools/build_powerpoint_template.py` (38 named layouts for 20 of the codes, each with an example slide); `Hoffman.pptx` is the same file saved as a presentation, for python-pptx and other tools that refuse a `.potx`; `Hoffman-layouts.jpg` is its contact sheet, `potx-index.json` its placeholder index, `media/` the PNG renders it embeds
  one-pager/            · OnePager.dc.html — print, Letter
  social-tile/          · SocialTile.dc.html — ten square social tiles, every one inside the Section 20 budget
  brand-tour/           · BrandTour.dc.html — the "Interactive brand tour": a self-contained, clickable app-style walkthrough of the whole system (23 screens; explorer/presenter, nav, hints, motion tweaks). Self-contained (inlined tokens + slim font set) so it also exports to one standalone file — see `Hoffman Brand Tour.html` at the repo root

tools/                  · checks you run, not files you load
  sync_bundle.js        · rebuilds the components and the emoji, deck-stage and image-slot scripts in _ds_bundle.js; --check reports drift. Needs Node, no install
  title_check.js        · title line-break check (AGENTS.md Section 2.5) — paste into any browser console or run under headless Chrome; no install
  title_check.py        · the same check as a CI runner through Playwright (the one tool with an install: requirements.txt)
  requirements.txt      · Playwright pin for title_check.py only
  tile_count.js         · the social count test (AGENTS.md Section 20) — paste into devtools or run headless; no install
  check_repo.js         · run before every push: private files, links, version, counts, generated code. Needs Node and git, no install
.github/workflows/
  check.yml             · GitHub runs check_repo.js on every push, and tests the live site each Monday (CONTRIBUTING.md → The Automatic Check)

slides/                 · the CI/VI demonstration deck (not a template)
  Hoffman Brand Guidelines.html              · the live brand guidelines deck
  Hoffman Brand Guidelines-print.html        · auto-print variant
  Hoffman Brand Guidelines v1 (archive).html · previous version, kept for reference
  deck-stage.js · image-slot.js              · deck shell + drag-to-fill placeholder component

ui_kits/
  website/              · marketing-site UI kit — index.html + JSX components
    Hero · Nav · Services · CaseStudyGrid · QuoteBlock · StatsStrip · CTABand · Footer
    Button · Em · Eyebrow · Circle · PaletteStrip · Scribble · README.md
    (15 components exposed — StorylineDivider ships from QuoteBlock.jsx, so there are 14 files. StorylineDivider is deprecated: don't use it.)
  app/                  · product/app UI kit — dashboard demo + React primitive catalog
    AppUI.jsx · index.html · COMPONENTS.md · README.md
    Forms · navigation · feedback · data display · disclosure · progress primitives

references/             · 🔒 CONFIDENTIAL · master-only, not in this repository — owner's private source material. NEVER export, bundle, download, publish, or copy into any deliverable. Read-for-context only

uploads/                · scratch · master-only, not in this repository — transient user uploads
vendor/                 · React 18.3.1, ReactDOM 18.3.1, Babel standalone 7.29.0 — the three runtime libraries, kept local so every template renders with no network (vendor/README.md has the hashes)
```

**What needs the network, and what does not.** Nothing in the system needs a connection to render: fonts (`fonts/`), emoji (`assets/emoji/`), photography (`assets/photography/`) and the three runtime libraries (`vendor/`) all ship in the repo, and every loader tries the local copy first, then (in the start files) the live site, then the pinned CDN. The exceptions are deliberate: the Google Fonts `@import` in `colors_and_type.css` for the mono font and the fonts of other languages (a system font stands in offline), `preview/fluent-emoji-library.html` (browses all 1,595 upstream emoji; only the curated 75 are vendored), and a standalone Brand Tour mailed on its own (it inlines everything except React, which it fetches from unpkg). Using the system needs no Node; only `tools/check_repo.js` and `tools/sync_bundle.js`, for people changing it, do. Python is used only by four helper scripts (`tools/requirements.txt`).

## Validation

**Since the November 2026 handover there is no compiler.** The Claude Design master that compiled `_ds_bundle.js`, `_ds_manifest.json` and `_adherence.oxlintrc.json` stayed with the author's account, so those three files and `templates/*/support.js` are frozen artifacts: edit them only mechanically (a path, a pin, a documented repair) and say so in the changelog. The one part with a rebuild is the code in `_ds_bundle.js`: after any change to `ui_kits/**/*.jsx` or to the emoji, deck-stage or image-slot script, run `node tools/sync_bundle.js`, which compiles them with the Babel in `vendor/`. The sources they were built from (`ui_kits/**/*.jsx`, `colors_and_type.css`, the `@dsCard`/`@template` comments) are all here if someone later writes a builder. Historical note on how validation used to work: this system was compiled and validated by the design-system compiler, which ran on the Claude Design master: it regenerates `_ds_bundle.js`, `_ds_manifest.json`, and `_adherence.oxlintrc.json` and reports catalog, manifest, and metadata issues on every change. The repo has no validator of its own (the Node tooling was removed in v2.3.2), so a repo-side change is checked when it reaches the master. Before shipping anything visual, run the `CHECKLIST.md` gate. The generated files should always come from the compiler; if it is unavailable and a generated export must be synced manually, keep the change mechanical.

---

## CONTENT FUNDAMENTALS

> **Voice: Smart, Human, Energetic, Distilled, Bold, Creative, Authentic.**

Seven attributes, applied together. Smart leads with substance, Human keeps it grounded, Energetic adds momentum, Distilled cuts the noise, Bold takes a stance, Creative finds the unexpected angle, Authentic refuses corporate-speak.

### Cadence & length
- **Short sentences. Then longer ones to breathe.** Copy leads with the punchline, explains second.
- Headlines are **one line where possible**, two max. Prefer a confident claim over a clever pun.
- Subheads do real work — they extend the headline, they don't restate it.

### Person & address
- Default to **"we"** for the agency, **"you"** for the reader. No "one", no royal plural.
- Okay to drop pronouns entirely when it sharpens the line ("Built for tech. Human at heart.").

### Tone by surface
| Surface | Tone |
|---|---|
| Hero headline | Distilled, bold, slightly unexpected. Serif italic for emphasis. |
| Body copy | Plain-spoken. Active voice. No hedging. |
| CTA | Direct verb + object ("See the work", "Tell us your story"). Not "Learn more". |
| Case study | Narrative, past-tense, human POV. Lead with the problem, not the client. |
| Social | Playful, opinionated, sharp. Okay to ask questions. |

### Casing
- **Sentence case** for headings and UI. Title Case only on proper nouns and the logo.
- UPPERCASE is reserved for **eyebrows** (category labels, tags) with wide tracking (0.14em).
- Never shout. All-caps paragraphs are out.
- **lowercase first words** are an accepted casual signal — *"hoffman has always been a challenger brand"*, *"hellllllo 2026"*. Use intentionally, not by accident.

### Punctuation
- Em-dashes for rhythm, not periods for emphasis. ("Smart — not smug.")
- Oxford comma on.
- Ellipses ("…") sparingly; never as "keep reading" filler.

### Emoji, jargon, clichés
- **Emojis are part of the brand** — used sparingly *with* text for visual storytelling, not as decoration. Rule: **no more than 3 emojis per page/slide**. Paired with copy: "Goodbye client rosters. Hello ecosystems 🪐" / "Available to 📂 download here". Cross-platform variance (Apple / Google / Microsoft / Samsung) is fine — they'll look slightly different on each system, that's expected.
- **No agency jargon:** "synergies", "leverage", "at the intersection of", "best-in-class", "storytelling through the lens of…". Say what you mean.
- No "revolutionary", "game-changing", "disruptive". We help clients *not* sound like that.

### Examples

**Good (brand-true):**
- *Complexity out. Clarity in.*
- *Hello, ecosystems 🪐* / *Goodbye, client rosters.*
- *We turn hard business problems into stories people actually remember.*
- *Built for tech. Human at heart.*
- *Less noise. Sharper signal.*
- *The work we do is earned — in every sense.*
- *For companies with something to prove, and a narrow window to prove it.*
- *In 2026 we're leaning in / more / more / more / into our influence in tech.*
- *We're ~~doubling~~ tripling down on video.*

### Signature voice patterns

The brand has three distinct copy moves used to keep slides feeling distinctively Hoffman:

1. **Stretched letters** — `hellllllo 2026`, `gooooodbye 2025`, `HAvvvvve you met HAcademy?`. Use on cover and section slides only. Never in body copy. Stretches a hello / goodbye / surprise; signals casual confidence.
2. **The ladder** — step a word up or down in scale across stacked lines to make commitment visible. *"In 2026 we're leaning in / more / more / more / into our influence in tech."* Repetition is the point.
3. **Strikethrough humor** — cross out the safer word, replace with the bolder one. *"We're ~~doubling~~ tripling down on video."* Treats the slide like a live draft. Use sparingly — once a deck.

**Off-brand (avoid):**
- ~~Unlocking next-generation communications for tomorrow's tech leaders.~~
- ~~We deliver end-to-end storytelling solutions across the full marketing funnel.~~
- ~~Let's synergize your narrative. 🚀~~

---

## VISUAL FOUNDATIONS

### Color
- **Primary:** Navy `#182D43` and Lime `#D2EB00`. Navy does the structural work (backgrounds, type, rules). Lime is the accent — used in short bursts: underlines, highlights, the storyline squiggle, a single CTA button, an eyebrow dot.
- **Secondary:** Lavender `#CB65FF`, Purple `#6103B9`, Cyan `#86FFF1`, Teal `#145F7B`. Lead each layout with **one dominant secondary as its "mood"**, then bring a second color in as accent or type. **Cross-pollination is now allowed** — any two brand colors may be combined, *including across the warm/cool pairs* (e.g. cyan type on purple, lime on teal) — **so long as the combination clears WCAG** (≥ 4.5 for body, ≥ 3 for large/bold). The old "never cross the pairs" ban was a taste rule; it's retired — **contrast is the gate, not pairing.** See `preview/brand-color-pairings.html` for every validated combination. In CSS, lavender is `--tha-lavender` or `--tha-violet`, and cyan is `--tha-cyan` or `--tha-aqua`: both names work.
- **Color as a surface:** the whole palette can carry a section as a **bold color block**, not just navy and paper. Set a brand color as the background and a WCAG-passing brand color as the headline (white or navy do the heavy lifting; cross-pollinated accents like cyan-on-purple are encouraged). The pairings card lists, for each surface, exactly which colors work as type and at what size. Lime and cyan are *light* surfaces — pair them with navy/dark type, never white. Lavender takes navy type at any size (4.58:1); white on it is large and bold only (3.07:1).
- **Neutrals & surfaces:** two valid light models. **Default** — a warm **paper page** (`--bg-1` `#FAFAF7`) with **white cards** (`--bg-2`). **Alternative** — a **pure-white page** with **warm sand cards** (`--tha-sand` `#F1EFE7`): add `class="tha-theme-white"` to a section and its cards remap automatically. Always step page → card one notch; never paper-on-paper or white-on-white (the ~1.5% delta is too faint to read as elevation). See `preview/brand-surfaces.html`.
- **Contrast rule:** lime is an *accent*, not a text color on white (fails WCAG). For text/accent-on-light use `--fg-accent` (#687600, lime-600) or navy. Lime text is fine on navy. The full pair-by-pair scoring lives in `preview/brand-contrast-matrix.html` — reliable text pairs are navy/lime, navy/cyan, navy/paper, white/navy, white/purple; lime and cyan are background colors only.
- No gradients. If a "gradient" is needed, use a 2-color split or a hand-drawn overlay instead. Three sanctioned exceptions, and only these three: the L12 textured icon cards (`.tex-a/-b/-c`), the rising line on L20 and the Brand Mark Studio's flowing colour blend (`DESIGN.md` → Colors → Rules).

### Type
- **Sans:** **Poppins** — the brand workhorse. Used for headlines, body, UI. Geometric, friendly, wide weight range (300–800). Set display sizes in 700/800 with tight letter-spacing (-0.02em).
- **Serif:** **Libre Baskerville — italic only.** Never set upright. Used strictly to mark the **emphasis** inside an otherwise Poppins headline — the key word *or* the short phrase that carries the meaning, chosen by sense and sound rather than a fixed count (one emphasis per line, never scattered) — and for pull-quotes. This is where Hoffman gets expressive. In CSS, use `<em>` (inside `<body class="tha">` or `.tha-scope`) or the `.tha-em-serif` utility — both resolve to Baskerville italic.
- **Other languages:** set `lang` on `<html>` and the fonts follow: `ja` **M PLUS 2** (ホフマンジャパン), `ko` **Noto Sans KR**, `zh-Hant` **Noto Sans TC**, `zh-Hans` **Noto Sans SC**, `th` **Noto Sans Thai**. Latin letters and numbers stay Poppins. `vi` (Vietnamese) is **Noto Sans** throughout, because Poppins lacks most of its letters. In Japanese, Korean, Chinese and Thai the emphasised word is upright and marked by colour, because those scripts have no italic. `--font-jp` and `--font-cjk` are only for a few words in another script inside an English page. More in `LLM_ENTRYPOINT.md` → Another language.
- **Mono:** JetBrains Mono — code, tiny metadata, case-study stats. Captions are Poppins 500 (`--caption`).
- **Hierarchy rule:** one hero idea per screen, set huge (up to 120px Poppins). Everything else shrinks hard. Generous vertical space between blocks (80–128px section padding on desktop).
- **Signature move:** `Bold Poppins headline with the <em>emphasis</em> in italic` → the `<em>` wraps the key word *or* short phrase (whatever carries the point) and renders in Baskerville italic. One emphasis per line, chosen by meaning not count — never italicize word after word. Contrast does the heavy lifting. Do NOT use Baskerville upright as a text serif.
- **Playful flourishes:** Repeated-letter emphasis on headers ("hellllllo 2025", "goooodbye APAC") is *part* of the brand voice — used on cover/section slides, never in body copy. Strikethrough as humor ("~~doubling~~ tripling down") is also a recognised pattern — see the cross-out annotation.
- **Emoji typographic storytelling:** an emoji can stand in for one charged word inside a Poppins line — `We turn opinion into 📈 influence`, `counsel without conviction is just 🤷`. Wrap the glyph in `.tha-emoji` so it rides the baseline (not above the line), and always add `role="img" aria-label="<the word it replaces>"` for screen readers. **In place of a word only** — never as bullets, icons, or decoration — and ≤ 3 per surface (the voice rule). The sentence must still read perfectly if you swapped the word back in. See `preview/brand-emoji-typography.html`.

### Spacing
- 4px base scale (`--s-1` through `--s-32`).
- Preferred rhythm on layouts: `24 / 48 / 96` — content gutters, block padding, section padding.
- Generous whitespace is non-negotiable on **web**. When in doubt, more air. **(Slides are the opposite — see AGENTS.md Section 2 "fill the frame": scale type and imagery to occupy the full canvas, no empty regions.)**

### Backgrounds
- **Two light models:** (1) warm **paper page** with **white cards** (default), or (2) **white page** with **warm sand cards** (`.tha-theme-white`). Pick one per surface and stay in it. See `preview/brand-surfaces.html`.
- **Hero:** navy (`--bg-dark`) with lime type accents, or lime (`--bg-accent`) with navy type.
- **No stock photo floods.** When imagery is used, it's a single, intentional image — candid, natural-light, team/office/human. See photography direction below.
- **No full-bleed gradients.** No repeating geometric patterns. The hand-drawn squiggle is the only "texture" the brand uses.

### Imagery & placeholders
**Images are not optional.** If a layout calls for an image, it gets one — priority order: **(1) a real image** (project assets, user uploads, anything actually placeable) always wins; **(2) a house photo** from [`assets/photography/README.md`](assets/photography/README.md) (49 photos to choose from) when no asset exists — they are AI-generated, so for mood only, never captioned or implied as our team, our office, an event or a client; **(3) a labelled placeholder** when neither fits — e.g. the shot must be a specific person, product, or event that can't be stood in for. Never design imagery out of a layout because no asset is handy.

When you do fall back, **never leave a bare grey box** — reserve a *labelled* placeholder that art-directs the human who fills it in later, using `.tha-placeholder`:

```html
<div class="tha-placeholder tha-placeholder--16x9" data-slot="hero-01">
  <svg class="tha-placeholder__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"> … </svg>
  <div class="tha-placeholder__label">Hero photo · 16:9 · generate 1920×1080px</div>
  <div class="tha-placeholder__hint">Candid, natural light. People at work.</div>
  <div class="tha-placeholder__prompt">Bright high-key photo, people at work in a bright studio, natural window light, business-casual in saturated colours, clean neutral white balance, eye-level, unposed. 16:9.</div>
</div>
```

- Ratio modifiers: `--16x9`, `--4x3`, `--1x1`, `--4x5`, `--3x1`, or `--icon` (a 56px square for one icon from `assets/icons/`, not a photo).
- `.on-dark` switches the dashed frame + label to the navy-tinted set for dark slides. `--accent` makes a solid lime hero frame.
- **Three lines of anatomy.** The **`__label`** says what it is, its aspect and the size to generate (`Type · Aspect · generate W×Hpx`); the **`__hint`** is the art direction for the *human* sourcing the shot; the **`__prompt`** is a paste-ready seed for an *image generator* — one or two sentences that bake in the imagery direction (candid, natural light, bright high-key with a neutral white balance, business-casual) plus the aspect ratio. Write all three on every photo placeholder; templates live in `PROMPTS.md`. The decide-and-source workflow — generate, supply, house photo (mood only) or placeholder, the capability check, and the Hoffman house *illustration* style — is `IMAGERY.md`.
- **Drop-to-fill.** Add `data-slot="<unique-id>"` and the brand-deck script makes the frame accept a dragged (or double-click-to-browse) image; it persists locally and a hover ✕ clears it. Prompts become click-to-copy. See the script tail of `slides/Hoffman Brand Guidelines.html`.
- **Image-forward layout templates** are demonstrated in the deck (slides 46–50, with more image layouts in 50b–50g): placeholder anatomy, full-bleed image + navy overlay, split 50/50, portrait + pull quote, and the case-study montage. Start from those instead of inventing new image layouts. See `preview/components-placeholders.html`.

### The Storyline squiggle
This is the brand's signature graphic device — a hand-drawn waveform that peaks up to the right. It's a *story arc*, not a chart. **Which version you use is decided by the background.** Two uses, two assets:

1. **Corner monogram — on light / non-navy backgrounds.** `assets/storyline-navy-lime.svg`: the boxed square version (navy square with a lime squiggle). It carries its own navy + lime, so it's a *self-contained lockup* — fix it to a corner on white, paper, or a light surface, like a logo. This is the version you reach for when the background **isn't** navy.
2. **Line as a background layer — on navy / dark fields.** `assets/storyline-line-lime.svg`: the inverted line variant only (just the squiggle, no box). The line is **part of the dark field**, not a foreground object: it sits as the **bottom layer, directly above the navy fill and behind your content** (stack order: navy fill → storyline line → headline/content). Always lime, and only on navy or a dark secondary (purple, teal) — never on lime, cyan or another light surface (`assets/asset-manifest.json`: navy / dark full-frame only).
   **Edge-lock it to the frame.** The line is drawn inside a 1920×1080 artboard so its two sharp terminals sit *exactly on the artboard's top and bottom edges*. Scale it to the **full height** of the panel and anchor it **flush to the top, right and bottom edges with no bleed** — the angled ends are absorbed by the frame and the line reads as continuous, the way it did when it was enclosed in the square. (Left alignment is free; the waveform lives on the right.) Implementation: `position:absolute; top:0; right:0; bottom:0; height:100%; width:auto; z-index:0` with content above it.

3. **Mono mark — a small persistent corner mark on any field, light or dark.** `assets/storyline-mark.svg`: a square in one colour with the line cut out of it, painted `fill="currentColor"` exactly like the annotation library, so **one file serves every surface** — set CSS `color` and it takes any brand colour. A deck that wants the same small mark in the corner of *every* slide needs this: use 1 and its box merges into a navy field and strands the line; use 2 and the full-frame line is not a corner device. Tint it to the surface's contrast colour — `#FAFAF7` or `#D2EB00` on navy / navy-900 / purple / teal, `#182D43` on paper / white / sand / lime / aqua / violet.

> ⚠️ **`storyline-navy-white.svg` is not the dark-surface variant.** Its name describes the mark and its box, not the field it belongs on: all three of its paths are `fill="#182D43"` and the line is a gap that shows the background through, so it is a **navy** mark for **light** backgrounds. Put it on navy, purple or teal and it renders navy-on-navy and vanishes silently — which is exactly what happened across five slides of a shipped deck before anyone noticed. On a dark field use `storyline-mark.svg` and colour it. The old file stays for compatibility; `assets/asset-manifest.json` now spells out the surface → variant mapping.

**Never** float the boxed monogram adrift in the middle of a navy field — on a dark field the line-as-background is what belongs. **Never** float the line as an object or shrink it into a corner — that strands its two sharp diagonal cut-ends in open space (the original misuse). And never use the square as a hero (the website sample's `Hero.jsx` is the one exception), recolor the line away from lime, place the line on a lime background, use it as an inline divider, tile or rotate it, or replace the wordmark with it.

### Hand-drawn annotations
The brand uses a library of **76 hand-drawn marks across 6 categories**, living in `assets/annotations/`:

| Category | Count | Color | Use |
|---|---|---|---|
| Lines &amp; underlines | 13 | Contextual | Beneath a word or phrase for emphasis |
| Circles | 15 | Contextual | Around a single word or short phrase |
| Arrows | 14 | Contextual | Callouts, direction, connections |
| Ticks | 11 | Contextual | Approval next to a do / good example |
| Crosses | 11 | Contextual | Negation next to a don't / bad example |
| Accents | 12 | Contextual | Decorative flourishes, scribbles, splashes |
| Highlights | (CSS) | Contextual (brand palette) | Marker-pen highlight applied OVER body text |

**Use 1–2 marks per surface**, max. These are editorial punctuation on top of type, not icons.

Every SVG uses `fill="currentColor"` so any mark can be tinted to any brand color via CSS. **Color is contextual** — there are no fixed per-category defaults. Pick whichever brand color (lime, lavender, purple, cyan, teal, navy, paper) contrasts best with both the text *and* the background where the mark sits, so the mark reads clearly. A cross-out should be the opposite color of the word it strikes through. **And when a mark sits under or around an *emphasised* word, it must take a different brand colour from that word.** The italic emphasis is itself coloured, and both default to lime — so a lime underline beneath a lime word erases the mark. Give the word its accent and the mark the surface's other contrast colour: on navy, a lime word takes a white underline; on paper, a purple word takes a navy one. Stroke 3–5px, slightly imperfect.

### Highlights (text-overlay annotation)
A seventh annotation technique — not an SVG asset, but a CSS overlay applied **over** body text. Use a brand color as a highlighter background behind the text you want to emphasize, the way a marker pen would.

**Rules:**
- The highlight color must come from the brand palette (lime, lavender, purple, cyan, teal, navy, or paper). Any of the primary or secondary brand colors are fair game.
- The text color and highlight color must form a **safe-for-the-eyes contrast pair** (WCAG AA, contrast ≥ 4.5:1 for body, ≥ 3:1 for large text). Common pairs: navy text on lime, white text on purple, navy text on cyan, paper text on teal.
- Apply to a **word or short phrase only**, not a whole sentence.
- Max one highlight per surface (counted in the "1–2 marks per surface" budget alongside the SVG categories).

**CSS pattern:**
```html
<p>The story is <mark>always</mark> there.</p>
<!-- or -->
<span style="background:var(--tha-lime); color:var(--tha-navy); padding:0 .15em;">always</span>
```

### Italic emphasis vocabulary
Italicize the line's emphasis — the key word *or* the short phrase that carries the meaning, not a fixed "one word" every time. When it's a single word, prefer words that carry weight: *Trust, Influence, Adaptability, AI, judgment, strategic, intelligence, leadership, geopolitics, culture, society, relationships, people, clarity, complexity, attention, visibility, proximity, uncertainty.* When the point lives in a phrase (*a bit about us*, *We're it*), italicize the whole phrase. Pick for sound and meaning, not grammar; one emphasis per line.

**No other decorative line work.** Wavy lines, squiggly arrows, decorative flourishes outside the 6-category annotation library are banned. The Storyline squiggle is the only "wavy" element — and it has its own two strict uses (see above).

### Animation
- **Rare and intentional.** No parallax, no scroll-jacking.
- Entrances: 420ms ease-out (`--dur-slow / --ease-out`), subtle 12–16px y-translate + fade. That's it.
- The squiggle may "draw itself" once, on first view — never loops.
- Hover transitions: 140ms, tight.
- **Slides have a fuller motion vocabulary** — staggered entrances, where a single
  back-out overshoot is sanctioned (small marks only, never text or panels), the
  duration bands, and the one documented exception to "prefer transform/opacity"
  (a size transition inside a fixed-size container reflows nothing). See `AGENTS.md Section 16`.

### Hover states
- **Buttons (solid navy):** background shifts to navy-600 (lighter), lime "underline" bar animates in beneath.
- **Buttons (lime):** background shifts to lime-400, navy text stays.
- **Links:** the text stays purple; the underline turns lavender and thickens from 1.5px to 2px. (Lavender *text* is under 3.1:1 on every light ground, so it fails the system's own 4.5:1 rule.)
- **Cards:** no lift, no shadow bump. Instead, the card's internal accent rule (lime or lavender) extends 8px to the right. Understated.
- **Tappable cards (interactive decks):** the card still never lifts. Quiet at rest — one ~30px glyph at ~40% opacity, never a labelled pill on every card — and on hover the *glyph* rises and grows ~30% while the accent rule above extends along the edge. One mark per card: a card that already owns a state glyph uses that one. See `AGENTS.md Section 15`.

### Press states
- Buttons darken one step and take a 2px inset shadow (`--shadow-press`).
- No scale-down. No bounce.

`Button` and `AppButton` ship these hover and press states (`colors_and_type.css` → `.tha-btn`).

### Focus states
- **Every control shows a 2px ring, 2px off its edge**, on keyboard focus: navy on light grounds, lime on navy, purple and teal. `colors_and_type.css` draws it for everything inside `body.tha` or `.tha-scope`; a dark section sets `--focus-ring: var(--tha-lime)` and everything inside follows.
- Never remove the ring without putting something as visible in its place.

### Borders
- **Rules are hairlines**, 1px, in `--border-2` (navy-200) — or 1.5px solid navy for intentional division.
- Section dividers are hairlines or solid navy rules. Never the Storyline squiggle.
- No double borders, no dashed borders.

### Shadows
- Shadows are **navy-tinted**, never grey. See `--shadow-1/2/3`.
- Cards usually get no shadow — they sit flat on paper, bordered if needed. Elevated cards only in modals or floating UI.
- No glows, no inner glows, no colored shadows.

### Radii
- **Default is square (0px) or near-square (2px).** This is a deliberate brand posture — clean, intentional, editorial.
- 6–10px only for form controls and interactive chips.
- `--radius-pill` for tag chips and single-word badges. Never on buttons.

### Cards
- Flat on paper background, with a hairline border (`--border-2`) or no border at all — relying on spacing to separate.
- No shadow unless elevated.
- Corner radius: 0–2px. Some deck samples differ, in corners and shadows: `LLM_ENTRYPOINT.md` Section 2 names them.
- Optional hand-drawn circle or arrow as annotation, NOT a badge.

### Transparency & blur
- Almost never. No frosted glass, no translucent nav bars.
- One exception: a semi-transparent navy overlay (60–75%; 75% whenever small or lime type sits on it) on hero photography, to guarantee type legibility.

### Imagery direction
- Candid, natural-light, **business-casual** — the lean, because we work in tech, not a ban. A suit is fine when the subject or sector calls for one. Diverse, collaborative, human.
- Bright, high-key, clean **neutral** white balance — open shadows, windows blown out to white. Colour comes from **saturated wardrobe and solid backdrops**, not from a grade. No dark or amber grade (corrected against the VI deck in v2.14.0).
- **Human-first.** If it has to be abstract, it's the squiggle, not a 3D chrome mesh.
- B&W is okay for portraits in case studies for gravitas; color everywhere else.
- No motion blur, no lens flares, no "shot on iPhone at golden hour" clichés.

### Layout rules
- Asymmetric grids over centered symmetrical ones. A 12-col grid with content biased to 7 or 8 cols, with intentional negative space in the remainder.
- Overlap is encouraged: an annotation can sit outside a card; the Storyline line variant can run behind content on navy or a dark secondary — edge-locked to the top, right and bottom of the frame (never floated).
- Max content width: 1240px. Long-form reading measure: 68ch.

---

## ICONOGRAPHY

Functional symbols come from **`assets/icons/`**: 1,595 Microsoft Fluent *Flat* SVGs (MIT), stored in the system so decks, PDFs and PowerPoint files work offline. The brand's most distinctive mark is still the **Storyline squiggle** — a boxed corner monogram on light backgrounds and a background layer (the line) on navy/dark fields. See the background-decides-the-version rule above.

### Approach
- **Use `assets/icons/` for every functional symbol** — wayfinding, list and agenda markers, labels, feature or service icons, dense UI. Look the icon up by meaning (`light-bulb.svg`, `bar-chart.svg`); see `assets/icons/README.md`.
- **Never recolour an icon.** Flat is a flat-*colour* style (about seven fills per icon) and the colours are part of the art. A mark that must take a brand colour comes from `assets/annotations/` or `assets/storyline-mark.svg` instead (both `currentColor`-driven).
- Use icons **purposefully** as wayfinding. Never as decoration, and never mixed with emoji in one set.
- **Lucide is retired** (v2.22.0). It was the stand-in before the system had its own set.

### Hand-drawn marks (separate from icons)
The brand's *real* iconographic language is the library of **76 hand-drawn annotations across 6 categories** (lines &amp; underlines, circles, arrows, ticks, crosses, accents) plus a 7th technique, **Highlights** (CSS marker-pen overlay). SVGs live in `assets/annotations/` and use `fill="currentColor"` — pick the color at use site so each mark contrasts with the text and background where it sits. Stay within the brand palette (lime, lavender, purple, cyan, teal, navy, paper).

### Emoji / unicode
- **Emojis are allowed**, used sparingly with copy. Rule: **3 per page/slide max.** Paired with text for visual storytelling ("Hello ecosystems 🪐", "📂 download here"). Cross-platform variance is expected and fine.
- **Unicode pictograms in text:** Symbols like →, ↑, ✓, ★, ·, — are *encouraged* when used as in-line text glyphs (a typographic arrow at the end of a link, a checkmark in a sentence, an em-dash). Distinct from emojis: they inherit text color and weight, they're not pictorial illustrations. Don't use them as standalone icons — use real SVGs from `assets/annotations/` for that.
- **Emojis vs unicode pictograms:** emojis are pictorial and platform-rendered (🪐 looks different on Apple vs Google vs Microsoft). Pictograms are text glyphs (→ always looks like an arrow at whatever color and weight your CSS sets). Use both, deliberately and differently.
- Arrows in copy: use the typographic `→` (rightwards arrow) sparingly as a link affordance.

### Logo usage
- **Horizontal color** — default sign-off on light backgrounds.
- **Stacked color** — social avatars, square formats, posters.
- **1-color black** — for light/mono print where lime is unavailable.
- **1-color pure white** — for **navy and the dark secondaries** (purple, teal, lavender). Cyan is a light surface: it takes the navy logo.
- **White + lime reverse** (`logo-horizontal-white-lime.svg` / stacked equivalent) — icon in lime, wordmark in white, **navy grounds only**. The accented alternative to the pure-white lockup when the layout wants lime to read in the mark itself, not just the surface — see `LAYOUTS.md` L31 (spectrum-bar cover). On any other dark/saturated background, use pure white instead.
- **1-color solid navy** — for lime and cyan backgrounds.
- **Square mark (lime bg with white squiggle)** — favicon, app icon, social avatar.
- **Never:**
  - Recolor beyond the supplied variants.
  - Stretch, skew, or rotate.
  - Place on busy photography without a navy overlay.
  - Reproduce smaller than 24 px tall (horizontal) or 32 px tall (stacked).
  - Crowd it: keep at least the cap height of the "H" clear on all four sides (38% of the horizontal logo's height).

---

## Caveats & Asks

- **Type is confirmed and self-hosted.** Brand fonts are **Poppins** (sans — self-hosted from `fonts/Poppins-*.ttf`, 18 weight×style files, `@font-face`-registered in `colors_and_type.css`) and **Libre Baskerville** (serif — self-hosted variable fonts from `fonts/LibreBaskerville-*.ttf`). Baskerville is used in **italic only** in practice; regular/bold are registered for completeness. JetBrains Mono, M PLUS 2 and the Noto Sans fonts are the only families loaded from Google Fonts (utility/multilingual faces). A Google-Fonts fallback for Poppins is documented in `fonts/README.md` if a project prefers CDN delivery.
- **No codebase or website** was attached, so the `ui_kits/website/` interpretation is derived from the brand guidelines — not a 1:1 recreation of a live property.
- **Iconography is `assets/icons/`** (1,595 Fluent Flat SVGs, MIT), settled in v2.22.0. Lucide is retired. If Hoffman adopts a custom icon set, it replaces this one.
- **Photography** — the UI kits use the house photos in `assets/photography/`. All 49 photos are AI-generated: the people are not Hoffman staff and the places are not our offices. Swap in real photography when you have it, and always for a real team, office, event or client.
- Color accessibility: **lime on white fails WCAG for text.** I've already gated `--fg-accent` to the darker lime-600 for this reason. Design flags lime-on-white warnings in future QA.

---

## Reserved for future definition

This system is a **Brand & Communications Design System** — it's complete for everything that ships off a Hoffman desk today (decks, social, web hero, marketing collateral). The list below is what would need to be added to make it a **full product / UI design system**, e.g. if Hoffman ever ships hoffman.com, a client portal, the IMPACT training surface, or a Techfluence Index dashboard.

The backlog itself lives in one place: **`DESIGN.md` → Reserved for future definition**. It is kept current there; this README only points at it. Don't infer or invent anything on that list — when in doubt, ask.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
