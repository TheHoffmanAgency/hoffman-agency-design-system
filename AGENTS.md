# 👋 START HERE — orientation for any AI handed this package

You are looking at **The Hoffman Agency design system**: brand tokens, fonts, logo/illustration assets, a component bundle, reusable templates, and the written rules that govern all of it. Your job is to produce **on-brand** output (decks, web pages, social tiles, documents) — not to invent a new look. Read the files below **in this order** before building anything.

> ## ⏱️ Step 0 — before you build (do this first, every time)
> 1. **Run [`INTAKE.md`](./INTAKE.md).** Confirm the brief in a handful of questions (medium · Presenter/Document mode · audience, tone & language · colour direction · imagery choice), then restate it in one line. Guessing the brief and rebuilding is the #1 cause of off-brand output. *(Voice and wording are the user's own call — never impose a house writing style.)*
> 2. **Settle imagery up front** with **[`IMAGERY.md`](./IMAGERY.md)** — can you generate images in this session? generate / user-supplies / labelled placeholders? It is the most-skipped decision; make it before you lay anything out, not after.
> 3. **If you work from a clone, confirm it is current before you build.** (Only have the GitHub link? Skip this, and read "If You Only Have The Link" in [`LLM_ENTRYPOINT.md`](./LLM_ENTRYPOINT.md).) A local clone is a *snapshot*, and a stale one silently teaches you last quarter's rules. Run `git fetch && git status -sb`: if it says `behind`, fast-forward before you author anything. This has bitten twice — most recently a clone three minor versions stale (v2.3.4 against v2.6.0) whose owner built an entire deck on the pre-v2.6.0 emoji rule and got every emoji wrong with no warning. The version is in `package.json` and at the top of `README.md`; the `CHANGELOG.md` top entry tells you what you would have missed.
> 4. **Build inside the system, never around it.** Load `colors_and_type.css` + `_ds_bundle.js` (HTML only; a `.pptx` starts from `templates/powerpoint/Hoffman.pptx` instead), start from the medium's template in `templates/`, and pick **named layouts** from `LAYOUTS.md`. **Never hand-author bespoke slide chrome.** Hand-rolled CSS that ignores the bundle is the root cause of every "it doesn't look like the system" failure. If the adherence linter (`_adherence.oxlintrc.json`, run by Claude Design) reports the bundle isn't loaded, stop and fix that before continuing. Outside Claude Design, check by hand that both files load.

**Read first — orientation & rules (always):**
1. **This file (`AGENTS.md`)** — the slide/office-doc authority. **Section 0 is the most important thing in the system:** this brand serves *three media with different physics* (web, slides and social), and Section 0 tells you which rule set wins. Read Section 0 before anything else.
2. **`README.md`** — the human read of the brand (voice, content fundamentals, the full annotated file map). Start at its "File structure" block to see where everything lives.
3. **`DESIGN.md`** — the machine-readable single source of truth: every color, type, spacing, radius, shadow token + voice/imagery rules. When a value must be exact, trust `DESIGN.md` over prose.
4. **`POWER-DESIGN-PRINCIPLES.md`** — the portable craft layer (one-idea, chunks, grid, contrast, data-ink, **mode purity**…). It is a **reference layer: try to honor it, don't rigidly stick.** Where a rule collides with a house SOP, the precedence block at the top of that file (and Section 0 below) decides — universal craft wins; the whitespace / palette / margin calls follow the Hoffman house style.

