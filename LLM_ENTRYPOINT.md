# Hoffman Agency Design System - LLM Entrypoint

Use this file when Claude, ChatGPT, or another agent is handed the repo as
design guidance. Route the task first, then read only the files needed for that
route.

## If You Only Have The Link

Reading this on GitHub, with no copy of the files? Everything you need is public. Skip every `git` step in these documents.

| To | Use this address, plus the file's path |
|---|---|
| Read a document | `https://raw.githubusercontent.com/TheHoffmanAgency/hoffman-agency-design-system/main/` |
| Load a style, script, font, logo or photo in a page | `https://thehoffmanagency.github.io/hoffman-agency-design-system/` (never the `raw` address: browsers refuse its CSS and JavaScript) |

**Decks, websites, tiles and one-pagers: deliver one `.html` file**

- The start files in the table below work on their own. With no repository beside them, they load everything from the live site. Copy the whole file, keep the scripts in its `<head>` and its `../../` paths, and rewrite every word and number.
- The 49 house photos are listed in `assets/photography/README.md`. They are AI-generated: use them for mood, never captioned or implied as our team, our office, an event or a client. Use real photos for those, and tell the person when you used a house photo.
- Put the person's own pictures inside the file as `data:` addresses. A picture saved beside the file won't load.
- To put a picture in a sample slot, add `is-filled` to the class of its `.tha-placeholder` and place the picture straight inside: `<img src="…" alt="…" style="border-radius:inherit; object-position:center 20%">`. Or set it as the slot's `background-image` (always centred, so use the `<img>` for people). Without `is-filled`, the frame and its instructions stay. The `20%` keeps a face in view, so adjust it to the picture.
- `hello@hoffman.com` and `hoffman.com` are the agency's contact details, so keep them unless the person gives others. Replace `name@hoffman.com` with a real person's address.
- For a PDF, open the file in Chrome and print to PDF with background graphics on: one page per slide, tile or sheet. LinkedIn takes the tile PDF as a document post.
- A web deck or page keeps loading from the live site. Opened offline it is empty or has no design, and it can change later. For anything sent to a client or kept on file, deliver the PDF as well.
- On a page you write yourself, use full live addresses and `<body class="tha tha-scope">`. Without those classes, headings, links and `<em>` lose the brand type. For the kit's components, start from `ui_kits/website/index.html` instead: their logos load only there. `.tha-btn` only adds hover and press colours, so copy the rest of the button's style from `ui_kits/website/Button.jsx`.
- A chat's preview pane may block outside files, so the page can look plain or blank there. Tell the person to download the file and open it in a browser, online.

**Another language**

- Put the language on the page: `<html lang="ja">` for Japanese, `ko` Korean, `zh-Hant` Traditional Chinese, `zh-Hans` Simplified Chinese, `th` Thai, `vi` Vietnamese. The fonts, headline line height, letter spacing and Korean line breaks then follow by themselves. Other languages in Latin letters need their own code too, and keep the English type.
- In Japanese, Korean, Chinese and Thai the emphasised word (`<em>`) stands upright in the headline's own weight. There only its colour marks it, so always give it one, and never force an italic. In a paragraph or list it turns bold by itself.
- These headlines come out taller or wider. Check that a lime word doesn't run into the bright lime Storyline on the cover. If it does, shorten the line, break it earlier or make the title smaller.
- In Japanese and Chinese, count two characters as one word: a limit of 8 words is about 16 characters.
- German words are long, so a title often needs a smaller size.
- The one-pager's three sheets are full, so its PDF must have exactly 3 pages. If it has more, shorten the text. Vietnamese usually needs this.
- Ask someone who reads the language to check the page before it goes out.
- In PowerPoint, set `LANG` at the top of the script instead: `POWERPOINT.md` Section 1, "Another language".

**A deck from `templates/deck/Deck.dc.html`, or tiles from `templates/social-tile/SocialTile.dc.html`**

Put `no-rail` on `<deck-stage>` in both, or the audience sees a column of thumbnails. The rest is for decks:

- The file is about 250 KB. If your reader cuts it short, don't guess the rest: start from the short deck below, and take each slide's structure from `LAYOUTS.md`.
- Delete the slides you don't use and the `<div id="deck-mode-badge">`. On the cover, delete the `data-balloon-hint` line and the `data-balloon="1"` on the emphasised word, which stops Space from advancing.
- Replace `{{ flipDate }}` on the cover with your date. Left in, it always shows the current month.
- It opens in Document mode. For a Presenter deck, change the default of `mode` in `data-props` from `document` to `presenter`.
- A browser doesn't show speaker notes, so give them to the person in your reply too.

**A website from `ui_kits/website/index.html`**

- To change a section, paste its `.jsx` source into the page's script, without the `import` lines and the word `export`. Then take its name off the `__pick` list. Leave `Button`, `Eyebrow` and `Em` on the list.
- The sections carry demo copy and dead links. Give each one an `id`, and point every link at a real place: `#id`, or another page you saved beside it (`contact.html`).
- A `Button` needs an `onClick`. For a section: `() => document.getElementById('id').scrollIntoView()`. For another page: `() => { location.href = new URL('contact.html', location.href).href; }`. A plain `'contact.html'` there would open the live site.

**PowerPoint**

- Start from [`Hoffman.pptx`](https://thehoffmanagency.github.io/hoffman-agency-design-system/templates/powerpoint/Hoffman.pptx) with the script in `POWERPOINT.md` Section 1. If your tools can't download it, ask the person to download it from that link and attach it.

**A short deck to start from**

For a coloured slide, add `navy`, `purple`, `teal`, `lime`, `cyan` or `lavender` after `slide` in the class. Type and emphasis follow. The logo for each colour is in Section 2.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Deck title</title>
<link rel="stylesheet" href="https://thehoffmanagency.github.io/hoffman-agency-design-system/colors_and_type.css">
<script src="https://thehoffmanagency.github.io/hoffman-agency-design-system/assets/emoji/fluent-emoji.js" data-base="https://thehoffmanagency.github.io/hoffman-agency-design-system/assets/emoji"></script>
<script src="https://thehoffmanagency.github.io/hoffman-agency-design-system/_ds_bundle.js" defer></script>
<style>
  body.tha { background: #0E1C2B; }
  deck-stage:not(:defined) { visibility: hidden; }
  .slide { position: relative; width: 100%; height: 100%; padding: 72px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; background: var(--tha-paper); color: var(--tha-navy); font: 400 34px/1.4 var(--font-sans); }
  .slide h1 { font: 800 176px/0.98 var(--font-sans); letter-spacing: -.03em; margin: 0; }
  .slide h2 { font: 700 72px/1.08 var(--font-sans); letter-spacing: -.02em; margin: 0 0 48px; }
  .slide em { color: var(--tha-purple); }
  .navy { background: var(--tha-navy); }  .purple { background: var(--tha-purple); }  .teal { background: var(--tha-teal); }
  .lime { background: var(--tha-lime); }  .cyan { background: var(--tha-cyan); }  .lavender { background: var(--tha-lavender); }
  .navy, .purple, .teal { color: var(--tha-white); }
  .navy em { color: var(--tha-lime); }  .purple em, .teal em { color: var(--tha-cyan); }  .lavender :is(div, p, li) em { color: inherit; }
  .slide .tha-placeholder__label { font-size: 22px; }
  .slide .tha-placeholder__hint { font-size: 17px; }
  .line { position: absolute; inset: 0; width: 100%; height: 100%; }
  .logo { position: absolute; left: 72px; bottom: 40px; height: 28px; }
  .page { position: absolute; right: 72px; bottom: 40px; font: 500 20px/1 var(--font-mono); }
</style>
</head>
<body class="tha">
<deck-stage no-rail width="1920" height="1080">
  <section class="slide navy" data-screen-label="01 Cover">
    <img class="line" src="https://thehoffmanagency.github.io/hoffman-agency-design-system/assets/storyline-line-lime.svg" alt="">
    <h1 style="position:relative">Complexity out.<br><em>Clarity</em> in.</h1>
    <img class="logo" src="https://thehoffmanagency.github.io/hoffman-agency-design-system/assets/logo-horizontal-white-lime.svg" alt="The Hoffman Agency">
    <span class="page">01</span>
  </section>
  <section class="slide" data-screen-label="02 The point">
    <h2>The heading makes the <em>point</em></h2>
    <div>The body proves it.</div>
    <span class="page">02</span>
  </section>
</deck-stage>
</body>
</html>
```

## 0. Run Intake First

**If you work from a clone, first confirm it is current** — `git fetch && git status -sb`; if it says `behind`, fast-forward before authoring anything. A stale clone silently teaches you old rules (this has happened twice; see `AGENTS.md` Step 0). Then, before routing or building anything, run **`INTAKE.md`** — a handful of questions (medium · Presenter/Document mode · audience, tone & language · colour direction · **imagery: generate / supply / house photo / placeholder**), then restate the brief in one line. Infer what you safely can; ask only what you can't. Guessing the brief and rebuilding is the top cause of off-brand output. Voice and wording stay the user's call — don't impose a house writing style. Settle the imagery question here with **`IMAGERY.md`**.

## 1. Pick The Medium

| User asks for | Read | Start from | Key rule |
|---|---|---|---|
| Presentation, pitch, deck, slide (HTML) | `AGENTS.md` + `SOUNDCHECK.md`, then `LAYOUTS.md` | `templates/deck/Deck.dc.html` | Slides override web spacing/type. Fill the 1920x1080 frame. Presenter deck → offer the animated brand mark on the closing, with a pre-set studio link (`AGENTS.md` §17). |
| **Native PowerPoint / `.pptx` / `.potx` / Keynote-for-Office** | **`POWERPOINT.md`** first, then `AGENTS.md` + `SOUNDCHECK.md` + `LAYOUTS.md` | `templates/powerpoint/Hoffman.pptx` with python-pptx (`Hoffman.potx` inside PowerPoint) | **If output is `.pptx`, read `POWERPOINT.md`.** Set the theme fonts to Poppins (Noto Sans in Vietnamese), place logos via `assets/asset-manifest.json`, treat layout codes as contracts, validate the finished file. |
| Marketing website, landing page, brand page | `README.md`, the sections Content Fundamentals and Visual Foundations. Look up values in `DESIGN.md` | `ui_kits/website/index.html` | Web can breathe. Use website components and real imagery/placeholders. |
| Product app, dashboard, admin, portal, workflow tool | `DESIGN.md`, `ui_kits/app/COMPONENTS.md` | `ui_kits/app/index.html` | Dense, calm, scannable UI. Use app primitives, not marketing heroes. |
| Social tile or carousel | **`AGENTS.md` Section 20** first, then `PROMPTS.md` → Social tile if an image model is involved | `templates/social-tile/SocialTile.dc.html`, briefed as a per-tile ledger (`INTAKE.md`) | Subtract, don't fill: per tile one idea, ≤4 elements, ≤15 words, ≤1 mark, ≥40% quiet. Set the type yourself; a repo link is not a brief for a chat image model. Count with `tools/tile_count.js`. |
| One-pager or print leave-behind | `README.md` + `SOUNDCHECK.md`, then `CHECKLIST.md` | `templates/one-pager/OnePager.dc.html` | Print has its own size constraints; keep hierarchy clear. Headings state the point, not the topic. |
| Any image (generate / supply / house photo / placeholder) | `IMAGERY.md`, then `PROMPTS.md` | The workflow in `IMAGERY.md`, then the matching prompt block | Decide *whether/how* in `IMAGERY.md` (capability check → ask → house style or house photo → else placeholder); keep the Hoffman photo grade + placeholder resolution rules. |
| Animated brand "hello", animated wordmark / brand-mark GIF or video (deck, PowerPoint, social, email signature) — **and offered on every Presenter deck** | `AGENTS.md` §17 for decks (the link parameters); nothing else for one-offs | `preview/brand-mark-studio.html` (open it in a browser) | Point the user at the **Brand Mark Studio**: they type the word, tune typeface/colour/background, and export APNG / GIF (transparent, PPT-safe) / MP4 — all client-side. Don't rebuild the animation by hand. |

## 2. Universal Brand Rules

| Colour | Hex | CSS name | Type that passes on it, at any size | Logo |
|---|---|---|---|---|
| Navy | `#182D43` | `--tha-navy` | white, lime, cyan, lavender | `white` or `white-lime` |
| Lime | `#D2EB00` | `--tha-lime` | navy, purple, teal | `navy` |
| Lavender | `#CB65FF` | `--tha-lavender` or `--tha-violet` | navy | `white` |
| Purple | `#6103B9` | `--tha-purple` | white, cyan, lime | `white` |
| Cyan | `#86FFF1` | `--tha-cyan` or `--tha-aqua` | navy, purple, teal | `navy` |
| Teal | `#145F7B` | `--tha-teal` | white, cyan, lime | `white` |
| Paper | `#FAFAF7` | `--tha-paper` | navy, purple, teal, `#687600` | `navy-lime` |

White and sand (`#F1EFE7`) follow the paper row, but `#687600` is too faint on sand. The logo file is `assets/logo-horizontal-<name>.svg` or `assets/logo-stacked-<name>.svg`.

- Navy and lime are the main pair. The other four can each fill a whole slide or section, one main colour at a time.
- Never lime, cyan or lavender type on paper or white. For a lime tone there, use `--fg-accent` (`#687600`). Never white type on lime or cyan. On lavender, white and purple work only in a headline, so use no coloured emphasis in body text there.
- A slide's one big headline, word or number needs a pair of 7:1 or more: no teal, lavender or `#687600` type, and nothing but white or paper on teal. Lavender has no such pair, so use navy there. The emphasised word may be fainter where the colour has nothing better: cyan on teal, purple on lavender.
- Square corners, flat colour, no shadows, glows or frosted glass. A card has a 1px `#C8D2DD` line or none, and 2px corners at most. Form fields have 6px, tags are pills, and only an app's menus and dialogs cast a shadow. Type on a photo needs a flat navy layer over the photo, 60 to 75%.
- Some deck samples differ. Leave them as they are, but add this nowhere else: round corners on L12 to L16, L18, L33, L36 and L39 to L41, shadows on L12, L15 and L33, gradients on L12, L20 and the animated brand mark.
- Poppins for everything, with JetBrains Mono for page numbers and small labels. One emphasis per headline, a word or a short phrase, in Libre Baskerville italic and in a colour from the table. Never upright Baskerville. Japanese, Korean, Chinese and Thai differ: see "Another language" above.
- Storyline: on light surfaces, the boxed mark `assets/storyline-navy-lime.svg` in a corner (only the hero of the website sample shows it large). On navy and other dark surfaces, the line `assets/storyline-line-lime.svg` at full height behind the content, at full strength on one slide per deck. Never a divider, never floating.
- One or two hand-drawn marks a page (a social tile: one), from `assets/annotations/`, in a different colour from the word they mark. As an `<img>` a mark is always black. To colour it, paste its SVG into the page and set `color`, or use the file as a CSS mask over a background colour.
- Pictures: the person's own first. Without one, generate it if they asked for that, or use a house photo, for mood only. Otherwise use a labelled `.tha-placeholder` with the exact size to generate. Never a bare grey box or a stock link. `IMAGERY.md` has the steps.
- Copy is smart, human, energetic, distilled, bold, creative and authentic: sentence case, short sentences, active voice. No jargon ("leverage", "end-to-end", "best-in-class", "revolutionary"). Buttons say what they do, never "Learn more".
- Every number, quote, name and logo is real and sourced, or shows as `[REAL DATA · what goes here · who supplies it]`.

## 3. Medium-Specific Rules

**Slides**

- Read `SOUNDCHECK.md` for the argument and titles — the default for decks
  **and documents**, not slides alone. Establish
  the audience and desired outcome, build the structure, then polish the
  lines. Use its seven principles as far as possible; title-length targets
  are layout budgets, not a reason to lose the point.
- Decide Presenter or Document mode before writing slides.
- Use slide type floors from `AGENTS.md`: body 30-36px, content titles 64-80px, statements 120px+.
- Use imagery by default.
- Use one Microsoft Fluent emoji as a storytelling device when it is the slide's graphic beat — **3D style first** (animated 3D at the emotional peak), 2D Color as fallback; **Flat** for utility icons. Offline deliverables (`.pptx`, Keynote, PDF): **download from `github.com/microsoft/fluentui-emoji` and embed the file**, never hotlink; never raw Unicode emoji as icons.
- Never use web max widths or 16px body type.
- Give every slide `data-screen-label="NN Label"` in the markup (`01 Cover`, `07 Action titles`). All slides share the same coordinates on a 1920×1080 canvas, so nothing else can tell a review comment, a diff or a DOM read which slide it belongs to (`AGENTS.md Section 14`).
- Tappable cards are quiet at rest and move on hover — one glyph per card, no labelled pills, the card itself never lifts (`AGENTS.md Section 15`).
- Motion: staggered entrances, overshoot only on small marks, honour `prefers-reduced-motion` (`AGENTS.md Section 16`).
- Need a functional symbol? Use `assets/icons/` (1,595 Fluent Flat icons), not an emoji.

**Native PowerPoint (`.pptx` / `.potx`)** — read `POWERPOINT.md` before authoring.

- Start from `templates/powerpoint/Hoffman.pptx` and fill its layouts (script in `POWERPOINT.md` Section 1). The theme, logos and layouts are already right. Draw a layout by hand only when the file lacks it, from `assets/asset-manifest.json` + `templates/powerpoint/layout-manifest.json`. Exporting the HTML deck needs Claude Design.
- Confirm Poppins + Libre Baskerville Italic are available to the creation tool; set the PowerPoint **theme** fonts to Poppins, or Noto Sans in a Vietnamese deck (files present ≠ used).
- Place logos via the asset manifest: lock the ratio, derive one dimension from the other, pick the variant the surface requires (lime → navy logo), keep content out of protected zones.
- Layout codes are contracts; every arrow must connect two named elements; validate and render the finished `.pptx`.

**Social tiles and carousels** — read `AGENTS.md` Section 20.

- Social is its own medium: none of the slide rules above (fill the frame, imagery and emoji by default, the whole palette) carry over to a tile.
- Per tile: one idea, ≤4 elements, ≤15 words, ≤3 type sizes + 1 hero, ≤1 mark, one surface + one accent, ≥40% quiet. More content means more tiles.
- Chrome is the series marker on every tile and the logo on the cover and closing. Nothing else repeats.
- Build from the template and set every word yourself; an image model makes imagery only. If you must one-shot a tile, use `PROMPTS.md` path B and read every generated word back.

**Marketing Web**

- Use `ui_kits/website/` components.
- Colour shares are fixed: navy 30%, lime 30%, and lavender, purple, cyan and teal about 10% each (`DESIGN.md` → Colors). A section can be one full block of colour, as in the sample, as long as the page keeps these shares. Only decks and documents change colour with every section.
- Generous whitespace is acceptable.
- Use asymmetric grids, bold editorial headlines, and restrained cards.
- Avoid product-dashboard density.

**Product/App UI**

- Use `ui_kits/app/` primitives.
- Prefer native controls, compact panels, dense tables, restrained status color, and predictable navigation.
- Do not start app UI with a marketing hero.
- Do not nest cards inside cards.

## 4. Before Shipping

- Check `ANTI_PATTERNS.md` for common LLM design failures.
- Run the `CHECKLIST.md` **gate** against the finished artifact and paste its **delivery report** with the deliverable. HARD sections (content integrity · confidentiality · contrast · built in system · functional · finished `.pptx`) block ship on any FAIL; a PASS needs evidence (`AGENTS.md` §18).
- Every number, quote, name, logo and result is real and sourced, or a visible `[REAL DATA · …]` slot. Never invent content to make a layout feel finished (`DESIGN.md` → Content integrity).
- Social tiles: paste the `tools/tile_count.js` numbers as the report's COUNT line, and read every word an image model set against the ledger.
- Never export `references/`; it is confidential source material.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