**Then read by task — what you're being asked to make:**
- **A deck / presentation / any fixed 1920×1080 slide** → `LAYOUTS.md` (the 56-layout library, L01–L59 — pick a named layout, don't free-style; L58 is the default content slide) + `AGENTS.md` Sections 0–22 (slide type scale, "fill the frame," imagery, declutter, Soundcheck titles (Section 10), structure, color, Fluent emoji, **Presenter-vs-Document mode**, slide identity, motion, the brand-mark offer and the delivery gate) + `SOUNDCHECK.md` for the titles. Build from `templates/deck/Deck.dc.html`. **Decide the deck's mode first (Section 12).**
- **A native PowerPoint / `.pptx` / `.potx` file** → **`POWERPOINT.md` first** (+ `AGENTS.md Section 13`), then `LAYOUTS.md`. Start from `templates/powerpoint/Hoffman.pptx` and fill its layouts; for a layout it lacks, place logos via `assets/asset-manifest.json` and slots via `templates/powerpoint/layout-manifest.json`; keep the theme fonts Poppins; validate the finished file.
- **A web page / marketing site** → `README.md` web sections + `ui_kits/website/` (real components) + `DESIGN.md` web type scale. Web posture: generous whitespace, sparse imagery, 1240px measure.
- **A product app / dashboard / workflow UI** → `README.md` app sections + `ui_kits/app/` (product primitives) + `DESIGN.md` component guidance. App posture: dense but calm, scannable, native controls, compact panels, no marketing hero composition.
- **A social tile or carousel (LinkedIn, Instagram)** → **Section 20 first** (the per-tile budget: one idea, ≤4 elements, ≤15 words, ≤1 mark, ≥40% quiet), then `templates/social-tile/`, and `PROMPTS.md` → Social tile only if an image model is involved. Brief it as a per-tile ledger (`INTAKE.md`) and count it with `tools/tile_count.js`.
- **A one-pager** → `templates/one-pager/`. A one-pager is a **document**: write its headings with `SOUNDCHECK.md` (Section 10).
- **Any Presenter-mode deck, whether or not anyone asked** → **offer** the animated brand mark, suggesting the closing (or a *"Hello."* cover), with a pre-set studio link so the user can make it themselves, and invite them to say where else they want it. Never build the animation: **§17**.
- **The animated brand "hello" / an animated wordmark or brand-mark GIF** (for a deck, PowerPoint, social, or an email signature) → **`preview/brand-mark-studio.html`** — the **Brand Mark Studio**, a self-serve in-browser exporter: type any word, pick Poppins or Libre Baskerville (italic/bold), gradient or per-letter colour cycling and a background, then export APNG (transparent, best), GIF (transparent, PowerPoint-safe) or MP4/WebM — all encoded client-side. **Point the user at the tool; don't hand-build the animation.**
- **Any imagery decision (generate / supply / placeholder), or generating with an AI model** → **`IMAGERY.md`** first (the workflow: capability check → ask the user → learn-a-style or the Hoffman house illustration style → else a labelled placeholder), then **`PROMPTS.md`** for the copy-paste prompt templates that bake in the Hoffman grade/mood.
- **Before shipping anything** → run the `CHECKLIST.md` gate on the finished artifact and paste its delivery report (Section 18).

**The two runtime files you actually load in code:**
- **`colors_and_type.css`** — all color + type tokens as CSS variables, plus `@font-face` for the self-hosted fonts in `fonts/`. Link this on every page.
- **`_ds_bundle.js`** — the compiled components, exposed on the global `window.HoffmanAgencyDesignSystem_d10f7f`. Load it, then read components off that namespace.

**Assets live in `assets/`:** logos (10 colorways), the Storyline monogram, 76 hand-drawn annotations, and Fluent-emoji (`assets/emoji/`). Use these — don't redraw them.

**Do NOT hand-edit** `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` or `templates/*/support.js` during normal work — they are compiler-generated, and since the November 2026 handover there is no compiler: they are frozen artifacts (`CONTRIBUTING.md` → Generated Files). Edit the sources (`*.jsx`, `colors_and_type.css`) for anything new. After changing a component, or the emoji, deck-stage or image-slot script, run `node tools/sync_bundle.js`: it rebuilds that code in `_ds_bundle.js`. `slides/deck-stage.js` also has a copy in `templates/deck/` and `templates/social-tile/`: change all three. Reach into a generated file by hand only for a mechanical repair you log in the changelog. If the compiler is unavailable and a portable export must be repaired, a mechanical metadata/export sync is allowed; document it, and the compiler re-validates it at the next master sync.

**🔒 `references/` is CONFIDENTIAL — never export it.** The `references/` (a.k.a. "reference") folder is the owner's private source material. It must **never** be included in any download, zip, bundle, standalone/inline build, published URL, PPTX/PDF/handoff package, or deliverable, and must never be copied into output. Read it for context only; exclude it from everything that leaves the project.

**Golden rule:** when in doubt, match the existing system — pull real hex values, font stacks, and components from the files above rather than approximating. Less is more; one point per surface; let the brand's own assets carry the emotion.

> ## 📝 Changing the system itself? Log it, every time.
> Building *with* the system needs none of this. But the moment you edit the system *itself* (a rule, a token, a template, a tool, an asset), the change isn't finished until all three of these move together:
> 1. **`package.json`** — bump the version (SemVer: **patch** = wording, fixes, stale paths; **minor** = a new rule, tool, layout or asset that doesn't break existing work; **major** = something existing on-brand work would now fail).
> 2. **`CHANGELOG.md`** — prepend a dated entry, newest first. The format is at the top of that file.
> 3. **`README.md`** — update the **Version** line at the top: the new number and one line on what's new.
>
> A rule that changes in one file and not the others is how agents end up arguing with the canon. So when one rule appears in several files (`AGENTS.md`, `SKILL.md`, `LLM_ENTRYPOINT.md`, `CHECKLIST.md`, `README.md`), change every copy and list them all in the entry. The system lives in two places, the Claude Design master and this repo, and a change is done when both carry it. Full versioning rules: `CONTRIBUTING.md` → Versioning.

---

# Hoffman deck SOPs — slide design standards (remember these)

These are the user's tuning rules for building Hoffman **slides** (distinct from web/components). Apply to every deck layout in `templates/deck/` and when copying any new layout the user uploads. The layouts come from Hoffman house-style decks. The public reference is `slides/Hoffman Brand Guidelines.html`: match its *proportions*, not exact pixels.

## 0. MEDIUM PRECEDENCE — read this first
This design system serves **three media with different physics**, and their rules are NOT interchangeable:

- **Web / screen** — webpages, the UI kit, the brand site. Governed by **`DESIGN.md`** + `colors_and_type.css` (web type scale, `16px` body, 68ch measure, 1240px max-width, "generous negative space," "sparse imagery").
- **Slides / office documents** — PowerPoint/Keynote decks (1920×1080), and other fixed-canvas page documents. Governed by **this file (`AGENTS.md`)** + **`LAYOUTS.md`**.
- **Social** — LinkedIn and Instagram tiles and carousels (square, story). Governed by **Section 20** for density and by `DESIGN.md` for colour, fonts, emphasis, the Storyline, annotations and voice. It takes neither the web posture nor the slide one.

**When building a deck or any fixed-canvas slide/office artifact, the slide rules below OVERRIDE the web rules.** Specifically, for slides you IGNORE these web rules:
- ❌ The web **type scale** (16px body etc.) → use the SLIDE type scale in Section 1.
- ❌ "**Generous negative space** / whitespace is the brand flexing / most slides airy" → use "**fill the frame**" in Section 2. Restraint on a slide means *few ELEMENTS scaled large*, never small elements floating in empty space.
- ❌ "**Sparse imagery**" → imagery is the **DEFAULT** on slides (Section 3).
- ❌ Web **max-width / reading-measure** caps (1240px, 68ch) → slides are edge-to-edge 1920×1080; use the full frame.

DESIGN.md still governs **color, fonts, the italic-emphasis move, the Storyline motif, annotations, and voice** — those are brand-wide and apply to all three media. It's only the *web layout/scale/density/imagery* posture that slides override.

**Social inverts the slide rules.** Never carry *fill the frame*, *imagery by default*, *an emoji on every beat* or *the whole palette* onto a tile. A slide is watched for a minute with a presenter; a tile is glanced at for two seconds on a phone, between other people's tiles. On a tile, restraint means few elements **and** visible quiet. The budget is in Section 20.

**Delivery format is not a medium.** A deck delivered as **HTML** (the deck-stage engine) and a deck delivered as **`.pptx`** are *both slides* — both use the slide rules in this file. **An HTML deck is not a web page:** HTML is only the rendering technology. Never apply the web type scale, web whitespace, or `ui_kits/` UI rules to an HTML deck — that is exactly how a 1920×1080 deck ends up with 16px body text. If you're rendering slides, you're governed by `AGENTS.md`, whatever the file extension. (Ask HTML-vs-`.pptx` at intake — `INTAKE.md` Q1 — for the delivery trade-off; the choice does not change the rule set.)

## 1. Slides use a SLIDE type scale, not a web type scale
Canvas is 1920×1080 → **1pt = 2px** (a 13.33″-widescreen point doubles into px). Translate PowerPoint point sizes accordingly. **Every size in this system is quoted in BOTH units — px first, pt in parens — so pixel-based tools (browsers, image generators) and point-based tools (PowerPoint, Keynote, print) can each read the spec directly; when you write a new size anywhere, give both.** **These are FLOORS — bias to the top of every range; the display tiers are "size-to-fit," not caps: cover and closing words should grow until they fill the frame on 1–2 lines.**
- **≤ 3 distinct type sizes per slide.** (A stat's or a hero word's giant number can be a deliberate 4th.)
- **Eyebrow / mono label / caption / chip: 20–24px (10–12pt).** The floor — never smaller. Keep these small even as everything else grows.
- **Body copy: 30–36px (15–18pt), default 32px.** Never the old 28px (14pt) "safe" body, and never a 14–18px web size. Dense reference artefacts (plan-on-a-page L10, scope table L24) may drop body toward 24–28px *only* when the table itself is the point.
- **Subhead / lead-in: 40–52px (20–26pt), default 44px.**
- **Content / slide title · case-study headline: 64–80px (32–40pt).** Bias to 72–80.
- **Statement & section-divider title: 120–132px (60–66pt).** The "about us / big claim / section name" tier — display, NOT the 64–80 content-title tier.
- **Cover / hero title: 176px+ (88pt+), as large as fits on 1–2 lines** — covers only. Stretched-letter treatments welcome.
- **Closing giant word: ~240px (~120pt)** — the deck's loudest single word.
- Pick ~3 tiers per slide (e.g. eyebrow 22 + body 32 + title 76). Don't ladder through five sizes.

## 2. Fill the frame — tight margins, allow bleed
AI slides look uniform but hollow. Big type + imagery fills the canvas. Content should occupy the full frame top-to-bottom, not float in a sea of white. Generous padding is fine; vast empty regions are not. If a slide feels empty, the type is too small or it's missing its image.
- **Default safe margin ~0.5″ (72px), not 0.9″.** Pack the frame — a uniform fat margin with small centred content is the #1 tell of an AI deck. Page chrome (page number, logo) lives inside that 72px margin.
- **Full-bleed is the DEFAULT for image-led layouts, not an exception.** On covers, section dividers, statements, big-idea splits, persona photo panels, full-bleed, split 50/50, story-idea images and photo + numbered lists, let the **image/graphic touch one or more edges** (`padding:0` or a negative margin). The **type half still keeps the 72px safe margin** — only the imagery bleeds. Stop insetting every photo by 0.8–0.9″.
- **Fill the lower third.** The bottom band is where AI decks leave dead space — scale the type up or let the image bleed down so the whole canvas is working.
- **Dead space is a bug, not breathing room.** A bare margin with nothing in it is the tell. If a region is empty it wants something: scale the type, bleed the image, or drop in an icon / Fluent emoji / annotation. Never leave a blank half-slide.

## 2.5 Titles & headings — fill the width, break clean, never truncate
The most common Hoffman-deck failure after tiny type is a **mishandled title**: it truncates, it wraps mid-phrase, or it runs half the width and leaves a dead strip of white on the right. Fix the typesetting, not just the words.
- **Never truncate or clip a title.** No ellipsis, no cut-off word, no title hidden behind an `overflow:hidden`. If it doesn't fit, the type is too big or the copy is too long — shrink within the Section 1 floor or tighten the line, don't crop it.
- **Break lines at sense boundaries.** If a title wraps, break it at the end of a clause or phrase so each line reads as a unit (`Tech.` / `We're it.`), never mid-phrase (`Tech. We're` / `it.`). Insert a manual `<br>` where the meaning breaks rather than letting the box wrap at a random word.
- **A `max-width` cap is a reading *measure*, not a line-break control.** If a title wraps while the right of the slide sits empty, the cap is wrong — raise it, don't rewrite the copy. A genuine two-line title gets its own `<br>` at the sense boundary (below), never `text-wrap: balance`. Caps in `ch` are especially treacherous on display type: `ch` is the width of a zero, so 20ch buys roughly 27 real characters — a title of 28 wraps, 59px short, for no visible reason.
- **Fill the width or size up.** A title that fills only the left ~45% of the frame and leaves the right half empty reads as unfinished. Either **grow the type until the line spans a comfortable measure** (bias to the top of the Section 1 range — that is what the floors are for), **let it run onto two full lines**, or **place a graphic / image / Fluent emoji in the space to its right** so the row is composed, not half-empty. A short title beside a big empty right margin is the single most common "AI whitespace" complaint — treat the empty side as a slot, not a margin.
- **One title measure per deck.** Keep titles landing on a consistent horizontal band (same left edge, similar width) so the deck feels set, not ragged.

**The break is authored, never inherited.** This is the rule one client deck (September 2026) broke on every slide while every file above said the right thing, so it is now a hard rule with a test, not a style note:

- **Every display heading that needs more than one line carries its own `<br>` at the sense boundary.** The browser is never allowed to choose the word. A heading whose rendered line count exceeds its `<br>` count + 1 has wrapped on its own, and that is a build failure, not a layout choice. Test: `tools/title_check.js` (every heading, every slide). It needs nothing installed: open the deck in any browser, paste the file into the console and run `titleCheck()`, or load it with `data-auto` under headless Chrome (usage at the top of the file). `tools/title_check.py` runs the same file through Playwright for a build that must fail automatically; it is the only path with an install (`tools/requirements.txt`).
- **Never cap display type in `ch`.** `20ch` of Poppins ExtraBold is 27 characters, under the ≤8-word layout budget (Section 5), so the cap guarantees a wrap at whatever word falls at character 27. Caps are px, and they match the slot the title sits in: 1776px on the full width, the column width in a split.
- **Size the line to the measure before you write the break.** Poppins ExtraBold with the system's −.025em tracking runs about 0.5em per character, so on the full width a line holds roughly **44 characters at 80px, 49 at 72px, 55 at 64px**; on a 1000px column, about 25, 28 and 31. If a clause does not fit its line at the floor size, cut the clause, not the size.
- **Headings do not use `text-wrap: balance` on slides.** Balance dresses an unauthored wrap up as two even lines, so nobody notices the break was never chosen. On slides an unauthored wrap should look ragged, because it is wrong. (The web kit keeps balance; this is a slides rule.)
- **An exporter refuses an unauthored wrap; it never freezes one.** Any HTML → PPTX path splits display type into lines exactly where the `<br>`s are. If it finds more rendered lines than authored breaks, it stops with the slide number and the heading. Preserving "the exact shape" of a wrap the author never wrote is how the defect reached PowerPoint.
- **The title spine is approved as it will be set.** Soundcheck (Section 10) signs off titles as sentences; from now on each title is shown with its `<br>` and its size, and the title check (`tools/title_check.js`) runs on a titles-only build before any slide is designed. The break is cheapest to fix there.
- **A render without the system fonts is not a check.** Poppins (including ExtraBold) and Libre Baskerville Italic have to be installed in whatever renders the contact sheet; substitute fonts wrap differently and hide exactly this failure. `POWERPOINT.md` Section 9 carries the precondition.

## 3. Imagery is the DEFAULT, not optional
Almost every page in a Hoffman deck carries a graphic/image alongside the text. Do not strip images to make a layout "clean." When a real image isn't available, reserve a standardized placeholder (below). **How to decide whether to generate, ask for, or placeholder an image — and the Hoffman house illustration style — is `IMAGERY.md`; settle it during intake.** Type-only slides are the exception (big statement, pull quote, section divider can be type-led — but even sections often carry a small graphic).

## 3.5 When we show a market, show THAT market
We have offices in **sixteen cities** — ten of them in Asia, three in the US, three in Europe. A photograph of
generically "Asian" people in a generically modern office tells a Seoul client
nothing, and it tells a Taipei client the same nothing. **If a slide is about a
market, the image has to be recognisably that market.**

- **Recognisable, not touristic.** No landmark postcards. The goal is that
  someone who lives there thinks *that's my street* — which comes from ordinary
  texture, not monuments. Taipei is scooters and rooftop water tanks under
  banyan trees; Hong Kong is dense vertical signage, trams and bamboo
  scaffolding; Beijing is wide CBD boulevards and ginkgo trees; Bangkok is the
  Skytrain line and orange motorcycle-taxi vests; Singapore is five-foot ways
  and rain trees.
- **Local dress is the strongest single signal, and it is what to specify.**
  Asking a model for an ethnicity gets you a caricature. Asking it for the way
  people in that city actually dress for work gets you the city. Seoul office
  style — oversized monochrome tailoring, cream and charcoal, immaculate white
  sneakers — does not look like Taipei's relaxed earth-toned wide-leg comfort,
  which does not look like a Beijing CBD blazer, which does not look like
  Singapore's short sleeves and lanyard. Write the wardrobe, not the race.
- **Cast honestly where a market is plural.** Singapore, Malaysia and Indonesia
  are genuinely multiracial and the picture should be too — including a tudung
  or hijab where that is simply what people wear to the office. That is accuracy,
  not a diversity gesture.
- **Climate is a giveaway.** Tropical markets wear no jackets, ever. Put a
  blazer on a Singapore pavement at noon and everyone local knows it is stock.
- **Signage: present, never legible.** Script in the background is what makes a
  street read as Korean or Thai. Generated lettering is always gibberish, so ask
  for it distant and out of focus.

**And it has to look unposed, which does not happen by writing "candid."** That
word produces the stock-library version: people walking abreast, evenly spaced,
smiling, centred, nothing in the way. Give them a real task, say nobody is aware
of the camera, shoot past something in the near foreground, and break the
symmetry. `PROMPTS.md` has the four moves and the negatives that go with them.

The per-city wardrobe and street notes we actually use are in `PROMPTS.md`, and
the shot for each office lives in `assets/photography/cities/`.

## 4. Standardized image placeholder
Keep the **dotted border** + **aspect-ratio label** (the user likes both). Three lines, in this exact spirit:
- **`__label`** = `Type · Aspect · generate <W×H>px` — e.g. `Portrait · 4:5 · generate 1080×1350px`. The generation resolution is REQUIRED so whoever prompts an AI knows the exact dimensions to make. Resolutions by aspect:
  - 16:9 → 1920×1080 · 4:3 → 1440×1080 · 3:4 → 1080×1440 · 4:5 → 1080×1350 · 1:1 → 1280×1280 · 3:1 → 1800×600 · 2:1 → 1600×800 · 9:16 → 1080×1920
- **`__hint`** = art direction for the human: subject + composition + mood + the Hoffman imagery direction (candid, natural light, bright high-key with a neutral white balance, business-casual).
- **`__prompt`** = a real, *longer* generation prompt (2–3 full sentences) — detailed enough for modern image models. Not a 6-word fragment.
- Placeholders must be **true to size** — large, matching the sample proportions (often a full column or half the slide), never a tiny token.

## 4.5 `object-fit: cover` needs an `object-position` — centre is not a safe default
A photo dropped into a slot whose aspect ratio differs from its own gets cropped on
two sides, and `cover` **defaults to centring that crop**. On a landscape slot with a
portrait source, centring takes the crop out of the top and bottom — **which is
exactly where the face is.** It shipped a spokesperson portrait with his forehead
sliced off.

- **Whenever the source aspect and the slot aspect differ, set `object-position`.**
  Read where the subject actually sits and anchor to it. A quick way to measure:
  render the image with horizontal guides every 10% and read off the percentage.
- **Faces live high.** A head-and-shoulders portrait usually wants something near
  `center 18–25%`, not `center`. A hands-and-desk close-up usually wants to sit
  *lower*, around `center 55%`.
- **Landscape source in a landscape slot is the only safe default**, and only
  because the crop is then horizontal and small.
- **It is not enough to look at the deck once.** This is invisible until a specific
  image lands in a specific slot, so check it whenever either one changes.

## 4.6 Never let a generative model INVENT a brand asset — always give it the real one
Asked to draw the Storyline from a description, a model produces **an
interpretation**, and an interpretation of the Storyline is a violation of it.
Settled, not taste: **Lou ruled that the storyarc must not "take the form of
random ribbons in graphics."**

**But you do not have to hand-composite.** Pass the real asset as a **reference
image** and the model reproduces it rather than inventing it — and it lands the
material, lighting, perspective and shadow far better than pasting a PNG does.
That is the method:

1. Render the real SVG (`assets/storyline-mark.svg`, tinted per the surface rules
   in `README.md`) to a transparent PNG.
2. Upload it and pass it as an `image_references` input.
3. In the prompt say **"reproduce it EXACTLY as supplied; do not redraw, restyle,
   simplify or re-proportion it"**, and state its size and placement.

**Know what this gives you: a faithful reproduction, not the asset.** At the size a
mark occupies on a photographed prop it is indistinguishable. It is still not the
logo file, so **never** crop one of these out and use it as artwork, and never let
one stand in for the real SVG in a layout. Photographs of props only.
- **Put it in the negative prompt.** `no mark, no emblem, no squiggle, no logo, no
  text, no letters` — models will add a plausible-looking mark unprompted.
- **Restraint is the better answer anyway.** A mark stamped on every object reads
  as forced. **Navy and lime carry the brand on their own** — a navy notebook, lime
  sticky notes, a lime bookmark ribbon. Let the palette be the easter egg, and
  spend the real mark once.
- Easter eggs do not have to be the logo at all: brand **typography**, brand
  **colour**, an annotation mark on a printed page. Vary them.

## 5. Text slots are typed prompts (role + style + word cap)
Label each text region by what it is and how to write it, not a vague description. Examples:
- Title: *layout target: one line, ≤8 words, the key word or phrase set in Baskerville italic.* Write the point using `SOUNDCHECK.md`; handle a title/fit collision under Section 10.
- Punchy subtitle: *accentuates the slide, ≤14 words.*
- Body: *leads with the punchline, ≤30 words.*
- Bullet/prop: *a trigger not a sentence, ≤6 words, max 3.*
- Stat: *number + ≤4-word label, max 3.*
Put these specs in the `@layout` comment's `slots=` and/or the on-canvas Layout-notes overlay so the writer is prompted, not guessing.
- **Chunk, don't dump.** Break a dense point into 2–4 short labelled beats (a small stat row, three captioned cards, a step strip) instead of one paragraph or a six-line bullet stack. Chunking is what makes a Document-mode slide readable without shrinking the type.

## 6. Restraint (unchanged, still core)
Aim for one governing point per slide as far as possible (`SOUNDCHECK.md` principle 3: count takeaways, not clauses or the word “and”); minimum on the page, rest narrated by the speaker; visible hierarchy (one dominant element); one graphic earns the emotion; cut before you add. See `LAYOUTS.md` Part 1.

## 7. Color — use the WHOLE palette; the web 30/30/10… ratio does NOT apply to decks
The web rule that caps each secondary at ~10% exists to keep *webpages* uniform. **On a deck it is the wrong instinct** — it's what makes AI decks look navy-paper-navy-paper and one-tracked. For slides:
- **Move through the full palette deliberately.** Different sections, dividers, audiences, or themes should own their *own* full-color surface (a teal Landscape section, a purple Audience section, a lime Ideas section, a violet About section…). Color carries structure and rhythm.
- **Map color to meaning where you can** — one surface/accent per section or per repeated entity (e.g. each audience persona keeps its accent across every slide it appears on). This is what makes a deck feel multi-dimensional instead of decorative.
- **The only color rules that still bind on slides:** (1) **WCAG contrast** for every type-on-surface pair (≥4.5 body, ≥3 large/bold — lime/cyan surfaces take navy type, navy/purple/teal take white/light); (2) **one dominant color per individual slide** so each slide has a clear mood — *variety lives across slides, not crammed within one*; (3) the logo variant follows the surface: 2-colour on paper/white/sand, 1-colour navy on lime and cyan, 1-colour white on navy and the dark secondaries (Section 13, `assets/asset-manifest.json`).
- **Clearing WCAG is the floor, not the goal — check that a pairing also *reads* at display size.** `preview/brand-color-pairings.html` marks a pair valid on contrast ratio alone, and a ratio says nothing about how a colour behaves at 120px across a room. Teal `#145F7B` on aqua `#86FFF1` clears AA and still read flat and weak projected; purple `#6103B9` on the same aqua was dramatically stronger. **When a pair is the *point* of a slide** — a display headline, a statement word, a hero stat — **hold it to AAA (ratio ≥ 7), not AA (≥ 4.5).** That single number separates the real cases: teal on aqua scores 5.96 and read flat; purple on the same aqua scores 7.92 and carried the slide. Note what does *not* predict it — their luminance gaps are 0.73 and 0.77, essentially identical, so "pick the bigger luminance gap" is not the test. Ratio is. `preview/brand-color-pairings.html` marks every pair on both bars.
- Paper/white/sand and navy are still the connective tissue — let color *punctuate* the narrative (cover, sections, key-idea and stat moments), not vibrate on every single slide.
- **The storyline line on navy is a once-per-deck signature — cover OR closing, not both.** Use the bold, full-strength lime line on exactly one bookend (the cover *or* the closing). It may still appear on other slides, but only **faded to a low-opacity background texture** (≈8–15% opacity, so it recedes well behind content) — never the solid full-strength version, and never as a second full-strength slide. A plain navy field with no line is always fine. (The boxed corner monogram on light/non-navy surfaces is a separate device — one per slide.)


> **This deliberately diverges from the Visual Identity deck, and that is a decision, not
> an oversight.** Slide 21 of the VI deck states the ratio as navy 30% · lime 30% ·
> violet 10% · purple 10% · aqua 10% · teal 10%. That ratio is right for **web**, where
> uniformity across pages is the goal. It is the wrong instinct on a **deck**, where
> colour has to carry section structure and rhythm — apply it to slides and you get the
> navy-paper-navy-paper monotony this section exists to prevent. **Reviewed and kept as a
> deliberate slides-only exception (2026-09-17).** Do not "fix" it back.

## 8. Fluent emoji — a DEFAULT storytelling device on slides, not a garnish
Hoffman decks use **Microsoft Fluent emoji** (static + animated) as a core visual-storytelling device — this is house style, defined under Brand Voice. On a deck the brand-voice "sparingly" caution is about *decoration*; it is **not** a reason to omit them. **Actively look for the storytelling/emotional beat on each slide and place a Fluent emoji there.** If a slide makes a human point — an aspiration, a tension, a win, a number that should feel big — and carries no other graphic, it is probably *missing its emoji*.
- **Mechanism:** the `<fluent-emoji>` element is auto-loaded by the deck template. Use it by name: `<fluent-emoji name="rocket" variant="3d"></fluent-emoji>` (without `variant`, it draws the 2D style) inline in a headline/line, or `size="96"`–`160` to use one as the slide's hero graphic. Browse/copy from the **Brand → Fluent emoji picker** card. (Full library resolves by name; curated set is localized.)
- **Where to inject (look for these every deck):** a charged word in a title or pull-quote (emoji rides the baseline next to it); section dividers (one large emoji as the section's motif); persona/audience slides (a face/object that *is* the persona); stat moments (an emoji paired with the giant number); "the idea" / aspiration lines. (Agenda and list rows are the exception: their markers are icons from `assets/icons/`, not emoji.) The cascade/orbit/pill/stat-grid layouts (L33–L38) take an icon from `assets/icons/` in their icon slots; a Fluent emoji replaces it only where the slot carries the slide's emotional beat.
- **Style priority — treat Fluent emoji as brand assets, not decoration:** for *visual storytelling* (hero moments, key beats, stat/feature markers) use **3D first** (`variant="3d"`) — the default; **2D Color** (`variant="color"`) is the fallback when 3D doesn't suit the surface.
- **Motion is a two-step decision — budget first, then variant.** **Step 1, the budget (unchanged):** decide which slots move at all. Motion is reserved for the *one* emotional peak — the cover's idea, the hero stat, the closing line — roughly one animated emoji per few slides, never a wall of motion. **Step 2, the variant:** *inside* a slot you have already chosen to animate, **if an animated version exists, use it** — `variant="animated"` beats `variant="3d"` there every time. The preference picks the **asset**, never **how many slides move**. A deck that animates every emoji it can has broken this rule, not followed it.
- **What belongs in the curated set — the rule.** The vocabulary an agency deck actually needs, in four groups: **the work** (charts, documents, tools, laptop, magnifying glass), **the outcome** (trophy, bullseye, growth, hundred points), **the people** (handshake, raising hands, brain, eyes), and **the medium we work in** (newspaper, studio microphone, television, movie camera, camera, satellite antenna, speaking head). That last group was missing until v2.10.0 — a communications agency whose emoji set could draw a wrench but not a press interview. Add to the set against these four groups, not by taste. The count is a consequence of the criterion, never a target: it was 67 for two months purely because that is how many entries someone happened to type into the registry, and nobody could say why.
- **What we vendor, and why — the rule.** **Vendor what an offline deliverable needs at the documented default. Everything else stays upstream with a documented fetch path.** An offline deliverable — native PowerPoint, an embedded PDF, a self-contained HTML deck — cannot reach a CDN, so whatever it needs must already be in `assets/`. Anything a *browser* will render can come from the CDN. This is the test to apply before adding or refusing an asset family.
- **Vendored here:** **3D** (`assets/emoji/3d/`, 75 — the documented default, ~2 MB), **2D Colour** (`assets/emoji/color/`, 75) and **24 animated APNGs** (`assets/emoji/animated/`). Base skin tone only.
- **Deliberately not vendored: the full animated library.** Microsoft animates **746 emoji** in `microsoft/fluentui-emoji-animated` (MIT) at roughly 0.7–1.4 MB each — 550 MB to 1 GB, which would make this repo 25–45× larger and charge that to everyone who clones or forks it. The motion budget is about one animated emoji per few slides, so you need a handful, not all of them. **Animated GIFs do work in PowerPoint**, so an offline deck can use motion — just fetch the one you need from upstream and embed it. If the emoji you want is not in `assets/emoji/animated/`, that is a gap in *our cache*, not evidence it doesn't move. What **`assets/emoji/animated-manifest.json`** tells you is which **local** files genuinely animate: 43 of the original 67 were silently stills and were removed. An APNG carries an `acTL` chunk: `head -c 200 file.png | grep -a acTL` (the `-a` is load-bearing — without it grep treats the binary as non-matching and reports everything as a still).
- **When the peak's obvious emoji isn't available animated, either fetch it from upstream or change the emoji — don't change the doctrine.** Among the locally cached set, `light-bulb`, `sparkles`, `direct-hit`, `trophy`, `warning`, `memo`, `package` and `seedling` are stills; check upstream before assuming any given emoji has no animated version. Pick a neighbour that carries the same beat and does: idea → `high-voltage` / `glowing-star` / `brain`; target hit → `hundred-points`; launch or delivery → `rocket`. If nothing animated fits the meaning, ship the 3D still and spend the motion budget on another slide. A wrong-meaning emoji that moves is worse than a right-meaning one that doesn't.
- **Icons are a different job from emoji — and they have their own set.** **`assets/icons/` is the default icon set for this system: reach for it whenever a design needs an icon or a functional symbol, unless the brief names a different one.** 1,595 Fluent **Flat** SVGs from `microsoft/fluentui-emoji` (MIT), localised so offline deliverables work — wayfinding, list markers, labels, dense layouts. Emoji are for the *emotional* beat; icons are for the functional one. An icon is something you look up because you need the one that means "database"; an emoji is something you choose because a slide needs to feel like something. Never press an emoji into icon duty just because it was to hand, and never recolour a Flat icon — its colours are the artwork.
- **Sourcing SOP:** **local/offline deliverables** (native PowerPoint/Keynote, embedded PDFs, self-contained HTML — anything that must render without a network) → **always download the asset and embed it as a file.** Never hotlink. Static styles (3D / Flat / Color / High Contrast) come from `github.com/microsoft/fluentui-emoji`; **animated APNGs come from `github.com/microsoft/fluentui-emoji-animated`** — Microsoft's own repo, MIT, 746 emoji, 256×256 APNG. Both are canonical origin. Note that the animated repo is **Git LFS**, so a CDN like jsDelivr returns the 132-byte pointer rather than the image and Microsoft's APNGs run ~1.4MB each; fetch those from `media.githubusercontent.com/media/...`. The APNGs carried in `assets/emoji/animated/` are the same artwork optimised via an MIT mirror, which is what the web-runtime CDN pin in `assets/emoji/fluent-emoji.js` points at — correct for the browser, but **embed from Microsoft for anything offline.**
- **Still true (the guardrails, unchanged):** pair with copy or a clear subject, never emoji *stacks* as decoration (`🎯💡🔥💪`), never two competing heroes, respect the "one graphic earns the emotion" rule — a Fluent emoji **is** that one graphic on many slides. Keep contrast in mind on color surfaces (the emoji art is full-color; give it breathing room on busy grounds).
- **Sizing scale on slides:** inline-in-text ≈ rides font size (1em); list-row marker 32–44px (an icon, per the rule below); stat pairing 64–96px; section/hero motif 120–200px.
- **An emoji accompanying a headline rides that headline's baseline.** Set it *inline at the end of the line*, at roughly cap height (≈0.85em of the headline, so ~60px against a 72px title) with a small optical nudge (`vertical-align:-12px`). **Never a flex sibling in its own slot** — a 96px glyph parked beside a title floats free of the sentence it belongs to and reads as a stray asset. This is the *accompanying* case, and it sits between "inline-in-text" and "section/hero motif" in the scale above. It does **not** ban a standalone emoji: a section divider's motif, a persona's object, and the L33–L38 layouts still place one deliberately on its own — the rule is that an emoji belonging to a *sentence* stays in that sentence. (Section 2.5's "place a graphic / image / Fluent emoji in the space to its right" is the standalone case: it fills a composition, it does not accompany a line.)

## 9. Delete micro-text — no clutter on the slide
Every element must earn its place at a LARGE size. If a text element can't be read from the back of the room, it probably shouldn't be on the slide.
- **Cut anything ≤10pt (20px) that isn't a functional eyebrow / mono label.** No on-slide source citations, no footnotes, no asides, no repeated sub-labels under diagram nodes.
- **Sources & citations go to speaker notes, never on the slide.** Same for "SOURCE:" lines, methodology notes and legal fine print. **Exception: research decks in Document mode cite on the slide.** Section 19.
- **No placeholder captions once a real image is in** (the "▢ IMAGE" / caption stubs). The teaching-gallery template keeps its labelled placeholders on purpose; a *real* deck does not.
- **Target 3–5 elements per slide, each large.** A connected-model or map slide is a title + one line + the graphic — not a title, eyebrow, central node, four node labels, four sub-labels, a benefits line, an aside and a footnote. When a slide creeps past ~5 text shapes, you're narrating on the slide instead of in the room.

## 10. Soundcheck — make the title carry the point

**Soundcheck is the default way titles are written here.** Read
[SOUNDCHECK.md](SOUNDCHECK.md) in full whenever you create a deck or a
document, and for every title review — decks, one-pagers, print leave-behinds
and any other fixed-canvas page document this file governs (Section 0). This
self-contained seven-principle method governs the argument: audience and
structure first, then wording. Apply the principles as far as possible, with
the stated exemptions; review for useful improvements, not pass/fail scores.
It preserves the requested voice.

- **State the point and why it matters to this audience.** Keep one
  governing takeaway per slide as far as possible. Knowledge, research and
  user-provided material can supply the support; verify uncertain or
  changing facts. A chart demonstrating the title's claim is doing its job.
- **≤8 words and one line remain layout targets.** If the strongest
  supported title collides with them, flag it and offer a viable shorter
  title or layout adjustment. Preserve the point and its necessary scope.
- **Questions, contrast, wordplay, a two-beat line or a giant word** can
  serve the point and the requested voice. They are useful on covers,
  dividers and deliberate rhetorical setups when that is the slide's job.
  A style move alone does not supply a missing claim on a content slide.
- One voice move per headline — don't stack a question + italic + strikethrough on one line. The italic marks the line's **emphasis by meaning** — usually one word, sometimes a short phrase; never scatter italics across several words, and never force a single word when the point lives in a phrase.
- **Colour the emphasis, don't just italicise it.** The Baskerville-italic word can also carry a brand colour (lime on navy, purple/teal on paper, navy on lime) so the emphasis reads at a glance — the serif *and* a WCAG-passing accent, not a monochrome line. One coloured emphasis per headline; contrast is still the gate (Section 7).
- **A mark on an emphasised word takes a *different* brand colour from the word.** The italic emphasis is coloured (above) and the 76 hand-drawn marks paint with `currentColor` — so the lazy default makes both lime, and the mark vanishes into the word it is supposed to mark. Give the word its accent and the mark the surface's *other* contrast colour: on navy, a lime word takes a **white** underline; on paper, a purple word takes a **navy** one. One coloured emphasis, one differently-coloured mark, both clearing contrast.

## 11. Structure — breadth up front, a real close (don't over-compress)
"Lean / one-point" governs the CONTENT section — it does NOT mean a one-slide deck.
- **For a new-relationship deck, the creds/about section earns real room** — a multi-slide run (about, brand film, "we thrive on hard problems," awards, footprint, services, tech-stack, employer branding). For a first meeting the agency's breadth *is* the argument; don't collapse it to one slide.
- **Every deck ends on a dedicated closing** — a giant single word (~240px) + contact, not a compressed sign-off. In a Presenter deck, offer to make that word the animated brand mark (Section 17).
- **Keep the layout library varied — a HARD guardrail.** These SOPs tune *size, density, decluttering and voice*; they must NEVER homogenise the deck into one big-type template. The 56 layouts (L01–L59) stay distinct so the library can build ANY kind of deck — pick the layout that fits the job, then apply the sizing/voice rules to it. Variety of composition is the point; the rules are how each composition is executed, never a reason to flatten them.

## 12. Presenter vs Document mode — every deck is exactly ONE (Power Design rule 20)
A deck is built for the eyes in the room **or** to be read alone — never both. Declare one mode per deck and hold it; a sparse hero slide sitting beside a six-bullet wall is what makes audiences distrust slides. This is `POWER-DESIGN-PRINCIPLES.md` rule 20, elevated to a **hard rule** here.

- **Presenter mode** (Reynolds sparsity) — for a deck that will be *presented live*. ≤1 idea and ≤15 words per slide, image-led, the headline carries the point. **The detail lives in speaker notes**, not on the slide (`<script type="application/json" id="speaker-notes">` — the deck template reads it). The room watches the slide; the notes prompt the speaker.
- **Document mode** (Tufte density) — the "leave-behind" / "send-ahead" / reading deck that must stand alone with no presenter. Denser and hierarchical: short bullets are allowed and each slide can carry a fuller argument (headline + subhead + a tight bullet set or a small table), because the reader has no narrator. Still **capped** — short bullets and phrases, never paragraphs (rule 10).
- **XOR, never mixed.** Word-count and bullet-density stay consistent across the deck. A research deck in Document mode has its own density rules (Section 19). Some slides ≤15-word image slides while others are bulleted walls = fail.
- **What does NOT change between modes:** the Hoffman visual system. Both modes still **fill the frame** (Section 2), use the **slide type scale** (Section 1) and the **whole palette** (Section 7), keep the **72px margin**, and carry **imagery by default** (Section 3). Document mode is *denser content* — never smaller type or an airier, web-density page.
- **Determining the mode:** **infer it from context and state your assumption; ask only if genuinely ambiguous.** Signals — "I'll present this / for the stage / town hall / live pitch" → Presenter; "leave-behind / send it over / read-ahead / board pre-read / they can't make the meeting" → Document. A first-meeting pitch delivered live is Presenter; a proposal emailed cold is Document. When you truly can't tell, quiz the user.
- **Templates:** the 56-layout `templates/deck/` library is the **single deck template** and **carries the Mode tweak** (Presenter reflows to sparse + speaker notes; Document reveals the depth on-slide) — set it in Tweaks, then author every kept layout in that one chosen mode. The full worked demonstration of the whole system is `slides/Hoffman Brand Guidelines.html`.

## 13. Native PowerPoint — when the output is `.pptx`
When the requested output is `.pptx` / `.potx` / PowerPoint, **read `POWERPOINT.md` first.** The visual system is unchanged; what changes is that a `.pptx` has no CSS/grid/`@font-face`, so relationships are placed by hand and **verified in the finished file**. The reliability layer:

- **Start from the shipped file**: `templates/powerpoint/Hoffman.pptx` with python-pptx or any other tool, `Hoffman.potx` inside PowerPoint. Its theme, logos and 38 layouts are already right. In Claude Design you can export the HTML deck (`templates/deck/Deck.dc.html`) instead. Draw a layout by hand only when the file lacks it, using `POWERPOINT.md` + `assets/asset-manifest.json` (logo geometry, protected zones, surface→variant) + `templates/powerpoint/layout-manifest.json` (the 56 layout contracts) as the implementation source — not from memory.
- **Fonts: presence ≠ use.** Confirm Poppins + Libre Baskerville Italic are available to the creation environment (files in this repo aren't enough), and set the PowerPoint **theme** fonts to Poppins. Detect Calibri/Aptos/Arial fallbacks in the finished file; never silently substitute.
- **Build the theme, don't just paint shapes** — set theme colours + fonts so new text boxes default on-brand (`POWERPOINT.md Section 2`).
- **Logos are geometry contracts.** Set one dimension, derive the other from the manifest ratio, lock aspect ratio; >1% off fails. Variant by surface (lime → **navy** logo, never the 2-colour). Keep content out of the wordmark/boxed-monogram protected zone; the full-frame line is a background layer.
- **Layout codes are contracts** — preserve the structure or pick another layout. **Every arrow connects two named elements** edge-to-edge, never floating in open space; source→tool→output workflows use L35.
- **Images:** never stretch; preserve source ratio; use the Hoffman placeholder rather than a weak image.
- **Validate + render the finished `.pptx`** at full size (`POWERPOINT.md Sections 8–9`). Don't deliver with fallback fonts, distorted logos, wrong logo variant, protected-area collisions, stretched images or disconnected arrows.

## 14. Every slide is identifiable in the markup

On a 1920×1080 canvas every slide sits at *identical* coordinates. A review comment pinned at an x/y, a diff, a screenshot or a DOM read has no way to say **which** slide it means unless the slide says so itself. A 15-slide deck came back from review with its comments detached from their slides and nothing in the markup could re-attach them.

- **Every slide carries `data-screen-label="NN Label"`** — the 1-indexed number, then a short human name (`01 Cover`, `07 Action titles`). The number gives order, the name gives identity; together they survive a print, a static export, a PPTX capture and a comment thread.
- **This is plain HTML, not a vendor feature.** A `data-*` attribute naming the slide is readable by a human in devtools, by any review tool, by any diff, and by any agent. Never write it "so tool X works", and never strip it because that tool isn't in play.
- **`deck-stage.js` stamps it — author it anyway.** The component rewrites `data-screen-label` on every slotted child at runtime, so a deck built through it is fine. A hand-authored deck, a bespoke build, or any static export that never runs the component gets **nothing**. `templates/deck/Deck.dc.html` sets it on every slide; match that.
- **Same rule for any fixed-canvas series** — carousel tiles, brand-tour screens, multi-page one-pagers. If a surface is one of many identically sized siblings, it names itself.

## 15. Tappable elements: quiet at rest, motion on hover

An interactive deck must show which cards are live without turning every card into a control panel. The rule set that does this without breaking anything else:

- **One mark per card — never two.** If a card already owns a state glyph (an expander's `+`, a title row's cross), *that* glyph is the affordance and the card gains nothing. Only a card with no glyph of its own gets one added. Two marks on one card is the most common failure here.
- **Quiet at rest.** A single ~30px glyph at roughly 40% opacity. Nothing pulses, nothing loops, nothing asks for attention before it is pointed at. A labelled pill on every card is noise: a word repeated across twenty cards on one slide reads as shouting, not instruction.
- **The hover carries it.** The glyph rises a few px and grows ~30%, and the card's **internal accent rule extends along its edge** — the one card hover the brand sanctions (`README` → Hover states). 140ms, per `README` → Animation.
- **The card itself never moves.** No lift, no shadow bump, no press transform, no coloured offset block. `DESIGN.md` bans coloured shadows and `README` bans card lift and press-scale; an affordance that needs them is the wrong affordance.
- **Spent cards stop asking.** Once a card is flipped or opened, fade its glyph out. The slide then shows its own progress with no counter and no copy.
- **Know the trade-off you are making.** This vocabulary depends on a cursor, so it fits a deck that is *read* — opened on a laptop, or driven by a presenter who knows where the cards are. It does not tell a room full of people watching a projection that cards are live. If that matters, teach it once on the first interactive slide and never again.

## 16. Motion vocabulary

The system specified colour, type, layout, imagery and emoji in depth and said almost nothing about motion — so every interactive build invented its own, and a linter and the canon argued about the result five separate times. This is the position.

- **Entrances are staggered, not simultaneous.** Elements arrive on a 12–26px y-translate plus a fade, ~420–600ms, `cubic-bezier(.2,.8,.2,1)`. Stagger by 60–140ms in reading order. Cap it: past roughly eight staged elements a slide reads as a title sequence, not a slide.
- **Overshoot is for small marks only.** A single back-out (`cubic-bezier(.34,1.56,.64,1)`) on a corner monogram, an emoji pop or a badge is house style and sanctioned — it is one settle, not an oscillation. **Banned** on anything large or text-bearing: panels, cards, headlines, images. If it would wobble a paragraph, it is the wrong curve.
- **Duration bands.** Hover and other direct responses **140ms** (`README` → Animation). State changes 300–450ms. Slide entrances 420–600ms. A deliberate reveal — a card flip, a drawn annotation — up to 700ms. Nothing on a slide should take longer than that.
- **Prefer `transform` and `opacity`.** They composite; `width`, `height`, `padding` and `margin` trigger layout. **Two documented exceptions, both about what can actually reflow:** (1) an element that is `position:absolute` or `position:fixed` is **out of flow** — animating its `width` or `height` cannot move anything, so a sweeping accent rule, an underline, or a progress bar is fine and is the *preferred* way to build those; (2) a size transition *inside a fixed-size container* reflows nothing outside itself, so an expander whose parent height is pinned may animate `max-height`. Everywhere else — an expander in a flowing stack, where opening one card pushes its siblings down — animate a transform instead, or pin the container. The test is not which property you animate, it is **whether anything outside the element can move.**
- **Honour `prefers-reduced-motion`.** Wrap the entrance and reveal transitions in `@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}`. State still changes — it just changes instantly.

## 17. The brand-mark moment — offer it on every Presenter deck

The Brand Mark Studio (`preview/brand-mark-studio.html`) shipped in v2.4 and no deck used it, because the rule only fired when a user *asked* for an animated hello. Nobody asks for a thing they don't know exists. So the agent offers it now: it's the user's call, and they get the tool either way.

- **Offer it on every Presenter-mode deck. Don't wait to be asked, and don't add it unasked.** Once the brief is confirmed (`INTAKE.md`), ask one short question and hand over the pre-set link in the same breath, so the user can make it themselves:
  > *Want the animated brand mark on the closing — "Let's talk." in the brand colours? I can add it, or make it yourself here: [pre-set studio link]. Or tell me where else you'd like it, and in what words.*
  **The closing is the suggestion, not the limit.** The user decides where it goes and what it says: the cover, a section opener, a particular slide, more than one slide. Follow their direction, and build a fresh pre-set link for each placement (its own `text=` and `on=` for that slide's surface).
  Yes → produce it (steps below). No → the closing keeps its static word, and you don't ask again. They make it themselves → leave the placeholder with the link. **Document mode: don't offer it.** A leave-behind is read as a PDF or a still, and a frozen first frame is just type in odd colours.
- **What to suggest when the user hasn't said: the closing.** Section 11's giant single word on the closing (L30) *becomes* the mark, using the closing's own words (*"Let's talk."*, *"Thank you."*). For a talk, workshop or training that opens on a greeting, suggest a *"Hello."* on the cover instead. **Suggest one.** The user can ask for more.
- **Wherever it lands, it's the hero of that slide.** It replaces the slide's big word rather than sitting beside body copy, and it's never a bullet. If it sits on the cover or the closing, the full-strength storyline line goes on the other one.
- **The word:** 24 characters at most, ideally one or two words. Poppins by default. Use Libre Baskerville italic when the word *is* the italic emphasis. Match the deck's language with the CJK faces (M PLUS 2 for Japanese, Noto Sans TC for Taiwan, SC, KR).
- **The file follows the delivery format:** HTML deck → **APNG** (transparent, anti-aliased) · `.pptx` → **GIF** (PowerPoint shows an APNG as a still) · Keynote → APNG · a video → MP4.
- **Always transparent, always told what it sits on.** A transparent export keeps every brand colour unless the studio knows the surface, so a navy letter disappears into a navy closing for part of every cycle. Pass the slide's surface as `on=`.

**Build the link, never the animation.** Every studio setting can arrive in the URL, so the agent sets the studio up for this exact slide. The same link serves the offer (the user makes it) and the yes (the agent or the user presses one button):

`https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-mark-studio.html?text=Let's%20talk.&on=navy&height=1088&format=gif`

| Param | Values | Default |
|---|---|---|
| `text` | the word, ≤24 chars (URL-encode spaces as `%20`) | `Hello.` |
| `font` | `poppins` · `baskerville` · `mplus2` · `jp` · `tc` · `sc` · `kr` | `poppins` |
| `italic`, `bold` | `1` | off |
| `style` | `gradient` · `solid` | `gradient` |
| `speed` | `0.25`–`3` (≤1.5 on slides) | `1` |
| `height` | `272` · `544` · `816` · `1088` · `1440` · `2160` (use **`1088`** for a 1920×1080 deck) | `544` |
| `bg` | `transparent` · `ink` · `navy` · `purple` · `violet` · `aqua` · `teal` · `lime` · `paper` · `black` · a hex without `#` | `transparent` |
| `on` | the slide surface a transparent mark will sit on (same names or a hex) | any surface |
| `format` | `apng` · `gif` · `mp4`: highlights the one export button this deck needs | — |

If the user says yes:
1. **If you can drive a browser in this session,** open the link, press the highlighted export, save the file into the deck folder as `assets/brand-mark/<word>-loop.<ext>`, and place it.
2. **If you can't,** place a standard `.tha-placeholder` on the slide, labelled *Animated brand mark*, with the link as its hint. Give the user one line: *"Open this, press GIF, drop the file on slide NN."* A working link beats a missing asset. Never ship a hand-drawn stand-in.
3. **Placing it:** an `<img>` with `alt` set to the word, where the closing's giant word would be. Size it to the slide (up to ~480px tall), never upscale it past the export, and keep the contact line and logo underneath it.

The studio's address bar tracks every change, so a user who tweaks the result (*"can I have it in pink?"*) can send the exact setup back as a link.

## 18. Ship through the gate — `CHECKLIST.md` is a gate, not a tick list

Before any artifact leaves the session, run `CHECKLIST.md` against the *finished* file and paste its **delivery report** with the deliverable. Three things changed from "run the checklist manually":

1. **Content integrity is a HARD check.** Every number, quote, name, logo and result is real and sourced, or sits in a visible `[REAL DATA · …]` slot. No plausible filler. The brand sells earned credibility; an invented stat on slide 9 is an off-brand violation, not a draft artefact.
2. **HARD sections block ship** — content integrity · confidentiality · contrast · built inside the system · functional (web/app) · finished `.pptx`. A FAIL on any of them is DO NOT SHIP. LOCKS get fixed or get a one-line reason.
3. **PASS needs evidence.** "Rendered 24 slides at full size, 0 clipped titles" is evidence. "Checked" is not. The report is read by a human before the work leaves the building; your PASS is a claim, their eyeball is the check.

The report format and the full rules are at the end of `CHECKLIST.md`. Keep the report under 15 lines; detail goes in the build note.

## 19. Research decks (Document mode) — the four overrides and the research anatomy

A deck that presents **research, analysis or quantitative findings** and is read alone (a GEDI proposal or AI-visibility report, an audit, a study, any deck that argues from data) is checked by its reader, not narrated to a room. For these decks, in Document mode only, four rules in this file bend. Ruled by Nicolas Chan on 2026-10-08; the reference deck is an October 2026 GEDI proposal (internal) built by Sean Ritchie, Digital Planning Account Director, Hoffman London; it is the standard for how Hoffman lays out evidence.

1. **Sources sit on the slide (overrides Section 9).** Every figure carries publisher, date and n at 16px (8pt) beneath it. A reader alone with the deck must be able to check the number. Method still goes to the appendix in a proposal; in a report it is slide 2 (the L19 + L24 research variant).
2. **The count test replaces the word budgets (Section 5 word caps, `LAYOUTS.md` Part 1).** One title, one italic emphasis, one takeaway or decision band, one biggest thing per slide; cards 3–5; reasons 3; comparison tables ≤4 columns and ≤11 rows. Body copy 24–28px, labels 20px, figures 80–108px: the density of a proposal that is read. Reference: a scope page (L52) carrying about 150 words across two cards, a mini chart and a fee tile.
3. **Fluent emoji: unchanged.** Section 8 applies as written; the emoji is the slide's one *beat*.
4. **The options sequence is a named exception** to surface rotation and layout diversity: foundation (L57) → one scope page (L52) per option on an identical grid → the side-by-side (L53) → the self-check (L54) and the recommendation (L37 variant). Repetition makes the options comparable; the dividers either side rotate the surface.

**The research anatomy** (every content slide, so the reader stops reading the layout): navy title bar, 121px, title 60px white at left, section marker right in lime italic serif (`02 • WHY NOW` … `06 • NEXT STEPS`); body zone; lime takeaway band, 121px, `Takeaway:` in italic serif then one sentence. The band is dropped on the dense side-by-side (footnote instead) and replaced on a decision slide by the purple **decision band**. Section order for a proposal: Summary → Why now → How it works → What you get → Scope → Next steps; for a report: Method → Summary → one section per funnel stage → Entity → Sources → Actions. Dividers (L02) are phrased as the question the section answers.

**Every element has a role.** Each element on a research slide answers one reader question: section marker, where am I; title, the point; label, what kind of thing; head, which one; body, why believe it; figure, how much; rule colour, good, bad or recommended; group, what do I read across; takeaway, so what; decision band, what do you need from me; source, says who. No two elements answer the same question; an element with no question is cut. Colour is semantic: navy = container, lime = recommended / strength / so-what, purple = emphasis / caveat / decision, cyan and lilac = stage coding only. The layouts: L52–L57, plus the research variants noted under L38, L12, L11, L37, L19, L36, L33, L20 and L24 in `LAYOUTS.md`.


## 20. Social tiles and carousels — subtract, don't fill

A tile is not a slide. A slide is watched in a room with someone talking over it; a tile is glanced at for two seconds on a phone, between other people's tiles, by someone who did not ask to see it. Everything that makes a Hoffman slide work — fill the frame, imagery by default, an emoji on every beat, the whole palette — makes a tile look like every other AI-made post in the feed. The recognisable "AI slop" tile is not ugly, it is **full**: a masthead, an issue line, two rules, three numbers, four icons, two handwritten asides, a torn clipping and a footer, on one square. Ruled by Nicolas Chan on 2026-10-10, after an AI-generated awards carousel came back with 13–20 elements, 31–45 words and six to eight type sizes on every tile, two claims nobody had made and one headline missing.

**The budget, per tile.** Numbers, not adjectives. "Restrained", "subtle", "minimal" and "occasional" are not limits a generator obeys; a number is.

| Per tile | Budget |
|---|---|
| Ideas | **1** — if the tile needs an "and", it is two tiles |
| Content elements — eyebrow, headline, hero figure, support line, one list, one image | **≤ 4** |
| Words — a figure counts as one; chrome, list markers and a quote's attribution don't count | **≤ 15**, the same cap as a Presenter slide |
| Type sizes, chrome included | **≤ 3 + 1 hero**. Floor 22px on a 1080 tile (44px at 2160) |
| Hand-drawn marks, highlights included | **≤ 1** |
| Colour | **1 surface + 1 accent**, plus white or navy type. Rotate the surface across the carousel, not within a tile |
| A list | **≤ 4 items, ≤ 4 words each** |
| Quiet area — no type, mark, icon, logo or filled block; one photograph counts as quiet | **≥ 40%** of the tile |
| Chrome | the series marker on every tile (top-left, mono, ≤ 3 words); the logo on the cover and the closing only — a standalone tile is its own cover. Nothing else repeats on every tile |

**The carousel is where extra content goes.** A brief that puts three ideas on one tile gets more tiles, not smaller type. Each fact and each claim lives on one tile; a figure that does repeat reads identically (`CHECKLIST.md` → Content integrity). A concept that wants recurring furniture — a publication's masthead, an issue number, a section name — carries it in the series marker (`Field Notes · 1/4`), never as a band across the top of every tile. One device per tile: a newspaper idea earns one clipping on one tile, not a clipping, a grain, two rules and a handwritten note on all of them.

**Two ways to make a tile.**
- **A — build it (the default).** Start from `templates/social-tile/SocialTile.dc.html`. Set every word in the page, and place the real assets: the logo, the Storyline, `assets/annotations/`, `assets/icons/`. An image model makes only the imagery — a photograph, a portrait treatment, a texture — never the type and never a brand asset (Section 4.6).
- **B — one-shot in an image generator** (ChatGPT, Gemini, Lovart, Midjourney), only when building is not possible. Use the budget block in `PROMPTS.md` → Social tile: the exact copy in quotes, one tile per generation. **A link to this repo is not a brief.** A chat image model does not open it; whatever the model needs is in the prompt or it does not exist. Then read every generated word against the ledger, letter by letter: a word the model added, dropped or changed is a content-integrity FAIL, not a typo. A generated logo is never the logo — composite the real file or leave the logo off.

**Brief it as a ledger.** `INTAKE.md` writes a carousel brief as one row per tile — the idea, the hero, the emphasis word, the one mark, the surface, the exact copy and its word count — before anything is laid out. A brief that lists devices to use ("rules, dividers, issue numbering, paper collage, print grain, handwritten notes") is an inventory, and a generator places all of it on every tile. Name the one device a tile gets in its row, or leave it out.

**Count it.** `tools/tile_count.js` measures every tile against this budget: paste it into the browser console on the tile page, or run it headless (usage at the top of the file). Paste its numbers as the social line of the delivery report (Section 18). Over budget is a LOCK: cut, or give a one-line reason that survives being read aloud.

## 21. The default content slide is L58 — one numbered step, its proof beneath

When a slide has to carry a step, a stage, a finding or a point of a sequence with the bullets that support it, start from **L58 · Numbered step** (`LAYOUTS.md` → Steps & principles) before any other text-led layout. Ruled by Nicolas Chan on 3 November 2026 from the Global RFP process deck (The Hoffman Agency, October 2026), which carries an eleven-step method one step per slide and reads cleanly in both modes.

- **The heading is the step, written as the step.** "Identify the Global Lead", not "Leadership". One italic emphasis; an optional lighter parenthetical for the qualifier.
- **The numeral paces the deck.** A lime `N.` on the navy rail, in sequence, one per slide. A deck that numbers its steps never needs a progress bar.
- **Bullets are proof, capped at five.** 36px, ≤16 words, sub-bullets allowed, tick marks only where the reader could actually tick. Document mode shows them; Presenter mode shows the **short form**: heading only, one lime italic word, the rest of the slide empty on purpose.
- **Never a photo on it.** The rail is the graphic. A step that needs an image is an L48 or an L40, not an L58 with a picture pasted in.
- **Pause with L59.** When the sequence needs to stop and state what the next steps are judged by, use **L59 · Principles pause**: purple, white type, a heading that recurs word for word. Principles there, instructions on the L58s. At most three pauses in a deck, never two in a row.

The research anatomy (Section 19) still governs research decks; L58 is the default for every other content slide.

## 22. Nothing generated leaves unreviewed — the standing reminder

Say this to every user of this system, every time an AI-built deck, document or tile is about to be shared, and keep it in the delivery report (Section 18). It is agency policy, set out in the Global RFP process (The Hoffman Agency, October 2026):

> Our brainpower and creativity win the work, not AI. AI accentuates both and saves time, used as a tool alongside thorough, hands-on oversight from the team. No one distributes an AI-generated document without reviewing it and stripping out incorrect or irrelevant information. The people reading it, across time zones, need to be assured our brains have vetted the content.

What it means in practice, for the agent and the user alike:

- **The user reads it before anyone else does.** The delivery report ends with the line `Reviewed by: ______ before sharing` left for the user to fill. An unfilled line is a visible gap, not a formality.
- **The agent names what it did not verify.** Every figure, quote, name and claim is sourced or sits in a `[REAL DATA · …]` slot (Section 18, content integrity); anything inferred is labelled inferred.
- **Strong ideas, slide design, Q&A, research and storytelling are the team's.** The system makes them faster to build and consistent to look at; it does not supply the judgement.
- **Soundcheck carries the pitch test.** The six questions a proposal must survive live in `SOUNDCHECK.md` → principle 5, so every title review asks them.

---
**Status:** the slide-design SOPs in this file are established across all **56 layouts** in `templates/deck/Deck.dc.html` (codes L01–L59, catalogued in `LAYOUTS.md`). As the user uploads further layouts, copy them against these SOPs and keep `LAYOUTS.md` + the deck count (README, SKILL.md) in sync.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
