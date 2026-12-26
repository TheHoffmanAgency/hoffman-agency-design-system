# Changelog

Everything that's changed in the Hoffman design system, newest first.

> **Adding an entry (people and agents alike).** Every change to the system gets one,
> in the same commit as the change. Prepend it above the newest entry:
>
> ```
> ## YYYY-MM-DD — <what changed, said as a plain sentence> (vOLD → vNEW)
>
> Who asked for it and why, in a line or two, quoted where you can.
>
> ### <one heading per change> — `<file(s)>`
> - What changed, before → after where it's short. Name the rule or file,
>   not "updated wording".
>
> <Patch | Minor | Major>: one line on why that's the right bump.
> ```
>
> Then bump `package.json` and the **Version** line at the top of `README.md` to match.
> If one rule landed in several files, list every file. Versioning rules:
> `CONTRIBUTING.md` → Versioning.

## 2026-12-26 — The logo on a brand guidelines slide moves off the photo (v3.5.1 → v3.5.2)

The logo check for v3.5.1 found one more slide. Takeo Apitzsch, shown the slide before and after: "Move the logo".

### No logo on a busy photo — `slides/Hoffman Brand Guidelines.html`, `slides/Hoffman Brand Guidelines-print.html`
- Slide 56 (A photo that argues, not decorates): the navy + lime logo sat on the photo, without the navy overlay that the rule asks for. It now sits on the light half, in line with the headline, at the same size.

Patch: one slide follows a rule that already existed.

## 2026-12-26 — Three brand guidelines slides carry the right logo (v3.5.0 → v3.5.1)

The check of v3.5.0 found three slides that broke the deck's own logo rule. Takeo Apitzsch, asked whether to correct them: "Correct the logos".

### The logo follows the ground — `slides/Hoffman Brand Guidelines.html`, `slides/Hoffman Brand Guidelines-print.html`
- Slide 14 (Part 03, Color) and slide 41 (Decks are code now) are lime: navy + lime logo → navy logo.
- Slide 15 (Primary palette): the logo sits on the navy panel, where the navy name could not be read: navy + lime logo → white + lime logo. The two panels have more space at the bottom, so that the text keeps clear of the logo.

Patch: three slides follow a rule that already existed.

## 2026-12-26 — Four rules read the same in every guide (v3.4.1 → v3.5.0)

A ten-slide test deck, built only from the guides, met four places where one guide said one thing and another guide or the template said something else. Takeo Apitzsch, asked whether to fix them: "Fix the guides".

### The closing slide follows its template — `AGENTS.md` (Sections 1, 11, 17), `CHECKLIST.md`, `DESIGN.md`, `LAYOUTS.md`, `README.md`, `SKILL.md`, `templates/powerpoint/layout-manifest.json`, `templates/brand-tour/BrandTour.dc.html`, `slides/Hoffman Brand Guidelines.html`, `slides/Hoffman Brand Guidelines-print.html`
- The guides asked for one giant word at ~240px. The L30 sample (120px), its PowerPoint layout (62pt) and its contract (statement size, up to six words) show a short line. Now: a closing line of up to about six words at 120–132px (60–66pt), then the contact and the logo.
- A closing of one or two words may still go up to ~240px, and the animated brand mark keeps its size, so finished decks stay right.
- ~240px and up is the giant word on L45, the punchline.

### On navy, the white logo or the white + lime logo — `AGENTS.md` (Section 7), `CHECKLIST.md` (two places), `DESIGN.md`, `PROMPTS.md`, `POWERPOINT.md`, `docs/portable-brand-brief-social.md`, `assets/asset-manifest.json`, `templates/powerpoint/layout-manifest.json`, the brand tour (screens 6 and 9), both brand guidelines files (slide 10)
- Some guides allowed only the white logo on navy, while `README.md` and the deck template allow or use white + lime too, and `POWERPOINT.md` and `assets/asset-manifest.json` allowed it with a condition. Both are now allowed on navy in every guide. Purple, teal and lavender still take the white logo only.
- The brand guidelines slide listed cyan with the dark colours. Cyan takes the navy logo, as it does everywhere else.
- `assets/asset-manifest.json` left the logo on lavender open. It is the white one, as in every guide: 3.07:1 is enough for a logo. The tour put the navy + lime logo there, and says white now.
- The PowerPoint contract of L32 asked for white + lime on any ground. It now says that the logo follows the ground.

### A web page keeps fixed colour shares — `INTAKE.md`, `LLM_ENTRYPOINT.md`, `DESIGN.md`, `README.md`, both brand guidelines files (slide 20)
- `INTAKE.md` told every job to change colour by section, landing pages included. The default now depends on the medium: decks and documents change colour by section, a web page keeps navy 30%, lime 30% and about 10% for each of the other four, a social tile takes one surface and one accent, and an app screen stays navy-led.
- `LLM_ENTRYPOINT.md` names the shares in its website part. The brand guidelines slide gave them for "any layout"; it now says web page, and that decks move through the whole palette.
- `DESIGN.md` and `README.md` said that lime is only for short bursts, and `DESIGN.md` that all six colours should not be on one page, so nobody could reach the shares. Both now say: one secondary leads each section, and lime can fill a whole section, with navy type.

### This repository is the only master — `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `HANDOVER.md`
- Removed: "The system lives in two places, the Claude Design master and this repo, and a change is done when both carry it." It has been untrue since the handover (v3.0.0). The promise that a compiler checks generated files "at the next master sync" is gone too.
- `README.md` no longer says that the repository has no validator, or that a compiler checks changes later. It names `node tools/check_repo.js`, which does the checking now.
- `CONTRIBUTING.md`: for a new card or template, `_ds_manifest.json` stays as it is. It used to say that the master rebuilds that file.
- `HANDOVER.md`: the heading "Two masters, one truth" is now "One master: this repository".

`Hoffman Brand Tour.html` is rebuilt from its template.

Minor: rules are clarified and one is widened. Nothing that was on-brand before breaks.

## 2026-12-25 — Claude Code starts from the short guide (v3.4.0 → v3.4.1)

Takeo Apitzsch, asked whether `CLAUDE.md` may change so that Claude Code starts from the shorter guide: "Update CLAUDE.md". Asked whether any of the 49 house photos are real: "All are AI-made", so their label stays.

### `CLAUDE.md`
- To build something, Claude Code reads `LLM_ENTRYPOINT.md` first, and then only what the row for the job names. It used to read `AGENTS.md`, `README.md`, `DESIGN.md` and `POWER-DESIGN-PRINCIPLES.md` every time, about 190 KB.
- It works in a copy of the start file, and saves finished work and client material outside this public repository.
- Changing the system itself has its own steps: read `CONTRIBUTING.md`, search every file for the old value, change the three version lines together, and tell the owner before a visible change goes live.
- The list of files not to edit by hand now includes `templates/*/support.js`, the PowerPoint files, the standalone brand tour and the README banner, each with the script that builds it.
- `AGENTS.md` still wins where files disagree. The confidentiality rule has not changed.

Patch: a reading order; no rule, token, component or template changed.

## 2026-12-25 — Clearer start, corrected samples, Asian languages, honest photos, automatic checks (v3.3.1 → v3.4.0)

Takeo Apitzsch: "Is there anything else we could improve?" A review found faults in five areas. Shown the list, he answered: "Ok do it."

### What an assistant reads first — `LLM_ENTRYPOINT.md`, `AGENTS.md`, `SKILL.md`, `INTAKE.md`, `README.md`, `DESIGN.md`
- `LLM_ENTRYPOINT.md` Section 2 is now one table: each colour with its code, its CSS names, the type that passes on it and the logo to use. Below it are the rules for corners, gradients, shadows, type and marks. The deck samples that differ are named.
- The short deck has a class for each colour. A web deck keeps loading from the live site, so the guide says to send a PDF as well.
- The row for the job in `LLM_ENTRYPOINT.md` Section 1 decides what to read. The reading lists in `AGENTS.md` are gone; it still wins where files disagree. The notes on how emoji are stored moved to `assets/emoji/README.md`.
- `colors_and_type.css`: `--tha-lavender` and `--tha-cyan` work. They used to give a white slide. `--tha-violet` and `--tha-aqua` stay.

### Samples — `templates/deck/Deck.dc.html`, `templates/social-tile/SocialTile.dc.html`, `templates/one-pager/OnePager.dc.html`, `LAYOUTS.md`
- Every deck layout meets the type floors: titles 64px or more, body 30px or more. L10, L24 and L52 to L57 keep their sizes on purpose.
- Picture slots keep their padding inside their own size, so photos no longer overlap. With `is-filled`, a picture fills the slot, as an `<img>` or as a background.
- The lime highlight no longer cuts the line above it (tile 01, L29, L58). The L41 ring draws its own percentage. L52, L55 and L57 no longer collide. L03 uses icons, the L30 line is faded, and the L46 headline is lime.
- L41 holds sample figures, marked as such. L16, L29, tile 07 and the one-pager say "Full Name" in place of a person. The PowerPoint sample chart matches L41.
- The guidelines deck and the website sample said seven offices. They now say sixteen.

### Other languages — `colors_and_type.css`, `POWERPOINT.md`, `templates/powerpoint/*`, `fonts/README.md`
- `<html lang="ja|ko|zh-Hant|zh-Hans|th|vi">` switches the fonts, headline line height, letter spacing and Korean line breaks. The emphasised word stays upright in the headline's weight, because these scripts have no italic. Thai is Noto Sans Thai. Vietnamese is Noto Sans throughout, italic included.
- The Google Fonts list asks for weight ranges, which cuts it from about 500 KB to 150 KB.
- The script in `POWERPOINT.md` has a `LANG` setting. Titles used to come out thin in these languages. The PowerPoint theme names their fonts. English output is unchanged.

### Photographs — `assets/photography/README.md`, `IMAGERY.md`, `CHECKLIST.md`, `ANTI_PATTERNS.md`, `slides/Hoffman Brand Guidelines*.html`, `templates/brand-tour/BrandTour.dc.html`
- The 49 house photos are AI-generated, and the guides, the guidelines deck and the brand tour now say so: for mood only, never shown as our team, our office, an event or a client.
- House photos come before a placeholder. The advice to take a stock photo from Unsplash is gone.

### Checks — `tools/check_repo.js`, `.github/workflows/check.yml`, `.gitignore`, `tools/title_check.js`, `tools/title_check.py`, `tools/tile_count.js`, `tools/sync_bundle.js`, `CONTRIBUTING.md`, `HANDOVER.md`
- New `tools/check_repo.js`, which GitHub runs on every change: private files, links and live addresses, the version, the bundle, the counts, page language, and whether the main pages open. On Mondays it also tests the live site.
- `.gitignore` leaves out `references/`, office files, PDF, CSV, archives and password files, apart from the two PowerPoint templates.
- `title_check.py` reported PASS without measuring a heading. It now fails when it finds none. Both title checks know the language fonts and one-pagers. `tile_count.js` counts Japanese, Chinese and Thai, and fails text that passes the tile edge.
- `sync_bundle.js` names the file and line of an error, and works with Windows line endings.

Minor: new languages, a new tool and a new check. No colour, component or layout code was removed, and English pages look the same apart from the samples above.

## 2026-12-24 — Every template shows hello@hoffman.com and hoffman.com (v3.3.0 → v3.3.1)

The deck and the one-pager gave a different address from the website and the brand tour. Asked which to show, Takeo Apitzsch chose: "Use hoffman.com".

### One contact address — `templates/deck/Deck.dc.html`, `templates/one-pager/OnePager.dc.html`, `LLM_ENTRYPOINT.md`
- Deck closing slide and all three one-pager footers: `hello@hoffman.agency` → `hello@hoffman.com`, and `thehoffmanagency.com` → `hoffman.com`.
- `LLM_ENTRYPOINT.md`: assistants keep these details unless the person gives others. It told them to ask every time.

Patch: a correction to sample text; no rule, token or component changed.

## 2026-12-24 — The repository link alone is enough to build decks, websites and PowerPoint (v3.2.0 → v3.3.0)

Takeo Apitzsch: "The way we use it is to reference the git link in ChatGPT or Claude to build decks and designs and websites." Then: "Fix the link problems." Test builds that had only the link came out blank, in the wrong type, or stuck on an export step only Claude Design has.

### Where an assistant starts — `README.md`, `LLM_ENTRYPOINT.md`, `AGENTS.md`, `SKILL.md`
- The first line of the README sends AI assistants to `LLM_ENTRYPOINT.md`. It used to say "Start at `HANDOVER.md`", which is for maintainers.
- New section in `LLM_ENTRYPOINT.md`, "If You Only Have The Link": the public addresses, what to change in a deck or website before delivering it, and a short deck to start from. The `git` steps are now marked as being for clones only.

### Files that work on their own — `templates/{deck,one-pager,social-tile}/*.dc.html`, `ui_kits/{website,app}/index.html`
- Saved without the repository beside them, these five pages load styles, scripts, fonts and logos from the live site. They used to be blank or unstyled. Inside the repository nothing changes.
- On the two UI-kit pages saved alone, `#section` links stay on the page, and a link such as `contact.html` opens your page beside it.
- `ui_kits/website/index.html` opened with a `#section` address goes to that section, and in-page links stop below the sticky bar.
- `ui_kits/website/index.html` picks `Button`, `Eyebrow` and `Em` from the bundle, because pasted sections use them.

### Decks — `slides/deck-stage.js`, `templates/{deck,social-tile}/deck-stage.js`, `templates/deck/Deck.dc.html`
- Served over the web, a deck opened with an empty first slide until someone pressed a key. It now opens on its first slide.
- Reloading a deck, or opening it with a slide number such as `#12`, goes to that slide. `Deck.dc.html` always went back to the first.
- The cover's "Hold Space to inflate" works again; Space used to skip the cover.
- The deck loads the current emoji script first, so newspaper, camera and six other emoji no longer go missing.

### One-pager and tiles — `templates/one-pager/OnePager.dc.html`, `templates/social-tile/SocialTile.dc.html`
- One-pager: "Our secret sauces" and the "worth quoting" highlight are lime. They were purple on navy and navy on purple, too dark to read.
- One-pager: the case study fits one printed sheet (its picture slot is square now), and the office count reads 16, as in the rest of the system.
- The pull quote and carousel cover use the one-colour white logo, as the logo rules ask on teal and purple.

### Bundle — `tools/sync_bundle.js`, `_ds_bundle.js`, `assets/emoji/fluent-emoji.js`
- The sync tool now also rebuilds the emoji, deck-stage and image-slot scripts in the bundle. The bundled emoji list was eight names behind its source.
- With no connection, an emoji tries each fallback once and then hides. It used to alternate between two addresses forever.

### Type and website — `colors_and_type.css`, `ui_kits/website/Nav.jsx`, `DESIGN.md`, `fonts/README.md`
- `<em>` is Libre Baskerville inside `<body class="tha">` too. It was so only inside `.tha-scope`, although the documents promised both.
- The Hero headline wraps, and gets smaller on phones so that a long word fits. It was locked to one line, so a new headline ran under the picture.
- The phone menu follows its own spacing instead of the desktop one.

### PowerPoint — `templates/powerpoint/Hoffman.pptx` (new), `POWERPOINT.md`, `tools/build_powerpoint_template.py`
- `Hoffman.pptx` is the template saved as a presentation, because python-pptx refuses to open a `.potx`. The build script writes both.
- Section 1 now says which file to use where, with a tested script for filling the layouts, adding a chart in brand colours and giving a table a navy header. Exporting the HTML deck is marked as Claude Design only.
- `potx-index.json`: title word caps match the layout contracts (they all said 8), and photo prompts ask for a neutral white balance instead of a "warm grade".

### Photos and smaller corrections — `assets/photography/README.md` (new) and others
- All 49 house photos are listed with what they show and their size.
- `INTAKE.md`, `AGENTS.md` and `CHECKLIST.md`: loading the stylesheet and bundle applies to HTML, not to a `.pptx`.
- `AGENTS.md`, `LAYOUTS.md`, `PROMPTS.md`, `DESIGN.md` and two `preview/` pages: the emoji examples ask for the 3D style the rules call the default.
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `HANDOVER.md`: what `sync_bundle.js` rebuilds, and the four Python scripts.
- `CONTRIBUTING.md`: where the live address is written, for the day the repository moves.

Minor: new files and new behaviour for pages opened away from the repository; existing work is unaffected.

## 2026-12-23 — Components work by keyboard and on phones, and the rules agree with each other (v3.1.3 → v3.2.0)

Takeo Apitzsch asked for a review of the design system, then: "Yes fix it and push to main." The review found components that broke under real use, seven annotation marks that could not be recoloured, and rules that gave two answers to one question.

### App components — `ui_kits/app/AppUI.jsx`, `ui_kits/app/COMPONENTS.md`, `ui_kits/app/index.html`
- Fields: every field has its own id, so repeated or non-Latin labels no longer share one. Errors mark the field invalid and are announced. Empty-string options in `SelectField` and `RadioGroup` work. Inputs no longer overflow their column.
- `Modal` and `Drawer`: typing in a field no longer moves focus on every keystroke; a tall one scrolls inside itself; focus is trapped, and returns to the button that opened it. With one open over the other, Tab and Escape belong to the top one.
- `Menu`, `MobileMenu` and `Popover` close on Escape, on an outside press and when focus leaves, and stay whole inside the window, including from inside a scrolling `Modal` or `Drawer`. The two menus take arrow keys. `Tooltip` closes on Escape and is linked to its trigger.
- `Tabs`: arrow keys, Home and End; new `id` and `label` props tie each tab to its panel. The active tab is marked in navy with a lime edge, not lime alone (1.3:1 on paper).
- `SliderField` and `RadioGroup` work uncontrolled (`defaultValue`). `ProgressBar` takes `aria-label`, and its fill is navy, not lime on grey. `AppButton` takes `className`.
- Helper text, prefixes and divider labels moved from `--fg-3` to `--fg-2` for contrast. Control borders moved to navy-400 (3:1).

### Website components — `ui_kits/website/*.jsx`, `ui_kits/website/README.md`, `ui_kits/website/index.html`
- `Services`, `CTABand`, `Footer`, `PaletteStrip` and `StatsStrip` reflow on tablets and phones: no sideways scroll from 320px up.
- `PaletteStrip` draws its 30/30/10/10/10/10 split to scale, on desktop and in the phone column. Between about 900 and 1200px the Lavender label needs a little more than its 10%.
- `Button` passes extra props through. `Nav` works without `onNavigate`. Tags in `CaseStudyGrid` wrap and pass contrast.
- `StorylineDivider` (still deprecated) draws the navy-and-lime mark; the old dark version was navy on navy.

### Stylesheet — `colors_and_type.css`
- Hover and press states from `README.md` are now real, as `.tha-btn` classes. Link hover keeps purple text and turns the underline lavender: lavender text is under 3.1:1 on every light ground.
- One focus ring for every control, navy by default; a dark section sets `--focus-ring` to lime. `border-box` sizing and reduced motion now ship too. All three apply only inside `body.tha` or `.tha-scope`.
- `.tha-theme-white`: `--border-2` and `--border-3` swap values, so the frame is again stronger than the inner hairline (stone-300 and stone-200).
- `.tha-chip` works on its own as the ghost chip.
- The base type rules in `.tha-scope` (`h1`–`h4`, `p`, `a`, `em`, `code`, `blockquote`) no longer outrank a class, so `.tha-display-1` on an `h1`, or your own class, now applies.

### The component bundle can be rebuilt — `tools/sync_bundle.js`, `_ds_bundle.js`, `CONTRIBUTING.md`, `HANDOVER.md`, `AGENTS.md`, `README.md`
- New: `node tools/sync_bundle.js` compiles `ui_kits/**/*.jsx` with the Babel already in `vendor/` and replaces that part of `_ds_bundle.js`. `--check` reports drift and changes nothing.
- `_ds_bundle.js` was rebuilt with it: a mechanical sync from source. Everything before the components is untouched, and the `sourceHashes` in its header still describe the last compiler run.

### Generated manifest — `_ds_manifest.json`
- Mechanical sync of three stale token values from `colors_and_type.css`: `--tha-lime-600` (`#A7BC00` → `#687600`) and the two white-theme borders.

### Annotation marks — `assets/annotations/`
- `accent-01`, `accent-09`, `accent-10`, `accent-11`, `arrow-10`, `arrow-11` and `circle-13` had fixed stroke colours. All 76 marks now take `currentColor`, as `README.md` says. The copies inside `Hoffman Brand Tour.html` match.

### The PowerPoint template — `tools/build_powerpoint_template.py`, `templates/powerpoint/Hoffman.potx`, `Hoffman-layouts.jpg`
- "Complexity in. Clarity out." → "Complexity out. Clarity in." on both cover examples; template rebuilt.
- `L08 Statement + image · paper` sets its title at 62pt, like the other two L08 layouts (was 50pt). The three changed thumbnails are replaced on the contact sheet. Nothing else moved.

### Rules that disagreed — `README.md`, `DESIGN.md`, `AGENTS.md`, `LAYOUTS.md`, `CHECKLIST.md`, `PROMPTS.md`, `SKILL.md`, `ANTI_PATTERNS.md`, `docs/portable-brand-brief-social.md`, `assets/asset-manifest.json`, `preview/brand-storyline.html`, `preview/components-chips.html`, `preview/components-forms.html`, `slides/Hoffman Brand Guidelines.html`, `slides/Hoffman Brand Guidelines-print.html`, `templates/deck/Deck.dc.html`, `templates/brand-tour/BrandTour.dc.html`, `Hoffman Brand Tour.html`, `templates/powerpoint/layout-manifest.json`, `assets/readme/hero.svg`, `index.html`, `CLAUDE.md`
- Lavender is a surface for navy type (4.58:1); white on it is large and bold only (3.07:1). `LAYOUTS.md` had it as a dark surface.
- The boxed Storyline is a navy square with a lime line, and `storyline-navy-white.svg` has a see-through line, not a white box. Six files said otherwise.
- Logo minimum: 24px and 32px **tall**. The manifest said wide. Its clear space is now the cap height of the "H" it already named (0.385 of the height, measured; was 0.25).
- Series marker: JetBrains Mono, `Name · n/N`, as `AGENTS.md` Section 20. The checklist asked for a bare 48pt Poppins number.
- L08 is set at the statement size, 120–132px (was 72–100px), in the rule, the deck template and the PowerPoint template. Image overlays are 75% whenever small or lime type sits on them, and the L27 and L48 slides, the guidelines decks and the Brand Tour now follow that. One mark per social tile (was "1–2" in one place).
- Captions are Poppins 500, matching `--caption`; `README.md` had them in mono. `display-1` weight, line height and tracking, mono weight and the pill radius in `DESIGN.md` match the stylesheet.
- Layout count is 56 everywhere (was 48 or 54 in eleven places, three of them in the README banner).
- Focus on a field is the 2px ring in `DESIGN.md` (it described a 1.5px border), the forms preview and the Brand Tour, where the email field showed none.
- `README.md` gains a Focus states section.

Minor: a new tool, new props and new states. No token or component was removed. Expect small visual changes: white-theme borders, link and button hover, the focus ring, control borders, helper text, the active tab, the `ProgressBar` fill and the overlays on L27 and L48.

## 2026-12-06 — Documentation housekeeping (v3.1.0 → v3.1.3)

Documentation wording only. No change to tokens, layouts, templates, tools or rules.

Patch: documentation only.

## 2026-12-02 — A PowerPoint template ships, built from the system's own specification (v3.0.4 → v3.1.0)

Takeo Apitzsch builds decks inside PowerPoint with the Claude add-in, and restyles existing decks there. An add-in builds from the open file's theme and layouts, and the system had the specification for a template (`POWERPOINT.md` Section 2, the two manifests) but no file. A blank deck with Office defaults is where the brand drifted.

### The template — `templates/powerpoint/Hoffman.potx`, `potx-index.json`, `Hoffman-layouts.jpg`, `media/`
- Theme colours and fonts exactly as the `POWERPOINT.md` Section 2 table; slide size 13.333in × 7.5in.
- One master and 38 named layouts covering 20 of the 56 codes: the eleven in `coreForKnowledgeWorkers` (L01, L02, L03, L08, L19, L28, L30, L35, L37, L46, L47), plus L09, L11, L24, L27, L29, L32, L45, L58 and L59, with surface variants (five section colours, light and dark splits, stats and numbered points), and three uncoded utilities.
- Placeholders sit at the slide type tiers, at most three sizes per layout; display type is set in Poppins ExtraBold and SemiBold as real weights. Text boxes do not shrink to fit.
- Logos: the horizontal wordmark at 240px wide, height derived from the manifest ratio, variant by surface. The full-strength Storyline is on the navy cover; the navy closing carries it faded to 12%, with a full-strength variant for decks whose cover does not use it.
- Each layout has an example slide, including mixed-font headlines with authored line breaks, a native chart and a native table. Emoji are the embedded 3D PNGs from `assets/emoji/3d/`.
- `media/` holds PNG renders of the approved logo and Storyline SVGs, which the template embeds.

### The builder — `tools/build_powerpoint_template.py`, `tools/requirements.txt`
- Generates the template from one layout specification. The package needs only the Python standard library; the example slides need `python-pptx`.

### Docs — `POWERPOINT.md`, `README.md`, `CONTRIBUTING.md`
- `POWERPOINT.md` Section 1 gains "Inside PowerPoint — open the shipped template": when to use it, how to restyle an existing deck with it, and what it does not cover. Paths A and B are unchanged.
- `README.md` file map and `CONTRIBUTING.md` describe the template and how to rebuild it.

### Checked
- The package passes an OOXML schema validator. Every example slide was rendered with LibreOffice with Poppins (including ExtraBold) and Libre Baskerville Italic installed, and inspected.
- Not yet opened in PowerPoint itself. Do that before relying on it, and run the hard checks in `POWERPOINT.md` Section 9.

Minor: a new template and tool; no rule changes.

## 2026-12-02 — The colour-pairing example passes its own rule (v3.0.2 → v3.0.4)

Found in a review of the rules: the docs' own example of an allowed pairing failed the contrast rule stated in the same sentence.

### The cross-pair example — `README.md`, `CHECKLIST.md`, `SKILL.md`
- "Lavender on teal" was the example of an allowed cross-pair combination. It measures 2.3:1, below the 3:1 the same sentence requires for large type. The example is now cyan on purple (7.9:1) and lime on teal (5.3:1).

Patch: a corrected example; no rule changes.

## 2026-11-19 — Every link points at the new Pages address (v3.0.0 → v3.0.2)

GitHub Pages now serves from `thehoffmanagency.github.io/hoffman-agency-design-system`, and Pages does not redirect, so every link to the old `neekchan.github.io` address had started returning 404: the gallery, the brand guidelines, the Brand Tour, the Brand Mark Studio and every preview card in the README.

### Links — `README.md`, `AGENTS.md`, `IMAGERY.md`, `CHANGELOG.md`
- All 41 links to the old Pages address now use the new one. The 33 distinct URLs were each fetched after the change: all return 200.
- A once-over of the rest: every relative link and image path in the 73 Markdown and HTML files resolves; the 53 external URLs answer, except two CDN folder prefixes that the emoji runtime appends filenames to (real emoji under both load).

Patch: links only.

## 2026-11-05 — 3.0: the standalone Brand Tour boots (v2.26.2 → v3.0.0)

### The standalone Brand Tour renders — `Hoffman Brand Tour.html`, `templates/brand-tour/export_standalone.py`
- Every export since the first (v2.18.1) showed a slice of runtime source on the boot screen. Cause: the dc-runtime finds its template with a regex for the `<x-dc>` open tag over the page source, and in the standalone the inlined runtime's own error string (`has no <x-dc> block`) matched first, so the "template" became the rest of the runtime. The literal is now split in the inlined copy; the exporter's docstring records both rules (this one and the v2.26.2 script-placement rule) and the donor carries them forward. Rendered over `file://` and `http://`: the boot screen, the dock, no console errors.

### Why 3.0
- Nothing on-brand breaks. The major bump marks a change in how the system is kept: the repository is the master from here, the generated files are frozen (there is no compiler in this repository, and standalone Claude Design closes on 14 December 2026), and the system renders and checks on any machine with nothing installed.

## 2026-11-05 — The system renders and checks with nothing installed (v2.26.0 → v2.26.2)

Nic, 5 November 2026: the v2.26.0 render check could not run `title_check.py` because this Mac has no Playwright, and whoever clones the repo next will not have it either. Make the check portable, then audit the whole system for anything else that needs an install, a network or one person's machine, and fix it before the handover.

### Renders offline — `vendor/` (new), `templates/*/support.js`, `Hoffman Brand Tour.html`, `ui_kits/*/index.html`
- React 18.3.1, ReactDOM 18.3.1 and Babel standalone 7.29.0 are vendored in `vendor/` (hashes match the pinned SRI values, `vendor/README.md`). Every template loader and both UI-kit pages try the local copy first and the pinned unpkg build second, so a clone renders with no network; a page copied out on its own still works online. Recorded in each `support.js` header as the one mechanical repair on a frozen file.
- The four hotlinked Unsplash photos in `CaseStudyGrid.jsx` and `_ds_bundle.js` are replaced with the system's own photography. The bundle's inlined emoji runtime is re-pinned to the same commits as `assets/emoji/fluent-emoji.js` (it pointed at `@main`/`@master`).
- `BrandTour.dc.html` now loads `ds-base.js` as its comment always claimed; the one-pager drops a duplicate Google Fonts link; the UI-kit pages drop their Google Fonts preconnects.
- In the standalone `Hoffman Brand Tour.html`, the inlined emoji runtime is moved out of `<x-dc>` into the head and refreshed to the current `assets/emoji/fluent-emoji.js`. Inside the template body the dc-runtime rewrote its identifiers (`thisScript` became `sc-camel-this-script`) and the page threw a SyntaxError on load, in every export since the first one. The exporter's docstring records the rule. Known issue at this version, fixed in v3.0.0: the standalone still rendered a slice of the dc-runtime source as visible text on the first screen.

### Helper scripts run on any machine — `templates/brand-tour/export_standalone.py`, `assets/readme/build-hero.py`, `tools/title_check.py`, `tools/requirements.txt`
- Chrome or Edge is found on PATH or in the usual Mac and Windows install spots instead of one hard-coded Mac path; `file://` URLs are built with `as_uri()`; every read and write is UTF-8; the run lines say `python3` (or `py` on Windows) instead of one machine's interpreter. `requirements.txt` lists Pillow and fontTools alongside Playwright and says which script needs which.
- `.impeccable/` joins `.gitignore` (it held one machine's cache paths).

### Said plainly in the docs — `README.md`, `CONTRIBUTING.md`, `AGENTS.md`, `HANDOVER.md`
- There is no compiler: `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` and `support.js` are frozen artifacts with their sources in the repo. `references/`, `source-decks/` and `uploads/` are marked master-only in the README file map. `HANDOVER.md` gains "What runs where".

### `tools/title_check.js` (new), `tools/title_check.py`, `tools/requirements.txt` (new)
- The check now lives in a browser script on the `tile_count.js` pattern: paste into any browser's console and run `titleCheck()`, or load with `data-auto` under headless Chrome and read `<pre id="title-check-out">`. No Python, no install. It measures every slide, shown or hidden, and reports fallback fonts so a wrong-font render cannot pass.
- `title_check.py` becomes the CI runner: it loads the same `.js` (one source), fails on self-wraps and on fallback fonts, and when Playwright is missing prints the install line and the no-install alternative instead of a traceback. The pin is in `tools/requirements.txt`.

### Pointers — `AGENTS.md` Section 2.5, `CHECKLIST.md`, `README.md`, `POWERPOINT.md`, `HANDOVER.md`
- Every reference names the browser script first and the Python runner as the CI option.

Patch: tooling and documentation; no rule changes.

## 2026-11-03 — The numbered step becomes the default content slide, with a purple pause and the pitch questions (v2.25.2 → v2.26.0)

Source: the Global RFP process deck (The Hoffman Agency, Creative Teams US, October 2026), which lays out an eleven-step method one step per slide. Nic's ruling, 3 November 2026: strip the process, keep the slide; the numbered step should surface on most decks, so it is the new default content slide. The process itself stays with the agency; the repo is public.

### Two layouts — `LAYOUTS.md`, `templates/deck/Deck.dc.html`, `templates/powerpoint/layout-manifest.json`
- **L58 · Numbered step**, the default content slide: navy rail with one lime numeral, heading written as the step, ≤5 bullets as proof, tick-mark sub-bullets where the reader could tick. Short form (heading plus one lime italic word) is the Presenter rendering. New category "Steps & principles" in Part 3; two rows at the top of the Part 2 router; L48 re-described as the photo-led alternative.
- **L59 · Principles pause**: purple flood, white type, a heading that recurs word for word, 4–6 principles. At most three per deck, never two in a row.
- Example slides 54 and 55 in the deck template, wearing both modes (L58 shows bullets in Document, heading only in Presenter). Closing renumbered to 56. Two manifest contracts; the description counts 56 layouts.

### Rules — `AGENTS.md`, `CHECKLIST.md`
- Section 21: L58 is the default content slide; what the heading, numeral, bullets and short form each do; L59 for the pause.
- Section 22: nothing AI-generated leaves unreviewed. The agency's wording, quoted; the delivery report ends with `Reviewed by: ______ before sharing`. Mirrored as a Decks & documents line in the checklist.
- Layout counts read 56 (L01–L59) in Sections 7, 12 and the status line; `README.md`, `SKILL.md`, `POWERPOINT.md` match.

### Soundcheck — `SOUNDCHECK.md`
- Principle 5 gains the six questions a pitch must survive (differentiate; what rivals will also say; the brief's priorities; its decision criteria; what the prospect did not know; creative and executable), read against the title spine, with the L59 pointer.

Minor: two new layouts and two new rules; nothing existing fails.

## 2026-10-12 — The guidelines count sixteen markets and the Brand Tour catches up with the colour rules (v2.25.1 → v2.25.2)

Nicolas Chan approved the outstanding market-count and Brand Tour fixes on 12 October 2026.

### Market wording — `slides/Hoffman Brand Guidelines.html`, `slides/Hoffman Brand Guidelines-print.html`
- Slide 50g says sixteen markets, replacing ten in both screen and print copies; its heading counts forty-nine photographs, matching the library.

### Brand Tour — `templates/brand-tour/BrandTour.dc.html`, `Hoffman Brand Tour.html`
- Stamp selection, checked-card borders and checked-text decoration use the canonical lime-600 `#687600`, replacing `#A7BC00`.
- The Imagery home tile uses the documented flat 62% navy overlay (`#182D43`) in place of its vertical gradient.
- The standalone tour is regenerated from the corrected source.

### Soundcheck — `SOUNDCHECK.md`
- Principle 4 (write for the ear) gains the whole-deck register: conversational prose by default, bullets only for scannable lists, one bold point per page against the graphic, no quips or "not X, not Y, but Z" balances. Nic's own edited pages set the register (Nic, 16 October 2026).

Patch: fixes existing copy and token drift; no new layouts or illustration decision.

## 2026-10-10 — "Three media" now reads the same in every file (v2.25.0 → v2.25.1)

Found while checking the Claude Design master before mirroring v2.25.0 to it: four places still described social as part of the web posture.

### Medium wording — `DESIGN.md`, `POWER-DESIGN-PRINCIPLES.md`, `README.md`
- `DESIGN.md` → Colors: the 30/30/10 split is **web**; a new **Social** bullet says one surface plus one accent per tile. Layout header: "web / screen / social only" → "web / screen only", with a pointer to `AGENTS.md` Section 20. "Both media" → "every medium" (two places).
- `POWER-DESIGN-PRINCIPLES.md`, rules 12 and its override note: the 30/30/10 split is web; social takes one surface plus one accent per tile.
- `README.md`: "shared across both media" → "all three media".

Patch: wording brought in line with v2.25.0; no rule changes.

## 2026-10-10 — Social becomes its own medium, with a per-tile budget that stops the stuffed "AI slop" tile (v2.24.0 → v2.25.0)

Nicolas Chan, after an awards carousel generated in ChatGPT from a long brief came back looking *"obviously AI"*: *"AI is stuffing too much into the graphics."* Measured off the image, every tile carried 13–20 elements, 31–45 words and six to eight type sizes, two claims nobody had made ("First Time" pills) and one dropped headline. Three causes, in order: the prompt linked this repo, which a chat image model never opens; it asked the model to set every word, the opposite of this system's first prompting rule; and it listed about sixteen devices per tile, limited only by adjectives ("restrained", "subtle", "minimal"). Nothing in the system set numbers for social, and its loudest doctrine (fill the frame, imagery and emoji by default) was written for slides. Nic: *"finish implementing this."*

### Social is a third medium — `AGENTS.md` Section 0 and new Section 20
- Section 0 now names three media: web, slides and **social**. Social takes `DESIGN.md` for colour, fonts, emphasis, the Storyline, annotations and voice, and Section 20 for density. A new paragraph says social **inverts** the slide rules: none of fill the frame, imagery by default, an emoji on every beat or the whole palette carries onto a tile.
- **Section 20, "Social tiles and carousels — subtract, don't fill".** Per tile: 1 idea · ≤4 content elements · ≤15 words (the Presenter-slide cap; a figure is one word; chrome, list markers and attributions excluded) · ≤3 type sizes + 1 hero, floor 22px at 1080 · ≤1 mark · 1 surface + 1 accent · lists ≤4 items of ≤4 words · ≥40% quiet · chrome is the series marker, plus the logo on cover and closing only.
- Also in Section 20: extra content becomes another tile, and each claim lives on one tile. A concept's furniture (a masthead, an issue number) rides in the series marker, one device per tile. There are two production paths: **A, build** (the default; an image model makes imagery only) and **B, one-shot** (the budget prompt, exact copy quoted, every generated word read back). The brief is a ledger, and it gets counted.
- The orientation's read-by-task list gives social its own route, and the medium count reads three throughout.

### The count test — new `tools/tile_count.js`
- A dependency-free browser script: paste it into devtools, or add it with `data-auto` and run headless Chrome `--dump-dom`. It reports, per tile, elements, words, type sizes, marks, accent colours and the quiet share, against the budget. `data-chrome`, `data-marker` and `data-source` tell it what not to count as copy.

### The gate — `CHECKLIST.md`
- Content integrity (HARD) gains **"Generated type matches the brief, word for word"**: a word an image model added, dropped or changed is a FAIL, not a typo.
- New **Social tiles & carousels** section (LOCKS), ten checks mirroring the budget.
- Annotations: 1 mark on a social tile. Colour: one surface + one accent per tile; the 30/30/10 split is now web only.
- The delivery report gains a **COUNT** line for social, filled from `tile_count.js`.

### Prompts and briefs — `PROMPTS.md`, `INTAKE.md`, `docs/portable-brand-brief-social.md`
- `PROMPTS.md` → Social tile is rewritten as two paths. **A** is an imagery-only prompt. **B** is a one-tile, one-generation prompt that carries the budget as absolute numbers, the exact copy and a NEVER list (mastheads, rules, issue numbers, pills, clippings, textures, swooshes). A filled example follows, plus the read-back step. Never paste a repo link as the brief.
- `INTAKE.md` Q1: a social carousel is briefed as a **per-tile ledger** (surface · idea · hero · emphasis · the one mark · exact copy · word count). Device lists don't go in it.
- The portable social brief is now paste-anywhere (Lovart, ChatGPT, Gemini). It leads with the budget table, drops to 1 mark per tile, adds the inventory bans, and fixes recipe A's lime underline under a lime word, which made the mark vanish.
- The series marker is set in **white at 85%**: at 70% it measured 4.24:1 on teal, a contrast fail.

### The template obeys its own rule — `templates/social-tile/SocialTile.dc.html`
- All ten tiles measured inside the budget (before: five over on words, one over on elements). Copy tightened on Announcement, Listicle and Question. List markers and attributions are tagged `data-marker` / `data-source`. The header comment states the medium and the budget.
- **Brand cover:** the Storyline line was floated as a 420px object, which the Storyline rules ban. It is now the faded field version, edge-locked at full height behind the type.

### Routing — `LLM_ENTRYPOINT.md`, `SKILL.md`, `README.md`, `DESIGN.md`, `ANTI_PATTERNS.md`
- `LLM_ENTRYPOINT.md`: the social row reads Section 20 first; there is a new **Social tiles and carousels** rules block; Before Shipping adds the COUNT line.
- `SKILL.md`: the medium split reads three media; a new **📱 SOCIAL BUDGET** bullet.
- `README.md`: "Three media" note, the routing row, `tools/` in the file map, and the paste-anywhere brief.
- `DESIGN.md`: social tiles are no longer called "inherently Document-mode"; one new Don't.
- `ANTI_PATTERNS.md` gains six rows: the stuffed social tile; deck doctrine on a tile; letting an image model typeset; an inventory prompt limited by adjectives; a repo link as the brand brief; furniture repeated on every tile.

Minor: a new medium rule, a tool and new checks. The budget is a LOCK (fix or give a reason), the generated-text check only formalises the existing content-integrity rule, and nothing that was on-brand becomes off-brand. A rebuild of the carousel that prompted this, inside the budget, is the worked example; it stays private (client-facing announcement).

## 2026-10-09 — Research-deck layouts L52–L57, two elements, nine research variants, Document-mode overrides (v2.23.1 → v2.24.0)

Nicolas Chan, 2026-10-08, from an October 2026 GEDI proposal (internal) built by **Sean Ritchie** (Digital Planning Account Director, Hoffman London), whose deck and layout spec are the source of the research anatomy, the component set and the options sequence codified here: every element on a slide has a role, and the fixed anatomy of that deck governs any Hoffman deck presenting research, analysis or quant, not only GEDI. Approved from the component → layout map.

### Six research layouts — `templates/deck/Deck.dc.html`, `LAYOUTS.md` Part 3 "Research & evidence", `templates/powerpoint/layout-manifest.json`
- **L52 Scope page** (38/34/28: know card, leaves-open card, questions-per-stage mini bars, navy fee tile), **L53 Comparison columns** (navy foundation row, recommended column washed, no band), **L54 Self-check table** (✓/– by option, purple decision band), **L55 Native chart page** (chart 55%, three numbered points 45%), **L56 Status cards** (verdict label is the rule colour; WHY / STILL NEEDED), **L57 Step illustration** (staircase on a shared base, heights to scale). Example slides use placeholder content and illustrative figures; no client is named or identifiable.
- All six wear the **research anatomy**: navy title bar 121px with a lime italic-serif section marker, lime takeaway band 121px (footnote on L53, purple decision band on L54). Document-only: L52, L53, L57.

### Two elements — `LAYOUTS.md` Part 3 intro to Research & evidence, `layout-manifest.json › researchMode.elements`
- **Decision band** (solid purple bar, small-caps label, one white line) and **Paired card** (one card, two labelled halves).

### Nine research variants on existing layouts — `LAYOUTS.md` (one "RESEARCH VARIANT" line each)
- L38 verdict card · L12 4–5 cards with valence rule · L11 big figure + navy footer strip · L37 verdict tile · L19+L24 method page · L36 role bands · L33 ladder · L20 baseline/desired pairs · L24 appendix page.

### Document-mode overrides for research decks — `AGENTS.md` new Section 19, pointers in Sections 9 and 12; `LAYOUTS.md` Part 1 "Research decks (Document mode)"; `layout-manifest.json › researchMode`
- Sources on the slide (overrides Section 9 for these decks); the count test replaces the word budgets, body 24–28px; Fluent emoji unchanged; the options sequence is a named exception to surface rotation and layout diversity. Section order for proposals and reports; the role list.

### Counts — `AGENTS.md`, `LAYOUTS.md`, `POWERPOINT.md`, `README.md`, `SKILL.md`, `layout-manifest.json`
- 48 layouts (L01–L51) → 54 layouts (L01–L57); the gallery is 56 slides; Part 2 gains three rows (options from research, one quantity, verdict per item).

Minor: additive. New layouts, elements and a scoped rule set; nothing existing is removed or redefined. Not in this repo: the GEDI PowerPoint template on SharePoint carries hexes one unit off these tokens (`172D42`, `D2EB02`, `6003B9`, `CA65FF`, `86FEFF`, `145E7A`); correct it there to the DS values.

## 2026-10-08 — The stray brand-book copy is gone from the master, and the team roster keeps its rounded corners (v2.23.0 → v2.23.1)

Nic's two calls on what v2.23.0 left open: *"delete the xvz0io copy"*, and on the L15 headshots,
*"rounded corners is ok"*.

### A stray copy deleted — Claude Design master only
- `slides/Hoffman Brand Guidelines-print-xvz0io.html` is deleted from the master: a leftover copy of the
  2026-07-06 print brand book that showed as a second, "58 slides" brand-book card. Nothing linked to it,
  and git history holds the same content (`1475ac4`).

### Portrait frames are written down — `LAYOUTS.md`
- L15 Team roster: headshots and member cards keep their rounded corners, by Nic's call.
- L14 Persona (a rounded 4x5 frame) and L16 Bio (a circular portrait) were already rounded; their specs
  now say so, so the next audit reads them as deliberate.

Patch: one master-only deletion and three spec lines; nothing visual changes.

## 2026-10-08 — Gradients get exactly two exceptions, collage photos get square corners, and the HTML pages catch up with the docs (v2.22.0 → v2.23.0)

Nic's calls on the audit's open questions (2026-10-08): keep the two deliberate gradients *"and write
them into the rules as the only two allowed exceptions"*; collage photos go square *"so photo slides
match the rest of the brand"*; "Techfluence" stays (it is Hoffman's own term). Doing that work turned
up three more blends in the templates; Nic saw them flattened on before/after boards and said *"go"*.
The rest carries the v2.22.0 audit into the HTML pages, which that release left alone.

### Two sanctioned gradients, and only two — `DESIGN.md`, `README.md`, `CHECKLIST.md`, `LAYOUTS.md`
- "No gradients" now names its exceptions: the L12 textured icon cards (`.tex-a` / `-b` / `-c`) and the
  Brand Mark Studio's flowing colour blend. Everything else stays flat; the 60–75% navy overlay on
  photography is a flat tint, not a gradient.

### Three blends that weren't sanctioned, flattened — `templates/deck/Deck.dc.html`, `slides/Hoffman Brand Guidelines.html` (+ `-print`), `LAYOUTS.md`
- L33 Cascade stat boxes: the Rainbow default was three soft two-tone ramps → three solid brand colours
  (purple, teal, navy); the Navy variant's radial → flat navy. The cascade, type and toggle are unchanged.
- L48 Photo + lists: the photo's 35→62% fade → a flat 62% navy overlay, the documented device.
- The brand book's "Decks are code" bar chart: purple→lavender bars → solid purple.
- Left for the next Brand Tour re-export: the Imagery tile's fade in `BrandTour.dc.html` (changing it
  means regenerating the 3 MB standalone tour).

### Collage photos have square corners — `templates/deck/Deck.dc.html`, `LAYOUTS.md`, `templates/powerpoint/layout-manifest.json`
- L42 / L43 / L44 Bento collages: the 16 image cells drop their 18px radius and take the placeholder's
  `--radius-0`, like every other photo in the system. "Rounded cells" → "square cells" in the layout
  specs, including L49, whose photos were already square.

### The HTML pages match the docs — `slides/Hoffman Brand Guidelines.html` (+ `-print`), `preview/colors-lime-scale.html`, `preview/brand-color-pairings.html`, `preview/components-placeholders.html`, `templates/deck/Deck.dc.html`, `templates/one-pager/OnePager.dc.html`, `index.html`, `preview/fluent-emoji-gallery.html`, `preview/brand-illustration-library.html`
- Lime-600 is `#687600` (was `#A7BC00`, 2.1:1 on white) on the brand book's lime slide and its WCAG
  calculator, the lime-scale card and the colour-pairings card, so they score lime-600 as the CSS defines it.
- Photo hints and prompts: "warm grade" → neutral white balance (brand-book founder hint, deck hero
  prompt, one-pager portrait, placeholders card). The placeholders card points to slides 46–50g (was 30b–30f).
- `index.html`: the 66-slide brand book (was 58), 36 illustration examples (was twelve). The emoji
  gallery calls Flat a flat-colour style (was "single-tone"). The illustration library shows all 36
  examples from `assets/house-style/examples/prompts.json` (was 12).
- Left as is: the Brand Tour's decorative `#A7BC00` borders (also a re-export job) and the v1 archive deck.

### Not changed, on purpose
- The spectrum bar's travelling shine (L31 / L32): a moving highlight that plays on screen only, never in
  print, PDF or PPTX export.
- Rounded corners outside the collages: the L15 team headshots and member cards, and a few text callouts.
  The ruling covered collage photos; these wait for their own call.
- On the Claude Design master only: `slides/Hoffman Brand Guidelines-print-xvz0io.html`, a leftover copy of
  the 2026-07-06 print brand book that shows as a second, "58 slides" brand-book card. It stays until Nic
  says to delete it; git history already holds the same content.

Minor: visible template changes (collage corners, three flattened blends) and a rule that now names its exceptions.

## 2026-10-06 — A docs audit, fixed: every rule now reads the same in every file, and functional icons come from `assets/icons/` (v2.21.0 → v2.22.0)

Nic asked for a lint, contradiction and dead-link audit of every markdown file on the Claude Design
master (2026-10-04: 31 files, 56 findings), then settled its one open question: *"go with B"* —
`assets/icons/` is the functional icon set and Lucide is retired. Most findings had one cause: a rule
repeated in five or more files, with earlier fixes landing in only some of them.

### Lime text on light surfaces is `#687600` everywhere — `CHECKLIST.md`, `LLM_ENTRYPOINT.md`, `ANTI_PATTERNS.md`, `README.md`, `docs/portable-brand-brief-social.md`
- Five files gave `--fg-accent` as `#A7BC00`, the old value the CSS replaced because it scores 2.1:1 on
  white. All now say `#687600` (lime-600, 5.0:1), as `colors_and_type.css`, `DESIGN.md` and `POWERPOINT.md` do.

### The logo variant follows the asset manifest — `DESIGN.md`, `AGENTS.md`, `README.md`, `CHECKLIST.md`, `PROMPTS.md`, `docs/portable-brand-brief-social.md`
- Before: "the 2-color logo sits on navy, lime or paper; white on any secondary" — the 2-colour logo on
  lime (forbidden) and a white logo on cyan (about 1.1:1). After: 2-colour on paper/white/sand, 1-colour
  navy on lime and cyan, 1-colour white on navy, purple, teal and lavender, as
  `assets/asset-manifest.json` → `surfaceToLogo` and `POWERPOINT.md` §4 already said. AGENTS §7 no longer
  contradicts AGENTS §13.

### "Warm grade" is gone from the photo direction — `DESIGN.md`, `AGENTS.md`, `README.md`, `IMAGERY.md`, `colors_and_type.css` (comment)
- The v2.14.0 correction (bright, high-key, neutral white balance, never an amber grade) had reached
  `PROMPTS.md` and README's Imagery direction only. Placeholder hints and prompts and the stock stand-in
  rule now carry it too.

### Functional icons come from `assets/icons/`; Lucide is retired — `DESIGN.md`, `README.md`, `AGENTS.md`, `ui_kits/website/README.md`, `preview/components-placeholders.html`
- DESIGN Iconography and README ICONOGRAPHY + Caveats rewritten around the 1,595 Fluent Flat icons: never
  recoloured; a mark that needs a brand colour comes from `assets/annotations/` or `storyline-mark.svg`.
  "Flat (monochrome)" and "single-tone" corrected — Flat is a flat-colour style. Agenda and list markers
  are icons, not emoji (AGENTS §8). The "Functional icon system" backlog item is closed.
- Follow-up, not in this release: the deck template's icon slots still hold inline line icons.

### One backlog — `DESIGN.md`, `README.md`
- README kept its own reserved list, which still called the shipped app component library undefined.
  It now points to `DESIGN.md` → Reserved for future definition, where the accessibility and motion items
  say what is already defined (`CHECKLIST.md` → Functional, `AGENTS.md` §16).

### The prompts follow the rules beside them — `PROMPTS.md`
- Social tile: one emphasis per headline (was "continue alternating pattern"); the worked example sets
  type in the deck layer, bans model-rendered text, and its underline takes a different colour from the
  word. Slide prompt: type left, image filling the right (was "negative space on the right"). Copy prompt:
  "one key word or short phrase", "no decorative emoji". The bracket mark is gone (not one of the six
  annotation categories).

### Routing and stale references — `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `POWERPOINT.md`, `CONTRIBUTING.md`, `README.md`, `INTAKE.md`, `ANTI_PATTERNS.md`
- SKILL.md routes through `AGENTS.md` and `SOUNDCHECK.md`; CLAUDE.md sends app UI to `ui_kits/app/` and
  `.pptx` to POWERPOINT.md; "Sections 1–12" / "0–12" → 0–18. CHECKLIST.md is called the delivery gate
  everywhere. The compiler, the adherence linter and the "Export as PPTX" flow are marked as Claude
  Design-only; the external `validate_pptx.py` path and the never-built "keynote template" are gone. The
  guidelines deck is named as the public reference for the layouts.
- `CLAUDE.md` is a reserved path the DesignSync API won't write: the master's copy needs the same edit by hand.

### Dead links, counts and typos — `README.md`, `DESIGN.md`, `LAYOUTS.md`, `fonts/README.md`, `colors_and_type.css` (comment), `IMAGERY.md`, `assets/house-style/README.md`, `CHECKLIST.md`, `POWER-DESIGN-PRINCIPLES.md`, `ui_kits/app/COMPONENTS.md`
- README's `preview/` link (a 404) → the live front door. The Poppins Google Fonts URL (HTTP 400) →
  explicit weights. "Slides 30b–30f" → 46–50g. DESIGN's "See Section 4" → AGENTS §7.
- Brand book 58 → 66 slides; Deck.dc.html 48 → 50 slides; house-style examples 12 → 36, with the 24
  missing subject lines added from `prompts.json`. Placeholder label examples carry `generate W×Hpx`.
  The Breadcrumbs example uses real paths, not `href="#"`.
- LAYOUTS: the word caps yield to a layout's own slot budget (a Presenter deck still holds to ≤15
  words a slide); L30 takes the full-strength Storyline line only if the cover doesn't. POWER-DESIGN-
  PRINCIPLES: Hoffman web/social uses its own 30/30/10×4 split, not 60-30-10; the 8pt set gains 72/80.
- Fixed: "doubling ~~doubling~~", 5 → 6 annotation categories, a duplicate Casing heading, "five
  fields" (four), a Do sitting in the Don'ts, a 1px → 2px press shadow, US Letter added to the size
  table, and the lime Storyline line no longer "works on cyan".
- `StorylineDivider` is marked deprecated in the docs (the Storyline is never a divider, and its dark
  variant is invisible). Removing the code is a follow-up.

Minor: one rule settled (functional icons) and several clarified; nothing that was on-brand becomes
off-brand.

## 2026-10-03 — The checklist becomes a delivery gate, and invented content is a hard FAIL (v2.20.1 → v2.21.0)

Nic, after reviewing the open-source `anti-slop` ruleset (miqdadbadjuber/anti-slop) and asking
how its useful parts would wire into this system: *"i want to wire your suggestion into the
hoffman design system."* The verdict was that ~70% of that ruleset was already here in brand
terms; the two real gaps were a content-integrity rule (nothing stopped an agent inventing a
"40% lift" for a client deck) and a pass/fail report with evidence instead of a self-ticked
list. Taste rules that conflict with the brand (its em-dash ban, uppercase-eyebrow flag, dials,
dark-mode toggle) were deliberately not adopted.

### `CHECKLIST.md` is now a gate — `CHECKLIST.md`

- New preamble: three tiers. **HARD** (any FAIL blocks ship), **LOCKS** (fix or give a
  one-line reason), and "evidence or it didn't happen" (a bare PASS is a FAIL).
- New section **Content integrity — HARD**: every number traceable; no invented testimonials,
  quotes, people, clients, logos, awards or results; unknown content is a visible
  `[REAL DATA · what · who supplies it]` slot in the surface; stock stand-ins carry a visible
  swap flag; qualifiers survive the edit; the single-sourced-figures line moves here from
  intake (it was always a hard check).
- New section **Functional — web & app — HARD**: every nav link resolves; no dead controls;
  keyboard-reachable with visible focus; reserved states (`DESIGN.md` Tier 1) get a labelled
  TODO marker, never an invented spec; the page was clicked through before ship.
- Existing sections tagged where they are HARD: finished `.pptx`, confidentiality, the
  contrast lines in Color. Their items are unchanged.
- New closing section **Delivery report**: the ≤15-line format pasted with every
  deliverable (one line per HARD section with evidence, one for LOCKS exceptions, one for
  what was actually verified, one verdict), plus the four rules of the report.

### Content integrity enters the source of truth — `DESIGN.md`

- New section **Content integrity** before Do's and Don'ts: real or labelled, no plausible
  filler, stand-ins flagged, qualifiers survive, links and controls do what they say, reserved
  means reserved.
- One new Do (content gets the same real → labelled → never-invented ladder as imagery) and
  one new Don't (never invent a statistic, testimonial, client, logo, result or source).

### Routing — `AGENTS.md` §18 · `LLM_ENTRYPOINT.md` §4 · `SKILL.md` · `ANTI_PATTERNS.md`

- `AGENTS.md` gains **§18 Ship through the gate**: what changed from "run the checklist
  manually", in three points.
- `LLM_ENTRYPOINT.md` Before Shipping: "run `CHECKLIST.md` manually" → run the gate, paste
  the report, HARD blocks ship; plus the one-line content-integrity rule.
- `SKILL.md` quick reference gains a **🚦 DELIVERY GATE** bullet.
- `ANTI_PATTERNS.md` gains four rows: invented content; unflagged stand-in; ghost links and
  dead controls; a PASS with nothing behind it.

Minor: additive rules and a new report format; no token, component, layout or visual rule
changes, and existing on-brand work stays on-brand. The only work it would now fail is work
that invented its evidence, which was never on-brand.

## 2026-10-01 — Every title is capped at its real slot, and the brand book stops letting the browser break titles (v2.20.0 → v2.20.1)

Nic, on the parked v2.20.0 follow-up: *ok lets please implement that.* v2.20.0 turned the
template's `ch` caps into the same measures in px, so nothing moved but the numbers still
stopped titles short: slides 22 to 29 capped a full-width title at 683 to 752px with 1728px
free, so a seven-word title needed a `<br>` it shouldn't have.

### Caps match the slot — `templates/deck/Deck.dc.html`

- All 25 inline title caps set to the slot each title actually has, measured in Chrome
  as the heading's column minus anything sitting to its right on the same rows. Twelve rise
  (for example slides 22, 24 to 29 `683–752px → 1728px`; slide 12 `820 → 1728px`; slide 13
  `946 → 1744px`; slide 19's two columns `578 → 766px`; slide 33 `604 → 760px`). Thirteen
  were wider than their column already and drop to it, so the number states the real
  measure (slide 01 `2313 → 1776px`, slide 06 `1314 → 995px`, slide 20 `815 → 502px`).
- Slide 34's title still carried an inline `text-wrap:balance` that v2.20.0 missed; removed.
- Verified with the system fonts: every heading's text sits at the same coordinates before
  and after (all 48 slides), the 38 slides without animation are pixel-identical, and
  `tools/title_check.py` reports 0 self-wraps.

### One sentence that contradicted the rule — `AGENTS.md` §2.5

- "Headings carry `text-wrap: balance` so a genuine two-line title breaks evenly" →
  "A genuine two-line title gets its own `<br>` at the sense boundary, never
  `text-wrap: balance`." The same section's new hard rule already banned balance on slides.

### The guidelines deck stops letting the browser break titles — `slides/Hoffman Brand Guidelines.html` + its print twin

- `text-wrap: balance` on every heading class → `text-wrap: initial`, comment rewritten.
- All 49 `ch` title caps → px matched to the slot (for example `18ch` → `1776px` on slide 02,
  `12ch` → `808px` on slide 50). The 28 `ch` caps on body text stay; the rule is display type.
- Six titles that wrapped on their own now carry an authored `<br>` at the sentence boundary:
  02 "Six parts. / Rules + demonstration.", 05 "Smart. Human. Energetic. Distilled. / Bold.
  Creative. Authentic." (was three lines), 13 "The Storyline squiggle. / The background
  decides the version.", 38 "Emojis as punctuation. / Max three per page.", 50 "Half the
  slide / works for the eye." (was three lines), 56 "A photo that argues, / not decorates."
- Verified with the system fonts in both files: `title_check.py` 6 → 0 self-wraps; the other
  43 headings sit at the same coordinates as before.

### Outside this repo: the HTML → PPTX exporter refuses an unauthored wrap

- `extract.js` + `export_pptx.py` in an internal deck's build folder and the
  identical copy in a client deck's build folder: display type (≥40px) whose
  rendered lines exceed its `<br>` count + 1 is no longer split at the browser's wrap and
  frozen. The exporter lists every such heading with its slide number and exits before saving.
  First catch: an internal deck's cover, 3 lines, 0 breaks.

Patch: caps, line breaks and one sentence corrected; only the six guidelines titles move.

## 2026-10-01 — Titles break where the author says, never where the browser does (v2.19.0 → v2.20.0)

Nic, after a client deck came back with mid-phrase title wraps in
PowerPoint: *we are still having that issue where the title just has weird sort of line
breaks. I thought we fixed that with the design system.* The rule was there (§2.5, since
v2.x) and every file repeated it; nothing enforced it, and the template taught the opposite.
Four links, all in our own files: `Deck.dc.html` capped 26 of its 36 titles at `max-width:20ch`
(27 characters of Poppins ExtraBold, under Soundcheck's own ≤8-word target, so a compliant
title always wrapped); `h1, h2, h3 { text-wrap: balance }` then dressed the unauthored wrap
up as two tidy lines; the HTML → PPTX exporter froze the browser's wrap "to keep the exact
shape"; and the contact sheet was rendered without the system fonts, so it could not show
any of it. Nic: *I want to fix my design system so that it contains instructions to not let
this happen.*

### The break is authored, never inherited — `AGENTS.md` §2.5

- New hard rule block. Every multi-line display heading carries its own `<br>` at the sense
  boundary; rendered lines = authored breaks + 1 or the build fails. No `ch` caps on display
  type (px, matched to the slot). A measure table so lines are sized before they are broken:
  about 44 characters at 80px, 49 at 72px, 55 at 64px on the full width; 25, 28, 31 on a
  1000px column. No `text-wrap: balance` on slide headings. An exporter refuses an
  unauthored wrap, never freezes one. The title spine is approved as it will be set, with
  breaks. A render without the system fonts is not a check.

### The template stops teaching the anti-pattern — `templates/deck/Deck.dc.html`

- `h1, h2, h3 { text-wrap: balance }` → `text-wrap: initial`, with the reason in the comment.
- Every `max-width:NNch` on a heading → the same measure in px (`20ch` at 76px → `999px`,
  40 headings), so nothing moved on screen but the number now means what it says. Raising
  the caps to their slots is the next template pass, layout by layout.
- Seventeen titles that wrapped on their own now carry authored breaks. Verified in Chrome
  with the system fonts: 0 self-wrapping headings across the 48 layouts (was 19).

### The test — `tools/title_check.py` (new)

- Playwright script: every display heading, every slide; fails on any heading whose rendered
  line count exceeds its `<br>` count + 1; reports each heading's widest line against its
  measure. First file in `tools/`; the rest of the deck pipeline follows.

### Checklist and PowerPoint validation — `CHECKLIST.md`, `POWERPOINT.md` §9

- Deck-mode checklist: new line, "every multi-line heading breaks only at its own `<br>`".
- §9 hard check 17: no display heading wraps on its own in the finished file; an exporter
  that meets more lines than breaks stops and names the slide.
- §9 precondition: a contact sheet or screenshot counts as evidence only with Poppins
  (incl. ExtraBold) and Libre Baskerville Italic installed in the renderer; otherwise stamp it
  "FONTS MISSING — NOT EVIDENCE".
- The "validate-pptx deferred" note now points at the script that exists (an
  internal deck's `validate_pptx.py`, checks 1–13 and 16) pending its move to `tools/`.

Minor: a new hard rule, a new check and a new tool, no breaking change to any layout.

## 2026-09-29 — Decks now offer the brand mark (v2.18.3 → v2.19.0)

Takeo, on Teams, after the Brand Mark Studio link went round: *the design system
should include a link to your artifact and prompt the engine to generate files
there.* Nic: *the design system already has it, but I didn't give it instructions
to auto integrate.* Both right. Every rule about the studio fired only when a user
asked for an animated hello, and nobody asks for a thing they don't know exists.
So no deck used it.

### The agent offers it now — `AGENTS.md` §17

- **Every Presenter-mode deck gets the offer, never the mark unasked.** Nic: *the AI
  should prompt the user and ask if they want it, but also offer up the URL so they
  can do it themselves.* The offer suggests the closing, where §11's giant single word
  becomes the mark, and invites the user to put it anywhere else. Nic: *this is the
  default suggestion, but the user can be prompted to give instructions to add it
  elsewhere.* Each placement gets its own pre-set link. A *"Hello."* cover is the
  suggestion for a talk that opens on a greeting. On the cover or the closing, it
  trades places with the full-strength storyline line. Document-mode decks skip it:
  a PDF can't play it.
- **One line, after the brief, with the link.** `INTAKE.md` has the agent ask it once
  the brief is confirmed. It is not a sixth intake question, and a no is final.
- **Build the link, never the animation.** The agent sets the studio up through the
  URL. The same link is the do-it-yourself route and the yes route. On a yes, an
  agent that can drive a browser exports the file itself; otherwise it leaves a
  placeholder whose hint is the link.
- **The format follows delivery:** APNG for HTML and Keynote, GIF for `.pptx`
  (PowerPoint plays APNG as a still), MP4 for video.
- **§16's blanket "nothing loops" rule is gone.** Nic: *this is wrong, let's remove
  it.* It banned looping as a category, which also banned the brand's own animated
  mark. The element-specific restraint stays: tappable-card glyphs are quiet at rest
  (§15), and the storyline squiggle draws itself once (`README` → Animation). Keep the
  brand mark at 1.5× speed or below on a slide.

Hooked in wherever a deck-building agent looks: `AGENTS.md` Step 0 routing, §11 and §17; `LAYOUTS.md` L01 and L30; `INTAKE.md`; `CHECKLIST.md`; `LLM_ENTRYPOINT.md`;
`SKILL.md`; `README.md`.

### The studio opens pre-set — `preview/brand-mark-studio.html`

- **Every setting can ride in the URL:** `text`, `font`, `italic`, `bold`, `style`,
  `speed`, `height`, `bg`, `on`, `format`. The address bar follows every change, so a
  setup ("can I have it in pink?") can be shared by copying it.
- **New: *Will sit on*.** A transparent export used to keep every brand colour, so a
  navy letter disappeared into a navy closing for part of every loop. Tell the studio
  the slide's surface (`on=navy`) and it drops the colours that would vanish there,
  keeps the file transparent, and previews it on that surface.
- **`format=` highlights** the one export button the deck needs.

### Changelog instructions where agents will see them — `AGENTS.md`, `CHANGELOG.md`

Nic: *make sure to have change log instructions.* The versioning steps lived only in
`CONTRIBUTING.md`, which an agent building a deck never opens. `AGENTS.md` now has a
short *Changing the system itself? Log it* block (bump `package.json`, prepend here,
update the README Version line, change every copy of a repeated rule, carry it to
both the master and the repo). The top of this file now shows the entry format.

Minor: a new offer in the deck workflow and a new studio capability. With no
parameters, the studio behaves exactly as it did before.

## 2026-09-17 — The hero grew (v2.18.2 → v2.18.3)

Nic, on the new banner: *is the README hero always so small?* On GitHub the README
column caps the width, so a 2.5:1 banner can only ever be a strip. Height is the
lever. The hero is now 1600×1000 in three bands — the pitch as before; **the tour,
running** — four real screens (Home, Soundcheck, the library, sixteen offices)
rendered from `Hoffman Brand Tour.html` by the build script itself; and **what's
inside** — nine tiles: palette, the two faces, an emoji, a photograph, an
illustration, four icons, a slide layout, three hand-drawn marks, an office. Every
number on it is read from disk when `assets/readme/build-hero.py` runs, so it
cannot go stale quietly. About 300 KB, all inline.

Patch — the same picture, bigger and truer.

## 2026-09-17 — The agency line was invented, and the README hero was set in system fonts (v2.18.1 → v2.18.2)

### "The integrated comms agency of momentum" was never the positioning

Nic saw it on the tour's Why screen and asked where it came from. `git log -S` answers:
it entered on **2026-07-02** (`ba6bdee`, a sync from Claude Design) when an agent
rewrote the deck's earlier *"The integrated comms agency of Techfluence."* into
*"…of momentum."* after the Techfluence line was retired — and the tour later copied
the deck. Two invented taglines in a row, each plausible, neither approved.

The positioning is now the one Nic wrote, verbatim, in every live slot: **an
integrated comms agency that helps tech brands solve hard business problems. The
harder the better.** Replaced in the guidelines deck and its print twin (the
PRODUCT · WHAT card), the tour's Why screen (the expanded row now reads *The harder
the better.*), the README's opening line, `DESIGN.md` (the description field and the
About paragraph — only the first sentence of each; the rest is untouched), and
`docs/portable-brand-brief-social.md`. The v1 archive deck still says *Techfluence*
and is left as an archive.

### The README hero, rebuilt from the system's own assets

The old banner was a hand-written SVG set in `-apple-system` and Georgia — it showed
the brand in someone else's typefaces. The new one is generated by
**`assets/readme/build-hero.py`** from what the repo actually holds: the stretched
`hellllllo.` in the cover's colours, the pitch line with a real annotation underline
under *on brand*, the agency line, and six tiles previewing the palette, the two
faces, a Fluent emoji, a photograph, an illustration and four Flat icons — with the
Storyline line edge-locked at the right, as the rule says. **All type is outlined
from the real Poppins and Libre Baskerville files**, because GitHub renders README
SVGs as images with no fonts and no external resources; the photographs and emoji
ride along as data URIs. The tile counts are read from disk — re-run the script when
assets change.

One trap for whoever edits it: the Fluent icon files carry their own `width` and
`height`; nest one without stripping those and the duplicate attributes make the
whole SVG malformed — a broken-image glyph on GitHub, with no error anywhere else.

### And the ™

The Logo & motif dock icon read as a stray "TM". It is now the Fluent *label* — a tag,
the plainest picture of "the brand mark" in the set (the wavy dash was tried first and
read as noise).

Patch — wrong words replaced, a picture redrawn, one icon.

## 2026-09-17 — The dock got icons, and the hello got its colour back (v2.18.0 → v2.18.1)

Three notes from Nic on the v2.18.0 tour, all on screen within the hour:

- **The dock was a row of colour swatches you had to memorise.** Each swatch now
  carries a Fluent Flat icon from `assets/icons/` — the system's own wayfinding set,
  doing the job §8 says icons are for: house, compass, ™, palette, 🔠, gear, camera,
  rocket. The hover label stays.
- **The photograph swatch didn't make sense.** A 50px crop of a street scene reads
  as noise in a row of flat colour, so Imagery is a solid `navy-500` (`#35526F`)
  with the camera on it. The Home tile keeps its photograph — at tile size it earns
  it.
- **The stretched hello on 04 was static navy.** It now runs the Brand Mark Studio's
  colour ring per letter — lime, aqua, teal, navy, purple, violet, with paper left
  out because it would vanish on paper — with the same wave and stagger as the
  cover. Static navy under reduced motion or with motion switched off.

`export_standalone.py` registers the eight icons as `icon_*` resources alongside
the photographs. Patch — no new surface, three things that read wrong.

## 2026-09-17 — The brand tour had never heard of the photographs (v2.17.0 → v2.18.0)

### Three screens the system was missing

The interactive tour was last brought current at v2.10.3. Seven releases later it
contained **zero references** to `assets/photography/` or `assets/house-style/` —
49 photographs and 36 illustrations had arrived and the tour's imagery lesson was
still *"Never a bare grey box."* Imagery now has a section of its own:

- **17 · The library.** Forty-nine photographs as a contact sheet you filter by
  family — cities, the work, HA Moments, storyteller portraits, still life — and pick
  from. Each pick shows the file path and the official category with its technical
  spec (Digging Stories at f/4–f/5.6; Storyteller at 50–80mm, loop lighting, a solid
  backdrop). The portraits are anchored `center 30%`, which is §4.5 applied rather
  than described.
- **18 · Sixteen offices.** Pick a market, see its street shot and the three notes
  that make a generated image read as that place: street texture, how people
  actually dress for work, and the one tell (Singapore: *no jackets, ever*). The rule
  at the foot is the rule: **specify the wardrobe, not the race.**
- **05 · Soundcheck.** The tour mentioned it once. It is the default way titles are
  written for every deck and document, so it now has a playground: three examples,
  each climbed rung by rung from label → claim → the claim carries the why → written
  for the ear → trimmed, with the principle's *ask* beside every rung. Two of them
  trim too far on the last rung and say so — losing the 22% is the lesson.

The Home screen gains a seventh tile, worn as a photograph, and a count card.
Twenty-three screens; every number that pointed at a screen moved with it.

### Two screens were teaching superseded rules

- **The prompt builder** captioned its output *"candid, natural light, warm grade,
  business-casual"* — the grade v2.14.0 reversed, and the word v2.13.0 showed
  produces a stock photo of candidness. The caption now says bright, high-key,
  neutral, colour from wardrobe not from a grade, and *in situ, not "candid."* The
  generated prompt itself carried the bug v2.16.0 found — *"business-casual wardrobe
  in saturated colours,"* the phrase that put cobalt blue in twenty of thirty-two
  photographs. It now asks for a mostly neutral wardrobe with at most one person in
  a brand colour, names the four in-situ moves, and ends with the real negatives.
- **The emoji cast** claimed every one of its twenty characters could animate — it
  asked for `variant="animated"` unconditionally, and only nine of the twenty have a
  vendored APNG (24 of 75 overall). The screen now badges the ones that move, says
  *STILL · 3D ONLY* when the hero doesn't, and states the counts: 3D default, 2D
  Colour fallback, 24 of 75 animated here against 746 upstream, 1,595 Flat icons for
  the functional job.

### Smaller things the render pass caught

- The **ship-it checklist** had nine items, a counter hard-coded to `/ 8` and a toast
  that said *"All eight."* Ten items now (a slide about a market shows that market),
  and the counter reads the list.
- The **TRY hint** sat on top of the screen's right-hand counter on the carousel and
  checklist screens whenever both were on. Moved below the header row — there and on
  the new library screen.
- **`PROMPTS.md`** still carried two worked examples saying *"warm grade"* ten lines
  under the v2.14.0 correction that says never to. Fixed. Its per-city table also
  stopped at ten offices; the six added in v2.17.0 now have street and wardrobe rows
  (Portland, Boston, London, Munich, Paris, Shanghai), written from the finished
  photographs.

### The standalone was three releases stale — and now it has a build script

`Hoffman Brand Tour.html` had not been rebuilt from the template since v2.8.8: it was
missing the v2.10.3 contrast-lab fix, the Soundcheck checklist line and the emoji
sentence the source already had, and nobody could see it because nothing diffs the
two. Rebuilt from the new source with the same method — fonts and logos inlined, all
86 resources carried across — plus the 49 photographs as contact-sheet JPEGs (800px
for the sixteen cities, 480px for the rest): **3.0 MB**, still repo-only, still one file.

The method is now **`templates/brand-tour/export_standalone.py`** — run it from the
repo root after any change to the template, `--verify` to render three screens
headlessly. It uses the previous standalone as the donor for the runtime, fonts and
resources, so there is no hand-built step left to drift.

Three things to know about that file. It is **not** offline: it loads React and the
emoji from a CDN, and the README's "no network at all" claim was wrong — reworded.
Its boot path logs one `SyntaxError` to the console that the template-run does not;
it predates this release and the tour renders regardless. And a photograph must
never sit in a literal `style` attribute of the template — bind the style as an
object so the resource map can supply it; the build refuses otherwise.

Minor — new surface area in the tour, six new city rows, and two rules the
playground was teaching backwards.

## 2026-09-17 — A 404 is a broken page, not evidence of absence (v2.16.3 → v2.17.0)

### Six offices were missing from the city set, including the European HQ

The photography brief was "one street shot per office `hoffman.com` lists." It
shipped **ten**. There are **sixteen**.

`hoffman.com/locations/europe-pr-agency/` returns a 404, and an earlier pass took
that as settled: no European offices, nothing to source an address from, gap
recorded honestly and moved on. **The page is simply at a different URL.** The live
one is `/locations/pr-agency-europe/`, and it lists three offices — with **London
as the European HQ**.

Checking the sitemap properly turned up two more gaps in the same list:

- **The US page lists three offices**, not one: San Jose, **Portland** and **Boston**
- **The China page lists two**: Beijing and **Shanghai**

Six new shots, each on its real district: **London** (Kings Cross Road, wet
pavement, black cabs, yellow-stock brick), **Munich** (Rosental, Altstadt cobbles,
market awnings, bicycles), **Paris** (rue Feydeau, a café terrace under Haussmann
limestone), **Portland** (Lloyd District, damp, firs, the MAX line), **Boston**
(Franklin Street, granite meeting glass, autumn leaves) and **Shanghai** (plane
trees and shikumen brick in the former French Concession).

**The lesson is the transferable part: a 404 is a broken page, not evidence of
absence.** The earlier gap was recorded honestly and was still wrong. Check the
sitemap before concluding something does not exist.

### The brand mark, done properly — by reference, not by hand

v2.15.0 removed AI-invented squiggles and wrote the rule. This release does the
positive half: **`assets/storyline-mark.svg` rendered, uploaded, and passed to the
image model as a reference**, with the instruction to reproduce it exactly.

It lands the material, lighting, perspective and shadow far better than
hand-compositing a PNG does — a first attempt at pasting it overhung the cover edge
and muddied the lime to olive, and a perspective warp onto the notebook stack came
out tilted off-plane and was thrown away.

**`AGENTS.md` §4.6 is rewritten accordingly.** It used to say *never let a
generative model draw a fixed brand asset*, which is now too absolute. The rule is
**never let it INVENT one — always give it the real one**, with the three-step
method and this limit stated plainly:

> This gives you a **faithful reproduction, not the asset**. At the size a mark
> occupies on a photographed prop it is indistinguishable. It is still not the logo
> file — never crop one out and use it as artwork, never let one stand in for the
> real SVG in a layout. Photographs of props only.

### Typographic easter eggs

Same method, different reference: a specimen rendered in the **real Poppins Bold
and Libre Baskerville Italic** from `fonts/`, handed over as an image reference so
the type in the photograph is the brand's type rather than a lookalike.

- **`book-spines`** — titles running up navy and cream spines, one word in the
  serif italic
- **`highlighter-type`** — *"The story is always there."*, the italic on *always*,
  a lime highlighter stroke dragged across it and overshooting at one end
- **`wall-print`** — a framed print, sans headline with one purple italic word,
  someone walking past

Which answers the earlier note that the easter eggs felt forced: they do not have
to be the logo. **Brand typography and brand colour are easter eggs too**, and they
carry less weight.

**49 photographs**, sixteen of them cities.

Minor — six offices found, the mark done by reference, and type that is actually ours.

## 2026-09-17 — The portrait wall had no Caucasian face on it (v2.16.2 → v2.16.3)

Six storyteller portraits: Korean, Japanese, Malay, Black, Indian, Chinese. A good
spread, and right that APAC leads — nine of the ten offices are in Asia. But the
firm has a **US worldwide HQ**, and a wall of six with nobody white does not read as
the global team; it reads as an oversight, which is worse than either extreme.

**The Advisor swapped.** It was the third East Asian portrait in a row of six, so
the change also loosens that clustering while keeping the APAC majority intact and
the 3/3 gender balance unchanged. Same aqua backdrop, new wardrobe that repeats
none of the other five: a heathered oatmeal shawl-collar cardigan over chambray.

Worth stating as the principle, since the set will get edited again: **cast the
room the agency actually is.** APAC-weighted because the offices are, but not
exclusively so, and never so tidily balanced that it looks arranged.

Patch — one portrait, so the wall reads as a global team.

## 2026-09-17 — Four counts that had quietly gone stale (v2.16.1 → v2.16.2)

Found by sweeping for them rather than by reading, which is the only way these ever
turn up. **This is the fourth release in a row to carry one**, so the sweep is now
part of shipping, not a favour.

- **The deck's own card said "58 slides."** It is **66**. That subtitle is the
  `@dsCard` comment at the top of both builds, and it is what generates
  `_ds_manifest.json` — so the Design System pane was advertising the wrong number
  in two places.
- **`README.md` described `house-style/` as 12 worked examples.** It has held **36**
  since the library tripled.
- **`README.md` said 35 house photographs.** There are **40**.

All corrected, in both deck builds, the README and the generated manifest.

Patch — counts brought back in line with what is actually on disk.

## 2026-09-17 — The other sixteen, brought in line (v2.16.0 → v2.16.1)

v2.16.0 reshot the portraits and the cities and left the interiors and HA Moments
on the old wardrobe, which made the library inconsistent with itself — half of it
varied, half of it still cobalt.

**All sixteen reshot.** Every people-bearing photograph in the system now follows
the five axes in `PROMPTS.md`, and **cobalt blue appears nowhere in the library.**

What the set carries now that it did not before:

- **Layering** — camel cardigans, unstructured blazers, knit vests over shirts, a
  corduroy overshirt, denim jackets, a burgundy corduroy blazer, a grey herringbone
  blazer, jackets slung over chair backs
- **Pattern** — glen check, gingham, breton stripe, pinstripe, micro-check,
  houndstooth, buffalo check, batik, songket
- **Texture** — cable knit, waffle knit, marl, corduroy, linen, herringbone,
  indigo denim, silk crepe, fleece
- **A neutral base** — oatmeal, stone, sage, olive, camel, charcoal, ecru,
  terracotta, plum, burgundy — with saturated colour used as an accent rather than
  a uniform

Two specific swaps worth naming, because they were the loudest repeats:

- **The spokesperson portrait** moved off hot pink (which duplicated another
  portrait's backdrop) onto **soft ochre**, in a stone linen blazer over a
  navy-and-white micro-check shirt — layered and patterned rather than one flat
  solid shirt.
- **The product close-up's orange sleeve** became an **oatmeal waffle knit**. It is
  a shot of two hands, and the sleeve was one of the most saturated things in the
  entire library.

Filenames are unchanged, so the deck picks all sixteen up with no edit — verified,
every reference resolves.

Patch — the half of the library that v2.16.0 did not reach.

## 2026-09-17 — Every third person was wearing the same cobalt blue jumper (v2.15.0 → v2.16.0)

A photo library is supposed to look like a lot of different days. This one looked
like one day, because **the same wardrobe line went into nearly every prompt**:

```
business casual in saturated colours — cobalt blue, warm orange, crisp white, soft pink
```

The model did exactly as told. Counting the 32 people-bearing photographs:

- **Cobalt blue in roughly 20 of 32** — including three of the six studio portraits
- **Almost every garment a crew-neck knit or a plain button shirt**
- **Essentially no pattern** in the entire library beyond the tudung prints and one batik
- **No texture range at all** — no denim, linen, corduroy, herringbone, tweed
- **Almost no layering** — barely a blazer, cardigan, gilet or scarf anywhere
- And everyone in a *hero* colour, when real offices are mostly neutral with one or
  two accents — which is also what the brand's own reference photography shows

### Sixteen reshot, five axes named

The six studio portraits and all ten city shots — the two sets shown as full-page
galleries, and the worst offenders. **Cobalt appears in none of them now.**

The library now carries **check, stripe, houndstooth, glen check, gingham, batik,
songket and buffalo check**; **linen, denim, corduroy, herringbone, cable knit,
silk crepe and fleece**; and actual layering — camel coats, unstructured blazers,
overshirts, knit vests, denim jackets, a trench over an arm.

**Written into `PROMPTS.md` as a rule**, because the reshoot only fixes today:

| Axis | Reach for |
|---|---|
| **Colour** | The whole palette *and* the muted range — sand, stone, cream, charcoal, olive, rust, burgundy, camel, sage, plum |
| **Garment** | Blazer, cardigan, overshirt, gilet, denim jacket, rollneck, polo, tee, shirt-dress, tunic, waistcoat |
| **Pattern** | Stripe, check, gingham, houndstooth, glen check, batik, songket, floral |
| **Texture** | Linen, denim, corduroy, herringbone, cable knit, silk crepe, fleece, leather |
| **Layering** | A jacket over a shirt, a vest over a knit, a coat carried over an arm |

Two things in that rule matter more than the list:

**Most people should not be in a hero colour.** Saturated brand colour is a
*punctuation mark* in a photograph — one or two garments in a group shot, never all
of them.

**Put the repeats in the negative prompt.** Once a colour or a garment has turned up
a few times, ban it by name: `no cobalt blue, no crew-neck knit sweater, no plain
button shirt`. A model returns to the same safe choices unless it is told not to,
and it will do that quietly, one prompt at a time, until the whole set matches.

Minor — sixteen reshoots and the rule that stops it recurring.

## 2026-09-17 — The imagery pages became a library you can actually shop from (v2.14.1 → v2.15.0)

The deck told people what good imagery looks like and then showed them four
pictures. If the point is that anyone should be able to hand a reference to an
image AI and get something on-brand back, four is not a library.

### Seven new pages, and every one is a working layout

Each is a **named layout from `LAYOUTS.md`**, filled with real photographs rather
than grey boxes — so a page is simultaneously the layout demo *and* the inspiration
gallery. Steal the structure, or steal the picture.

| Slide | Layout | What it demonstrates |
|---|---|---|
| **45c** | gallery | All 36 illustrations at once — the whole concept vocabulary |
| **50b** | `L42/43/44` bento collage | Unequal tiles; one image leads, the rest support |
| **50c** | `L14` portrait wall | Six storyteller portraits, one brand backdrop each |
| **50d** | `L11` three image cards | Equal weight — the layout for things that rank the same |
| **50e** | `L48` photo + numbered list | A photo that argues rather than decorates |
| **50f** | `L49` full-width photo band | One idea told four ways, left to right |
| **50g** | gallery | The whole photo library, 24 frames on navy |

The deck is **66 slides**.

### The imagery is 40 photographs and 36 illustrations

- **Illustrations 12 → 36.** Twenty-four new concepts an agency actually reaches
  for: crisis contained, the launch, the interview, measurement, thought
  leadership, the team behind the work, scale, trust, listening first, momentum,
  one thread, the pivot, attention is scarce, transformation, the ecosystem, speed
  against accuracy, reputation, the insight, human and machine, one message many
  markets, the brief, collaboration, the long tail, cutting through. Every one made
  from **the same master prompt with a single subject line changed** — which is the
  whole method, and now visible at a glance on slide 45c.
- **A still-life family** (`assets/photography/still-life/`) — desk flat-lay,
  notebook stack, lanyard, tote, meeting table.
- **Slide 45 now shows the four official categories** instead of four indoor
  offices: Digging Stories · Storyteller · In Market · HA Moments. The spokesperson
  portrait moved onto a **saturated brand backdrop**, which is what the VI deck's
  own reference portraits do.

### A branded prop is not a place to improvise the logo

The still life went out once with an **AI-drawn lime squiggle** on every notebook,
lanyard and tote. That is precisely what Lou ruled out: *"he does not want his
logo's storyarc to take the form of random ribbons in graphics."*

**Every invented squiggle is gone.** The rule it cost us is worth stating plainly:

> **Never let a generative model draw a fixed brand asset.** It cannot reproduce
> one — it can only produce an interpretation, and an interpretation of the
> Storyline is a violation of it. Shoot the prop **blank** and composite the real
> SVG, at the placement the asset rules already specify.

And the second lesson, which is the better one: stamping a mark on every object
**felt forced**. The reshoots let **navy and lime do the work** — navy notebooks,
lime sticky notes, a lime bookmark ribbon, a blank badge. The palette is the
easter egg. Two of the shots are deliberately framed square-on, so if we ever do
want the real mark on a prop, those are the candidates for a proper composite.

### Fixed on the way through

- **Four galleries had dead space at the bottom**, against the deck's own
  fill-the-frame rule. Cause: grids sized by `aspect-ratio` instead of being told
  to consume the remaining height. All now use a flex column with
  `flex:1; min-height:0` on the grid.
- **The bento grid was broken** — `grid-area: span 2 / span 2` is not valid
  shorthand, so the spans collapsed. Now explicit `grid-column` / `grid-row`.
- **Slide 45b still said "Twelve worked examples."** It has said that since the
  library tripled.
- **Four illustrations were over the Design Master's 256 KiB per-file limit** and
  would have been rejected on sync. Re-encoded; all 76 images now clear it.

Minor — seven pages, thirty new images, and a rule about who is allowed to draw the logo.

## 2026-09-17 — The deck cropped a spokesperson's forehead off (v2.14.0 → v2.14.1)

Slide 45's portrait tile showed a man with the top of his head sliced away. Not a
bad photograph — a bad **crop**, and the cause is a default nobody thinks about.

**`object-fit: cover` centres its crop.** When a slot's aspect ratio differs from
the image's, cover fills the slot and throws away the overflow — split evenly
between the two opposing edges. Put a **4:5 portrait** into a **landscape** tile and
the discarded strips come off the **top and bottom**. Which is where the face is.

Audited every photograph in the deck against its slot. **Four were at risk** — every
one that is not landscape:

| Image | Source | Anchor | Why |
|---|---|---|---|
| `spokesperson-portrait` | 4:5 | `center 18%` | eyes sit at 20%; centring guillotined the forehead |
| `portrait-by-window` | 4:5 | `center 25%` | standing figure, head at 8–18% |
| `kitchen-laugh` | 1:1 | `center 25%` | three heads in the top quarter |
| `notebook-close` | 1:1 | `center 55%` | opposite problem — the page and hand sit *low* |

The six landscape-into-landscape images were fine and are left alone: their crop is
horizontal and small.

**Written up as `AGENTS.md` §4.5** so it stops being rediscovered: whenever source
and slot aspects differ, set an `object-position` — and read where the subject
actually is rather than guessing. Rendering the image with guides every 10% takes
about a minute and gives you the number.

### And the same slide was still telling people the wrong thing

Its DO list read **"Warm color grade."** That is precisely the instruction v2.14.0
removed from seven files — but this copy was **hardcoded into the slide**, so a
sweep of the prompt seeds never touched it. The list now reads *"Colour from
wardrobe, not from a grade"* and *"Bright, high-key, neutral white balance."*

Worth naming the lesson: **fixing a rule in the docs does not fix the places that
already quoted it.** Grep the decks and templates too, not just the guidance.

Patch — one bad default, four crops, and a slide that contradicted the release before it.

## 2026-09-17 — Our own prompt template was telling everyone to grade the photos wrong (v2.13.0 → v2.14.0)

### The line that poisoned every batch

`PROMPTS.md` told anyone generating imagery to use a **"warm colour grade"** and to
avoid a "cool-blue grade." So that is what came back: amber, shadowy, murky.

That instruction is **wrong**, and the brand's own Visual Identity deck proves it.
The reference photography on slides 25–28 is **bright, high-key and clean, on a
neutral white balance** — windows blown out to white, open shadows. **Colour comes
from saturated wardrobe and solid backdrops, not from a grade.** Nobody had checked
our prompt seeds against the actual brand canon.

It had also **spread into six other files** — the one-pager template, the social-tile
template, the brand tour (both the source and the standalone export), the
placeholder card, and the portable social brief. Every deck built from those
inherited the wrong instruction. **All seven corrected.**

### There are four photography categories, and we only had one

The VI deck defines four, each with its own technical spec. We documented none of
them, so the whole library was one note repeated:

| Category | What it is | Technical |
|---|---|---|
| **Digging Stories** | The work. 2–5 people, diverse, discussion in the office | Medium shot · eye level · f/4–f/5.6 · natural light |
| **HA Moments** | The culture. Celebration, office activity. **Phone-shot explicitly allowed** | Natural light · candid |
| **Storyteller · Business** | Portrait. Emotion, confidence | 50–80mm · f/5.6 · **loop lighting** · **solid studio backdrop** |
| **Storyteller · Creative** | Portrait. Personality, accessories | Same, creative posing |

Also confirmed from the source: **"no suit and tie" is official policy**, stated on
three of those four slides. It is the house lean, not an absolute.

**The library is now 35 photographs** across all four: 13 interiors, 10 city shots
(one per office `hoffman.com` lists), 6 HA Moments, 6 Storyteller portraits on solid
brand backdrops.

**And the posing rule survived the correction.** Bright and warm does *not* mean
posed. The people in these are absorbed in an actual task, frequently with their
backs to the lens, cropped by the frame edge, overlapping at different distances.
What got dropped was the *over*-correction — the slumped, unglamorous, gloomy
version from v2.13.0, which had swung past documentary into miserable. The target
is both at once: **unposed and genuinely warm.**

### The emoji gallery was lying on three of its four tabs

- **Flat showed Color.** There was no local `flat/` folder, so every Flat tile
  404'd and fell back silently. Microsoft's Color style is gradient-heavy and
  glossy, which is why it looked like 3D. **75 Flat SVGs now vendored** (344KB), so
  the tab shows what it says.
- **"Color" is a confusing label** when the real choice is 3D or 2D. **Renamed 2D.**
  The API value stays `color` — that is Microsoft's own name for the style.
- **3D was the fourth tab** despite being the documented default form. **It is now
  first, and selected on load.**
- **Animated showed 51 stills.** Only **24 of the 75** genuinely animate; the rest
  have no APNG upstream and degraded quietly to a static image. The tab now lists
  only the 24 and says so in the count.

### And a second page for the other 1,520

The curated 75 exist because of a rule — the vocabulary an agency deck needs, in
four groups. Browsing 1,595 invites picking off-vocabulary. But sometimes the right
emoji genuinely is not in the set, and "it isn't in our picker" was not a helpful
answer.

**`preview/fluent-emoji-library.html`** — all **1,595**, searchable, lazy-loaded,
click-to-copy. The **75 vendored ones carry a lime badge**, because only those work
offline; the **310 that accept a skin tone** are marked. The curated picker stays the
front door and links across. The index is generated from the pinned commit and
ships as **`.js`, not `.json`, on purpose**: a `fetch()` of a local JSON is blocked
by CORS under `file://`, which would break the page in the Design System pane and
for anyone who just opens the file.

### The colour ratio, settled

Slide 21 of the VI deck sets navy 30 · lime 30 · violet 10 · purple 10 · aqua 10 ·
teal 10. `AGENTS.md` Section 7 says that ratio does **not** apply to decks. Both are
staying: the ratio is right for web, and wrong for slides, where colour carries
section structure. **Reviewed and kept as a deliberate slides-only exception**, now
written into Section 7 so nobody "fixes" it back.

Minor — a wrong instruction removed from seven files, three categories of
photography that never existed, and an emoji picker that stopped lying.

## 2026-09-17 — Writing "candid" in a prompt produces a stock photo of candidness (v2.12.0 → v2.13.0)

All 22 photographs are replaced. The old ones said *candid documentary, no
staging* and came back as the stock-library impression of candid: people walking
abreast, evenly spaced, turned toward each other, smiling, dead-centre, nothing
in the way. That is not a candid photo. **It is a pose of candidness**, and the
words *candid* and *no staging* actively produce it, because that is what the
caption on a million stock images says.

**Four moves break it, and every one has to be spelled out** — they are now
`PROMPTS.md`, and `AGENTS.md` Section 3.5 points at them:

1. **Give them a task, not a verb.** Not "walking and talking", not
   "collaborating" — a specific thing with a purpose and an awkward bit. Stowing
   a helmet under a scooter seat. Taking a bag of kopi across a counter. Shaking
   rain off a collapsed umbrella under an awning. Threading a bike lock while a
   backpack pulls you off balance. **The awkwardness is what sells it.**
2. **Say nobody is aware of the camera.** In those words. A subject who knows
   they are being photographed stands differently, and the model draws that.
3. **Put something in the way.** *Shot past the out-of-focus scooter / shoulder /
   vending machine / handlebars in the near foreground.* A clean unobstructed
   view is the signature of a photographer who was allowed to set up. An
   obstruction says somebody was just standing there.
4. **Break the composition on purpose.** Symmetry reads as art direction.

And name the failure modes as explicit negatives, because they are the defaults:
`no group walking abreast, no arranged huddle, no smiling at the lens, no
symmetrical clean framing`.

The difference is the whole point of the section. The Tokyo shot is no longer two
people walking — it is an older man bending slightly at a doorway to hand over a
document folder while the younger one is already half-turned to go, photographed
from across the street past a vending machine. The Kuala Lumpur shot is three
people who have ducked under an awning out of sudden rain, one shaking out a
collapsed umbrella. Nobody in any of the 22 is looking at the camera.

**Also: let the room be cluttered and let people be ordinary.** A cardigan over a
chair back, mismatched mugs, crossings-out on a notebook page, a crooked lapel
mic, a coffee going cold. The stuff of a room does more for believability than
the room does.

Filenames are unchanged, so the brand guidelines deck picks up all ten
replacements without an edit — verified, all references resolve.

Minor — a rule that turns "candid" from a wish into four instructions.

## 2026-09-17 — The brand mark could not be drawn in the brand's own navy (v2.11.0 → v2.12.0)

### The Brand Mark Studio never had navy in it

Not a rendering bug, not a contrast filter being clever. The letter palette was a
hand-typed list, and **navy simply was not on it**:

```js
const BASE_STOPS=['#D2EB00','#CB65FF','#6103B9','#86FFF1','#E4E9EF','#FAFAF7'];
```

Lime, violet, purple, aqua, a grey, paper. **Teal was missing too**, and
`#E4E9EF` — which is navy-100, a *tint*, not a brand colour — was in there
instead. So the one tool for making an animated Hoffman wordmark could render it
in any colour except the primary.

**The palette is now the brand's own ring**, ordered as a hue journey so the
gradient mode actually travels: lime → aqua → teal → **navy** → purple → violet →
paper. Ink is deliberately left out — it is `#0E1C2B`, navy-900, visually navy's
shadow, and a navy→ink gradient segment is a dead stretch where nothing appears
to change.

**Two rules decide what survives on a given background:**

1. **The background's own colour is always dropped.** Obvious, and it was already
   there.
2. **A contrast floor of 3:1 — but only on dark fields.** This asymmetry is
   deliberate and it is the whole trick. A *light* letter on a *light* field is
   soft but still plainly a letter. A *dark* letter on a *dark* field is simply
   gone. So white keeps every brand colour, and black drops navy, teal and purple.
   Which is exactly what was asked for.

"Dark" is set at luminance **0.15, not 0.5**. A contrast ratio only measures
luminance, so at 0.5 the violet background counted as dark and threw away lime
and paper as "low contrast" — when in fact they are wildly different *hues* and
perfectly readable. Measured results:

| Background | Letters in the rotation |
|---|---|
| White / Paper | Lime, Aqua, Teal, **Navy**, Purple, Violet — everything |
| Black | Lime, Aqua, Violet, Paper |
| Navy | Lime, Aqua, Violet, Paper |
| Violet | Lime, Aqua, Teal, **Navy**, Purple, Paper |

**And on navy-700, since it keeps coming up:** `--tha-navy-700` is `#182D43`. That
is the *same hex* as `--tha-navy`. It is an alias inside the tint scale, not a
separate colour, and nothing in the studio is labelled that any more. The second
dark swatch is **Ink** (`#0E1C2B`, navy-900), which is a real token — it is the
body-text colour on light. It now says so on hover instead of naming a scale step.

### Photography that looks like the market it is about

We have offices in ten cities and most of them are in Asia. Every photograph in
the system was an interior — a modern office that could be anywhere, which is the
same as being nowhere. A Seoul client and a Taipei client were being shown the
same non-place.

**Ten outdoor street shots, one per office `hoffman.com` actually lists today**,
in `assets/photography/cities/`. Not landmark postcards — the test is whether
someone who lives there thinks *that's my street*, and that comes from ordinary
texture. Taipei is scooters and rooftop water tanks under banyan trees. Hong Kong
is trams and bamboo scaffolding. Bangkok is the Skytrain line and orange
motorcycle-taxi vests. Singapore is five-foot ways and lanyards.

**New rule, `AGENTS.md` Section 3.5 — when we show a market, show THAT market.**
The useful half of it: **specify the wardrobe, not the race.** Ask an image model
for an ethnicity and it hands back a caricature. Ask it how people in that city
dress for work and it hands back the city — because Seoul's oversized monochrome
tailoring, Taipei's relaxed earth-toned wide-leg, a Beijing CBD blazer and
Singapore's short sleeves genuinely do not look alike. The per-city street and
wardrobe notes are now a table in `PROMPTS.md`.

Two other things that give a fake away instantly, both now written down: **a
blazer on a tropical pavement at noon**, and **legible signage** — generated
lettering is always gibberish, so it gets asked for distant and out of focus.

Cast honestly where a market is plural. Singapore, Malaysia and Indonesia are
genuinely multiracial and the pictures are too, tudung and hijab included,
because that is simply what people wear to work there.

**No European city, on purpose.** Hoffman's own Europe locations page is a 404
right now, so there is no address or district to work from. Better a gap than an
invented office.

Three of the ten came back suit-heavy — Hong Kong, Tokyo, Beijing — and they are
staying that way. Central, Kyobashi and the Beijing CBD really do dress like
that, and the house lean away from suits is a lean, not a rule.

### Housekeeping

Three of the twelve interior photographs shipped in v2.11.0 were **over the
Design Master's 256 KiB per-file limit** and would have been rejected on sync.
Re-encoded; all 22 photographs now clear it, averaging 206 KB.

Minor — the primary colour restored to the tool that draws the mark, and a
photography set that knows where it is.

## 2026-09-17 — The deck that says "photography encouraged" was borrowing its photography (v2.10.3 → v2.11.0)

The brand guidelines spend a whole section arguing that we are **not** a
no-photography brand — candid, natural, human first, real rooms and real people.
Then the imagery pages showed **four hotlinked Unsplash photos** and **six empty
grey placeholder boxes.**

Three things wrong with that, in rising order of embarrassment:

1. **It wasn't ours.** Stock photos of strangers, illustrating a rule about
   showing real work.
2. **It needed wifi.** Hotlinked images load from someone else's server. Present
   from a hotel conference room, export to PDF on a plane, open the file in two
   years after Unsplash reorganises its CDN — grey boxes.
3. **The crops were bad.** `object-fit` was doing whatever it liked, so a couple
   of them cut heads off. That was the actual thing that got noticed.

**So the deck now carries its own photographs.** Twelve of them, in
`assets/photography/`, generated from the **photography seed prompt already
written in `PROMPTS.md`** — used verbatim, not improvised, which is the entire
point of having the seed written down. Candid documentary, natural window light,
warm grade, eye level, no stock-photo posing. Team conversation, spokesperson
portrait, office environment, product in context, the glass wall at dusk,
presenting to a room, a portrait by a window, a notebook close-up, a laugh in the
kitchen, a video call, the office at dusk, an open-plan discussion.

- **All four Unsplash hotlinks are gone**, replaced with local files. The deck is
  now genuinely offline-safe: zero external image requests.
- **Six placeholder slots are filled** — the full-bleed, the split, the portrait
  and the three-up montage. Their placeholder chrome (the little icon, the
  caption stub, the prompt hint) is stripped out with them, because a filled slot
  that still shows its own instructions looks like a mistake.
- **One placeholder is deliberately left in.** Slide 46 is the page that *teaches*
  what a placeholder is and how to fill it. Filling it would have deleted the
  lesson.
- **2.7MB for twelve**, averaging 232KB — optimised, so the deck stays a file you
  can email.

### And a page for the illustration half, with the prompt on it

Photography shows real people and places. **Illustration carries the concept** —
the tension, the choice, the why-now — and the deck had no page explaining the
one we actually use. So there's a new slide, **45b**, and it does three things:

- Names the look: flat vector, paper-grain texture, small warm palette, figures
  with dot eyes and an angular nose in profile, one clear metaphor, lots of air.
- Credits where it comes from: **storytelling.hoffman.com**, our own editorial
  illustration. Not a style we invented for a slide.
- **Prints the master prompt in full, on the slide.** Not a link to it, not "see
  the docs" — the actual paragraph, in mono, in a navy block, so anyone can read
  it off the screen or copy it out of the file and paste it into whatever image
  AI they have open. Add one subject line to the end and you get something that
  matches. Twelve worked examples live in `assets/house-style/` for anyone who
  wants to see it land before they try.

The deck is **59 slides**, in both the presenting build and the print build.

### Three counts that had gone stale

Caught while updating the asset tree. v2.10.0 added the media-and-press emoji and
never went back to update the tallies, so the docs said **67** where the folders
hold **75** — `AGENTS.md`'s vendored line (twice) and `assets/emoji/3d/README.md`.
`README.md` also still described `house-style/` as **3 reference samples** when it
has held **12 worked examples** since v2.10.0. All corrected. The two *historical*
mentions of 67 in `AGENTS.md` — "it was 67 for two months" and "43 of the original
67 were silently stills" — are statements about the past and are still true, so
they stay.

Minor — a new asset family, a new page, and a brand book that now practises what
it preaches.

## 2026-09-17 — The playground's contrast lab was arguing with its own maths (v2.10.2 → v2.10.3)

The contrast lab read **white on navy, 13.43:1, PASS** while rendering **black
text on no background.** A demo whose whole job is proving a rule, disproving
itself.

**The cause is one line in the template engine.** `compileAttr()` has two paths.
If an attribute is *exactly* `{{ x }}` it returns the raw value — so a style
**object** arrives as an object and is applied properly. If the attribute mixes a
binding with static CSS, it falls through to `.join("")`, and an object
stringifies to **`"[object Object]"`**:

```html
style="{{ cSample }} display:flex; …"   →   "[object Object] display:flex; …"
```

That is not valid CSS, so the browser discards the lot. It explains all three
symptoms at once — no background, no colour, and a panel that never became a
flexbox.

- **Four elements were written that way**, and all four are now the binding
  alone, with their static CSS merged into the bound object: the contrast
  specimen, the type-scale rows, the whitespace pad and the copy button. The
  other **74** style bindings were already whole-attribute and were never
  affected — the blast radius was 4, not 78.
- **Worth knowing for anything built on this engine:** a style **object** must be
  the entire attribute. Mix it with static CSS and it silently stringifies. It
  fails quietly, and it only fails outside Claude Design, where the template is
  compiled ahead of time rather than hydrated live.

**Also brought two screens up to date.** The tour predates several releases and
had simply never been told:

- **The ship-it checklist gained the title rule** — *"Titles state the point, not
  the topic (Soundcheck)"*, first in the list, which is where it belongs.
  `CHECKLIST.md` has gated this since v2.8.1; the playground never did.
- **The emoji screen now says 3D is the default form**, and that a functional
  symbol comes from the 1,595-icon set rather than an emoji.

**Known and not fixed:** four `src="{{ … }}"` bindings fire a request for the
literal placeholder before hydration — four 404s per load. The images recover, so
this is wasted requests rather than broken output. Fixing it needs an engine
change, not a template one.

Patch — one real bug with a wide lesson, and two screens caught up.

## 2026-09-17 — Every preview card was unscrollable on the published site (v2.10.1 → v2.10.2)

The Fluent emoji gallery could not be scrolled. Its content is 4,550px tall in a
1,066px window, and `html` and `body` both carried `overflow: hidden`.

Not the gallery's bug — **`preview/_card.css`**, which all **28 preview cards**
share. It sets `width: 700px` and `overflow: hidden` on `html, body`, and that is
right for the Design System pane, where a card renders inside a fixed-size frame
and is meant to be a cropped thumbnail.

It stopped being right in **v2.8.7**, when GitHub Pages went live and every one of
those cards also became a standalone page. In a real browser tab those two rules
mean: you cannot scroll, and the page is pinned to 700px however wide your screen
is. Self-inflicted, and it applied to all 28 — the gallery is just the tallest, so
it is where it showed.

- **`overflow: hidden` → `overflow-x: hidden`.** Vertical scrolling now works
  everywhere. Horizontal clipping, which is what the rule was actually for, is
  kept.
- **The 700px width now only applies below 760px.** Opened in a tab, a card uses
  the real viewport; inside the pane the frame is the card's own declared
  viewport, so a card that declares a wider one (the gallery is 980, the
  illustration library 1100) finally fills it instead of being pinned narrow.

Patch — one shared stylesheet, 28 cards fixed.

## 2026-09-17 — The site has a front door again, and it opens links in new tabs (v2.10.0 → v2.10.1)

**Two problems, one fix.**

### The Pages homepage was a 404 — and v2.8.7 caused it

Adding `.nojekyll` stopped Jekyll from silently dropping `_card.css`. It also
stopped Jekyll rendering `README.md` into the site root, which is the only reason
that root ever worked. So since v2.8.7 the homepage of the published site has
been GitHub's **"Page not found"**. Every deep link kept working, which is
exactly why nobody noticed.

### And `target="_blank"` cannot work in a GitHub README

Asked to make the README's links open in new tabs. It is not possible, and worth
recording so nobody tries again. GitHub's HTML sanitiser strips it. Sent through
their own markdown API:

```html
<!-- in  -->  <a href="https://example.com" target="_blank" rel="noopener">test</a>
<!-- out -->  <a href="https://example.com" rel="nofollow">test</a>
```

`target` and `rel` are both removed and replaced with `rel="nofollow"`. No
markdown or HTML syntax gets around it, on any README, for anyone.

**So: `index.html`.** A real landing page at the site root, which fixes the 404
and is a page we control — so every one of its **31 links opens in a new tab**,
which is what was actually wanted. It carries the same index as the README
(start here · checking a decision · tokens · components), is built from the
system's own tokens and fonts rather than describing them, and every link was
verified against a real file before shipping.

**[thehoffmanagency.github.io/hoffman-agency-design-system](https://thehoffmanagency.github.io/hoffman-agency-design-system/)**

Patch — a missing page restored and a platform limit documented.

## 2026-09-17 — A press vocabulary, an illustration library, and a rule that was stated too hard (v2.9.0 → v2.10.0)

### The emoji set had no press in it

Asked why the curated set was 67, the honest answer turned out to be: **because
that is how many entries someone typed into the registry.** No criterion was
recorded anywhere — not in a doc, not in the manifest, not in the commit. The
number got quoted back for two months as though it meant something.

Worse, checking what it covered: **no newspaper, no microphone, no camera, no
television, no satellite.** A communications agency whose emoji set could draw a
wrench but not a press interview.

- **Eight added:** newspaper, rolled-up newspaper, studio microphone, television,
  movie camera, camera, satellite antenna, speaking head. Both 3D and 2D colour,
  same MIT source and pinned commit. 372 KB.
- **The criterion is now written down** in Section 8, next to the vendoring
  principle: the vocabulary an agency deck needs, in four groups — **the work**,
  **the outcome**, **the people**, and **the medium we work in**. That last group
  is the one that was missing. Add against the groups, not by taste. **The count
  is a consequence of the criterion, never a target.**
- **Five miscategorised entries fixed.** Brain and Eyes were filed under "Hand
  gestures", Speech and Thought balloon under "Smilies", Seedling under
  "Animals". The gallery groups by category, so those were visibly wrong.

### The illustration style had a prompt but no evidence

`IMAGERY.md` already documented the house style properly and carried a reusable
prompt prefix. What it lacked was anything to look at — three legacy samples and
no worked examples.

- **`assets/house-style/examples/` — twelve illustrations, each with the exact
  subject line that made it**, generated *with the documented prefix* so the
  library doubles as proof the prompt works. Concepts an agency deck actually
  reaches for: the myth, the audience, finding the story, the proof, the choice,
  signal in the noise, complexity into clarity, partnership, the obstacle, reach,
  time, the detail that matters.
- **[A live library card](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-illustration-library.html)**
  with the prefix at the top and a **copy-the-full-prompt button** on every
  example — paste straight into any image AI.
- **`prompts.json`** alongside, so the set is machine-readable too.
- **The source is credited at last:** the look is Hoffman's own editorial
  illustration from [storytelling.hoffman.com](https://storytelling.hoffman.com)
  and *The Great Myth of Storytelling in Business Communications*.

Two of the twelve — the fork and the noise field — came out more painterly than
the flat-vector house look. Kept, because a reference library that only shows
perfect hits teaches nothing about the edge of the style.

### And a rule that was stated too hard

"Business-casual (**no** suits-and-ties)" read as a ban across `README.md`,
`PROMPTS.md` and the guidelines deck's DON'T list. It was never meant as one.
Business-casual is the **lean, because we work in tech** — a suit is fine when
the subject or the sector calls for one, and illustration is looser still since
those are caricatures rather than photographs of real people. Corrected in all
five places.

Minor bump — new assets and clarified rules; nothing invalidated.

## 2026-09-17 — Titles stop wrapping into empty space, and the default emoji style finally exists locally (v2.8.9 → v2.9.0)

**Two things, both cases of the system contradicting itself.**

### Titles wrapped while half the slide sat empty

"Six ways to *break* the brand." broke after "the" and dropped "brand." onto its
own line, with roughly 730px of slide doing nothing to its right. Not a copy
problem — a `max-width:20ch` cap on the heading. Measured: the line needs 1102px
and was capped at 1043px. **It wrapped 59px short.**

That cap is one of 146 across the system, set in `ch` between 9 and 26, clearly
eyeballed per slide. Measuring every one of them: **19 wrapped, and 11 of those
missed by 15% or less** — one by 16px. Those are accidents, not design.

- **`text-wrap: balance` on every heading**, in both brand-book builds and the
  deck template. Where a title genuinely needs two lines, the break now lands
  evenly instead of orphaning one word. This is the part that keeps working when
  the copy changes.
- **The marginal caps raised to what their own text needs.** Titles that were
  deliberately multi-line — the voice list, the Storyline explainer — are left
  wrapping, because that is a design choice rather than an accident.
- **The deck template's caps had a floor put under them.** They ran as tight as
  9ch, which cannot hold the ≤8-word title Section 5 asks for; 24 of them are now
  at least 20ch. This is why new decks inherited the problem. Raising a
  `max-width` is safe — it can never push a title past its own container.
- **`AGENTS.md` Section 2.5** now says it outright: a `ch` cap is a reading
  *measure*, never a line-break control. If a title wraps while the right of the
  slide is empty, the cap is wrong, not the copy.

### The default emoji style wasn't in the building

Section 8 has said **"3D style first"** since v2.6.0. This repo vendored 2D
colour and animated — and **no 3D at all**. So the documented default was
CDN-only, and every offline deliverable silently fell back to 2D colour without
anyone being told.

- **`assets/emoji/3d/` — the curated 67, 2.2 MB**, from `microsoft/fluentui-emoji`
  (MIT, © Microsoft), pinned to the same commit the injector already uses for
  every other static style. Base skin tone only. The injector needed no changes;
  it was already looking in that folder.
- **Attribution in `assets/emoji/3d/README.md`** and provenance recorded in
  `animated-manifest.json`, alongside the other asset families.

### And the rule that should have prevented both

> **Vendor what an offline deliverable needs at the documented default.
> Everything else stays upstream with a documented fetch path.**

Written into Section 8. An offline deliverable cannot reach a CDN, so what it
needs must already be in `assets/`. Anything a browser renders can come from the
CDN. That test is why 3D belongs here (2 MB) and the full animated library does
not (746 emoji, 550 MB–1 GB, which would make this repo 25–45× bigger for
everyone who clones it). **Animated GIFs do work in PowerPoint** — an offline
deck can absolutely use motion; fetch the one you need and embed it.

Minor bump — a new asset family and a new rule; nothing existing is invalidated.

## 2026-09-17 — Brand Mark Studio: five fixes, including letters that turned invisible (v2.8.8 → v2.8.9)

- **Letters can no longer vanish into the background.** Pick a lime background
  and the rotation would cheerfully cycle a letter to lime, on lime. The palette
  is now built *against* the chosen background: any colour too close to it is
  dropped from both the gradient and the letter-by-letter mode, and the gradient
  re-closes its loop around what's left. Paper drops two — itself and navy-100,
  which is near-white and was almost as bad.
- **CJK typefaces.** M PLUS 2 (the brand's Japanese face), plus Noto Sans JP, TC,
  SC and KR. They already load from the shared stylesheet; the Studio just never
  offered them. Italic is disabled for those faces rather than fake-slanted,
  because none of them have a true italic.
- **Libre Baskerville now selects italic and un-bolds itself.** That is how the
  brand actually uses it — italic only, never upright as display. Both toggles
  still work; it just starts where you were going to put it anyway.
- **The custom-colour control stopped pretending to be a swatch.** It was an
  eleventh square in the row, indistinguishable from a preset, so nobody knew it
  opened a picker. It is now its own labelled control — a dashed chip reading
  **+ Custom colour** with the current hex beside it — and it lights up when it
  is the active background.
- **Two background swatches were misnamed.** `#182D43` was labelled "Navy 700"
  when it *is* the brand navy (`--tha-navy` and `--tha-navy-700` are the same
  hex), and `#0E1C2B` was "Navy hero" when it is navy-900, the ink. Both are real
  palette colours; only the labels were wrong.

Patch. Fixes to one tool; no rules, tokens or templates changed.

## 2026-09-17 — An index of everything you can open, and the brand tour actually works offline (v2.8.7 → v2.8.8)

**The README now has a front-page index of every live page**, ordered by how
often you'd want it rather than by folder. Start here (the guidelines deck, the
interactive tour, the Brand Mark Studio) · checking a decision (colour pairings,
contrast matrix, surfaces, emoji gallery) · tokens · components and brand assets.
Each row says what the thing is *for*, not just what it's called. Thirty-one
links, every one verified against a real file.

**And `Hoffman Brand Tour.html` is finally a real standalone.** The old one had
been broken in public since July — a pre-v2.2.0 export whose colours resolved to
nothing, whose fonts fell back to serif, and which logged a wall of errors. The
v2.2.0 fix never reached it because the rebuilt file was too big for the sync API
and nobody re-exported it by hand.

Rebuilt from the source template, which was healthy all along:

- **7 fonts subset and inlined as base64 woff2.** Subsetting is what makes this
  possible at all — Poppins Regular goes from 160 KB to 8 KB, a 95% cut, with no
  visible loss.
- **30 logos and marks inlined as data URIs**, plus a `window.__resources` map
  carrying all **76 annotations and 10 logo colourways** that the tour looks up
  at runtime.
- **Both scripts inlined.** No bundler wrapper, so there is no JSON-unpacking step
  left to fail — which is exactly how the old one died.
- **Verified from an isolated directory** with no `assets/` and no `fonts/`
  alongside it: renders correctly, real Poppins, real palette. Nothing relative
  can resolve there, so it is genuinely self-contained.

1.2 MB, which is the honest price of one file that needs no network. It is
**larger than the 256 KB sync limit, so it lives in this repo only** — that
constraint is what broke the file in the first place, and it is better named than
worked around.

Patch. A README index, and a broken artifact replaced with a working one.

## 2026-09-17 — The preview cards are now live pages, not source files (v2.8.6 → v2.8.7)

The Brand Mark Studio link went to GitHub's source view, which is a wall of HTML
and not a tool. Fixed properly: **GitHub Pages is on**, so every static surface in
this repo now has a real URL.

- **[The Brand Mark Studio](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-mark-studio.html)**
  opens and runs. Exports work natively, because a real browser allows the save
  dialog that a sandboxed embed does not. This is the third attempt at making
  that export reliable (see v2.4.0–v2.4.3) and the first one that didn't have to
  fight a host for it.
- **All 28 preview cards** — the contrast matrix, the colour pairings, the emoji
  gallery, every token card — plus the brand guidelines deck, are live at the
  same base URL.
- **`.nojekyll` added**, and it matters. Pages runs Jekyll by default, and Jekyll
  silently drops anything whose name starts with an underscore. That would have
  taken out `preview/_card.css` — which every preview card loads — and
  `_ds_bundle.js`, the compiled components. The cards would have rendered
  unstyled with no error anywhere.

**Considered and rejected: publishing the Studio as a Claude artifact.** That
sandbox blocks page-initiated downloads, including blob URLs, so all three export
buttons would render, look clickable, and do nothing. Artifacts are also private
by default, so a public README couldn't link one. The v2.4.x series is the record
of fighting that exact sandbox; no reason to re-enter it.

Patch. Hosting and links; no rules, assets or templates changed.

## 2026-09-17 — Brand Mark Studio gets a front door, and a housekeeping sweep (v2.8.5 → v2.8.6)

**The Brand Mark Studio has a section on the README now.** It was mentioned in a
routing table and a line of the file tree, which is not the same as being
findable. It types any word into the animated brand hello and exports it as APNG,
GIF (the PowerPoint-safe one) or MP4/WebM, all encoded in your own browser. The
section says what each format is for and how to open it — GitHub renders the
source, not the tool, so you download the repo and open the file.

**Then a lint pass over the whole system.** Most of it came back clean: every
internal link resolves, every relative asset path resolves, and the counts for
icons, annotations, emoji, fonts, logos and deck slides all match the filesystem.
What didn't:

- **Two dead `npm run` references.** v2.3.2 deleted the Node scripts and its own
  entry claims it removed "every dangling `npm run` reference in the docs." It
  missed two — one in `README.md` and one in `AGENTS.md`. Both now point at the
  compiler, which is what actually does the validating.
- **`SKILL.md` still had yesterday's misleading emoji line.** v2.8.5 corrected
  the "24 of 67" framing in three places and missed the fourth.
- **The checklist never gated the AAA rule.** v2.7.2 raised display type to AAA
  (ratio ≥ 7) and threaded it into `AGENTS.md` Section 7 — but `CHECKLIST.md`,
  the file whose entire job is stopping things shipping, still only tested AA. A
  rule nothing checks is a suggestion.
- **One wrong number.** Section 14 said `Deck.dc.html` labels "all 48 slides." It
  has 50 — 48 layout codes, with L01 Cover appearing three times as variants.

Patch. Corrections and one new README section; no rules changed.

## 2026-09-17 — The animated emoji library is huge; we were describing our own cupboard (v2.8.4 → v2.8.5)

"Only 24 of the 67 curated emoji actually animate." True, and badly misleading —
it reads as though almost nothing animates. What it actually described was *our
local cache*, not the library.

Microsoft animates **746 emoji** in `microsoft/fluentui-emoji-animated`. This
repo carries 24 of them, vendored for offline work. Those are wildly different
numbers doing wildly different jobs, and the rule was quoting the small one as if
it were the ceiling. Anyone reading it would reasonably conclude the animated set
was a lost cause and stop looking.

- **The rule now leads with the library, not the cupboard.** If the emoji you
  want isn't in `assets/emoji/animated/`, that is a gap in our cache, not proof
  it doesn't move — go and fetch it from upstream. The manifest still does its
  real job: telling you which *local* files genuinely animate, after 43 silent
  stills were removed in v2.7.0.
- **Softened the list of "does not move" emoji** to say those are stills *in the
  local set*, and to check upstream before concluding any given emoji has no
  animated version.
- Corrected in `AGENTS.md`, `README.md`, and both brand-book builds.

**Also: icons are now stated as the default, not just the option.**
`assets/icons/` — 1,595 Fluent **Flat** SVGs from `microsoft/fluentui-emoji`,
localised — is what you reach for whenever a design needs an icon or a functional
symbol, unless the brief names a different set. The rule existed; it just read as
a suggestion rather than the default it is.

Patch. Corrections to how two existing rules are stated; nothing new, nothing
invalidated.

## 2026-09-17 — Credits, and the brand book stops teaching a rule we reversed in July (v2.8.3 → v2.8.4)

**The demo surfaces had drifted, and badly.** The brand book — the 58-slide thing
you hand someone to explain this system — was still teaching *"static colour is
the default form"* for emoji. We reversed that in v2.6.0. In July. So for two
months the document explaining the system has been confidently contradicting it,
to an audience with no way of knowing. The interactive tour had the same bug in
its code, falling back to 2D colour where canon says 3D.

- **Brand book, slide 39.** 3D is the default form, 2D colour the fallback, Flat
  for functional icons and never for the storytelling beat. Plus the caveat that
  only 24 of the 67 curated emoji genuinely animate — check the manifest before
  you promise anyone motion.
- **Brand book, slide 33.** Titles state the point (Soundcheck), added to the
  type rules where it belongs.
- **Interactive tour.** The emoji cast falls back to 3D now, not 2D colour.
- **Both closing surfaces** carry a colophon.

**Credits.** The system has an author and now says so: a small line at the foot
of each document, the standard `author` field in `package.json`, and a header
comment on the token file. Where a file came out of Takeo Apitzsch's fork, it
says that too — his work, his name on it.

**Known, and not fixed here.** The standalone `Hoffman Brand Tour.html` in this
repo is a pre-v2.2.0 export. Its colours resolve to nothing, its fonts fall back
to serif, and it logs a wall of bundle errors — the exact bug v2.2.0 fixed in the
source template. The fix never reached the export, because the rebuilt file was
too large for the sync API's 256 KB limit and nobody ever re-exported it by hand.
The source template is correct and always was. **Re-export from Claude Design to
fix the standalone** — a hand-patch cannot do it.

Patch. Credits and corrections to demo surfaces; no rules changed, no new surface.

## 2026-09-17 — Got rid of the § symbol (v2.8.2 → v2.8.3)

`§` is the section sign. It comes out of medieval manuscripts and it lives today
in statutes, contracts and academic citation — German law is absolutely covered in
it. It is not a software convention and never has been. Nobody writing code types
`§16`; they write "section 16", or they just link to the thing.

Which meant this design system — read by designers, account people, and whoever
needs to build a deck by Thursday — was punctuated like a tenancy agreement.

So all 146 of them, across 25 files, are now "Section 10" and "Sections 1–12".
The numbers stay, because the numbers are the useful part: they're stable anchors
that survive a section being retitled, and anyone (or anything) can jump straight
to one. It was only ever the glyph doing nobody any favours.

Patch. Notation only — every reference still points at exactly the section it
pointed at before.

## 2026-09-17 — Rewrote this whole changelog in English (v2.8.1 → v2.8.2)

The old one was technically perfect and unreadable. Every fact in place, every
version accounted for, and sentences like *"the missing layer was the argument
underneath the design"* — which sounds profound right up until you ask what it
actually means.

It also assumed you'd already read the code. "Out-of-flow elements." "The `acTL`
chunk." All fine if you wrote the thing. Useless if you're a designer trying to
work out whether last week's update breaks your deck.

So all 23 of our own entries are rewritten. Same facts, same versions, same
decisions, same level of detail — just in words a person would say out loud.

Takeo Apitzsch's fork entry is left exactly as it was. It's his writing about his
own work, and putting it in someone else's voice would be a strange thing to do.

Patch. Only the words changed.

## 2026-09-14 — Turns out "default" means you have to wire it up everywhere (v2.8.0 → v2.8.1)

Shipped Soundcheck in the morning. By the afternoon it was the default for
exactly two kinds of work and nothing else.

Here's what "published but not actually the default" looked like. A one-pager
never loaded it. The pre-ship checklist said "Slides only." Section 10 said
"presentation," so documents were arguably out. And `LAYOUTS.md` — the file the
deck route sends you to *by name* — was still teaching the rule Soundcheck had
just replaced, only more firmly.

So the method sat in the repo being ignored by three of the four doors into it.
Now:

- **Section 10 says it outright.** Soundcheck is how titles get written here. Decks,
  one-pagers, print leave-behinds, anything else that lives on a fixed page.
- **One-pagers route through it**, with their own rule attached: headings state
  the point, not the topic.
- **The checklist covers decks *and* documents**, not slides only.
- **`LAYOUTS.md` stops arguing with Section 10.** Its old "editorial, not descriptive"
  block now teaches what Section 10 teaches. The worse conflict was the quieter one: it
  filed the headline under "hard caps, not targets" while Section 10 had just made ≤8
  words a budget you're allowed to negotiate with. The headline is a budget now.
  Eyebrow, body, bullet and stat are still hard caps, which they always were.

Patch. Nothing new — just the wiring that should have gone in the first time.

## 2026-09-14 — The system finally has an opinion about what a title is *for* (v2.7.2 → v2.8.0)

Until today this system could tell you your headline was too long, in the wrong
font and missing its italic — then wave through a deck where every slide was
called "Q3 Overview."

That's because Section 10 only ever described the moves. Ask a question. Do a two-beat.
Italicise the good word. Nobody wrote down the bit where the title is supposed to
*say something*. So you could follow every rule in here and still ship a deck
with the strategic clarity of a horoscope.

**New: `SOUNDCHECK.md`** — seven principles for the argument underneath the deck,
not just the words sitting on top of it. The one rule: don't use the title to
describe what's on the slide, use it to state the point the slide is making.

- **Work in two passes.** Sort out who's in the room and what the argument is,
  draft the titles as a run, *then* pretty them up. Polishing sentences cannot
  fix a wrong argument. You will find this out on a Sunday.
- **Evidence can come from your own material, from research, or from what the AI
  already knows.** Check anything uncertain, recent, or that someone might quote
  back at you in a meeting.
- **≤8 words is a layout budget, not a gag order.** If the true title doesn't fit
  the box, say so and offer a shorter line or a different layout. Don't quietly
  amputate the point to make it fit.
- **"One point per slide" counts ideas, not clauses.** "And" was never the test.

Written brand-neutral on purpose — no Hoffman examples, no house references — so
it travels to whoever needs it.

Minor bump. Nothing you've already built is suddenly wrong: every voice move Section 10
taught is still fine, it just can't do the whole job on its own any more.

## 2026-09-02 — Built the cards the rules kept pointing at, and one rule didn't survive it (v2.7.1 → v2.7.2)

v2.7.0 added three rules that each said "check this against the card" — and then
didn't ship the card. Building them was meant to be housekeeping. One of them
turned around and proved its own rule wrong.

- **The colour-pairing card gets a top tier: Display (AAA, ratio 7+).** Section 7 said
  passing contrast is the floor, while this card was still marking teal on cyan
  as simply fine. It now shows the real numbers and — the good part — applies its
  own rule to itself when picking an emphasis colour. On cyan it now picks purple
  (7.92) where it used to pick teal (5.96).
- **Section 7 was giving bad advice.** It told you to choose the pair with the widest
  luminance gap. That number separates nothing: teal-on-cyan and purple-on-cyan
  sit at 0.73 and 0.77, which is to say identical, and one of them reads like a
  rumour when projected. Their contrast *ratios* are 5.96 and 7.92. So the rule
  is now AAA for display type — an actual standard rather than a number we made up.
- **Two new cards.** Chips (ghost vs solid, each shown on a background it's
  genuinely for, with the caveat that the white fill separates from lime by hue
  alone). And tappable cards — hover one and watch, with the banned version
  sitting right next to it so you can see exactly what it did wrong.

Patch. New cards, one corrected threshold, nothing you've built needs redoing.

## 2026-09-02 — The motion rule was asking the wrong question (v2.7.0 → v2.7.1)

Wrote the motion rules on Tuesday. Broke them on Wednesday.

Section 16 said: animate position and fade, don't animate width and height, because
resizing a thing shoves everything around it. Fair enough. Then the linter
started flagging four animations that were completely fine — a sweeping
underline, a progress bar — and we spent an afternoon arguing with our own
rulebook about working code.

The rule was checking the wrong thing. It asked *which property are you
animating*. The real question is *can anything else move when you do*. If an
element floats above the layout rather than sitting inside it, you can resize it
all day and nothing shifts.

Patch. A clarification, not a new rule — if your animation already worked, it
still works, and now the linter agrees with you.

## 2026-09-02 — Thirteen things we only found out by actually building something (v2.6.0 → v2.7.0)

Built a real interactive deck against this system. It went fine, in the way a
house inspection goes fine. Thirteen findings, and they land in two piles: places
the rulebook said nothing so the build invented something, and places the
rulebook and the working code flatly disagreed. The code was right every time.

**New**

- **1,595 icons (`assets/icons/`).** This system had no icon set. None. It had 76
  hand-drawn marks, logos, storyline marks and emoji — and nothing at all for "I
  need a small symbol that means database." So every build made one up. Taken
  from Microsoft's Fluent set (MIT) and stored locally so offline files work.
  They're flat *colour*, not monochrome — about seven fills each, and those
  colours are the artwork. Don't repaint them.
- **A corner mark that survives a dark background (`assets/storyline-mark.svg`).**
  `storyline-navy-white.svg` is named after the mark and its box, not the thing
  you put it on — every path in it is navy. Put it on a navy slide and it
  vanishes. Which it did, silently, across five slides of a deck that shipped.
  The new file takes its colour from whatever you set, so one file covers every
  surface.
- **A manifest of which emoji actually move** (`assets/emoji/animated-manifest.json`),
  with licences and provenance for every asset family.

**Corrected**

- **Two-thirds of the "animated" emoji were stills.** 43 of the 67 files in
  `assets/emoji/animated/` were ordinary static images. The loader accepted them
  without a word, so a deck could ship a frozen hero emoji and nobody would find
  out until it was on a wall in front of a client. They weren't broken exports —
  Microsoft simply doesn't animate those ones. All 43 removed; the 24 that
  genuinely move stayed.
- **The instructions pointed at a repo with no animated files in it.** v2.6.0
  told you to fetch animated emoji from `microsoft/fluentui-emoji`, which ships
  none. They live in `microsoft/fluentui-emoji-animated`. Our own loader already
  knew this. The documentation was arguing with the code again.
- **"Prefer animated" vs "one moving thing every few slides" — settled.** They
  were never in conflict; they answer different questions. First decide *which*
  slots move at all (still roughly one every few slides, at the emotional peak).
  Then, inside a slot you've already chosen to animate, prefer the animated file
  if one exists. A deck that animates everything it can has misread this.

**New rules**

- **Section 14 — every slide names itself in the markup.** All 48 layouts sit at
  identical coordinates on a 1920×1080 canvas, so a review comment pinned to a
  spot on screen has no idea which slide it belongs to. A 15-slide deck came back
  from review with every comment floating free of its slide. Every slide now
  carries `data-screen-label="07 Action titles"` — plain HTML, survives a diff, a
  screenshot, a PDF and a comment thread.
- **Section 15 — tappable cards stay quiet until you point at them.** The system covered
  static slides in forensic detail and said nothing about interactive ones, so a
  build invented an affordance that broke four existing rules at once. One mark
  per card, faint at rest, and on hover the mark moves while the card itself
  stays exactly where it is.
- **Section 16 — a motion vocabulary.** Everything else here was specified; motion
  wasn't. So every build made up its own, and the linter and the rulebook had the
  same argument five separate times. Durations, stagger, where overshoot is
  allowed (small marks yes, paragraphs never), nothing loops, and
  `prefers-reduced-motion` is honoured.
- **Check your copy is current before you build.** Someone built an entire deck
  against a clone three versions old and got every single emoji wrong, with no
  warning at any point. Second time this has happened; the first is in the log
  from July.
- **A mark on an emphasised word takes a different colour from the word.** Both
  default to lime, so the underline erases itself.
- **An emoji next to a headline sits on the headline's line**, not floating
  beside it like a stray asset.
- **Passing contrast is the floor, not the goal.** Teal on aqua clears AA and
  still reads flat at display size.
- **Solid chip fills**, because the ghost chip disappears on a saturated
  background.

Minor bump. All additive — nothing that already worked stops working.

## 2026-07-23 — Emoji are brand assets, so here's how to actually use them (v2.5.0 → v2.6.0)

The docs said "static colour is the default form" and then stopped. No rule for
which style to use when, and nothing at all about what happens when your file has
to work without internet. `POWERPOINT.md` didn't mention emoji once.

- **Style order.** For storytelling moments — the hero beat, the big stat — 3D
  first, animated 3D where it earns it, 2D colour as the fallback. For functional
  symbols, Flat.
- **Offline files: download the file and embed it.** Native PowerPoint, Keynote,
  a PDF someone opens on a plane — anything that has to render without a
  connection gets the actual file, never a link. Web deliverables can use the CDN.
  Raw Unicode emoji as icons stays banned everywhere, forever.
- **`POWERPOINT.md`** gains a check for this in its finished-file validation,
  because "it looked fine on my machine" is how emoji go missing in a client
  meeting.
- **`ANTI_PATTERNS.md`** gains the obvious pair: hotlinked emoji in an offline
  file, and the wrong Fluent style for the job.
- **Also repaired some quiet drift.** The master had three wording fixes the repo
  never received — the tagline order, and the italic rule that allows the emphasis
  to be a phrase rather than one word. Adopted rather than overwritten; both sides
  match again.

Minor bump.

## 2026-07-23 — The Brand Mark Studio existed. Nobody could find it. (v2.4.3 → v2.5.0)

We built a tool that turns any word into an animated brand "hello," put it in
`preview/`, and then mentioned it in exactly zero of the files an agent actually
reads. Ask any AI for the animated wordmark and it would cheerfully hand-build
you one from scratch, badly.

It's now routed from every entry point — `AGENTS.md`, `LLM_ENTRYPOINT.md`,
`README.md` — with one standing instruction attached: **point the user at the
tool, don't hand-build the animation.**

Minor bump. New surface, nothing changed.

## 2026-07-23 — Chrome only lets you download one file per page load (v2.4.2 → v2.4.3)

That's the whole mystery, solved. Every version since v3 had the same symptom:
your first export downloads, every one after it silently doesn't. No error, no
prompt, nothing. Chromium permits exactly one script-triggered download per page
load and quietly bins the rest — and inside a sandboxed frame, the usual "allow
multiple downloads?" prompt never appears to tell you that's what happened.

So the Studio now spends that one download deliberately. The first export of a
session downloads itself; after that it stops pretending and shows you the routes
that have no limit — right-click the preview and save the image, use the video
player's menu, or use the green link's real save dialog.

Also added a **diagnostics strip** under the panel: a rolling seven-line log of
what was exported, how big it was, whether the download fired or was skipped, and
any error. Sandbox problems are now visible on the page instead of being guessed
at over WhatsApp.

## 2026-07-23 — Stop fighting the host (v2.4.1 → v2.4.2)

Field report: inside the claude.ai artifact sandbox, even the shiny new download
*button* from v2.4.1 was getting swallowed. And turning the link into a button
had quietly removed the one method that always worked — right-click, save link as.

New approach: when an export finishes, the finished file simply appears in the
page. APNG and GIF render as a live preview; MP4 and WebM get a real video
player. Then you save it the way you save any image on the internet, because no
host on earth can intercept a right-click on visible content.

The preview doubles as proof the file isn't corrupt — which, see the next entry,
turned out to matter rather a lot.

## 2026-07-23 — Every GIF this thing ever made was broken (v2.4.0 → v2.4.1)

Not "some GIFs." Every single one, from the day the Brand Mark Studio shipped.

The encoder squeezes an image down using a dictionary that grows as it works.
When the dictionary fills up it needs more room per entry — and our code made
that switch one step too early. Every decoder on the planet (Chrome, PowerPoint,
Preview, all of them) expects it one step later. So the moment your artwork got
busy enough to fill the dictionary — which is any real word at any real size —
the file quietly turned to static. PowerPoint's review: a blank rectangle.

Nobody spotted it because the download was *also* broken, so not one corrupt file
ever reached a human being. Two bugs covering for each other for a month. I'm not
even angry, I'm impressed.

Fixed, and checked pixel-for-pixel against a reference decoder plus a real
browser export decoded frame by frame. The download control is a proper button
now too — some hosts swallow clicks on links, and a fresh click on a real button
always gets through.

## 2026-07-23 — Brand Mark Studio joins the repo, and its exports stop vanishing (v2.3.4 → v2.4.0)

The animated brand-hello exporter had been living only on the Claude Design
master. It's in the repo now and current with the master: Poppins or Libre
Baskerville, italic and bold toggles, gradient or travelling per-letter colour,
and the full background swatch row. Exports APNG (transparent), GIF (transparent,
survives PowerPoint) and MP4/WebM, all encoded in your own browser.

**Plus a fix on both sides: exports were disappearing inside sandboxed frames.**
Browsers only honour a scripted download for about five seconds after you click
something. The APNG encoder finishes inside that window. The GIF encoder doesn't
— so in a shared artifact, the GIF was being encoded perfectly and then thrown
away by the browser without a word. There's now a real "⬇ Download" button that
appears once the export is done, which counts as a fresh click and is therefore
always allowed.

## 2026-07-18 — The README has a proper banner now (v2.3.3 → v2.3.4)

Built from the system's own material rather than generic decoration: the real
storyline mark (line variant, faded, obeying its own rule), the actual secondary
swatches, a live Poppins and Baskerville-italic specimen, and the white+lime logo
reverse that had stopped being deprecated about ten minutes earlier.

Self-contained — system fonts, no scripts, nothing loaded from anywhere else — so
GitHub will actually render it. The headline is this README's own words, not
invented marketing copy.

## 2026-07-18 — The rule was wrong, not the logo (v2.3.2 → v2.3.3)

`README.md` had the white+lime logo reverse on the "never do this" list, marked
deprecated. `LAYOUTS.md` L31 specs that exact logo on a navy ground for the
spectrum-bar cover. Both files had been sitting there contradicting each other.

The layout was right. The white+lime reverse is a real variant — navy grounds
only, for when you want lime to read in the mark itself rather than just on the
slide behind it. On any other dark or saturated background, pure white is still
the rule.

No asset files changed. Both logos already existed. We just stopped telling
people not to use one of them.

## 2026-07-17 — Deleted the Node scripts that were breaking the build (v2.3.1 → v2.3.2)

`tools/lint-deck.js` began with a `#!/usr/bin/env node` line. Harmless in a
standalone script, invalid in the middle of a bundled file — and the compiler
bundles every `.js` in the project into one. So a single line at the top of a
linter nobody was running broke the entire component bundle.

Validation is the compiler's job, not a second toolchain running alongside it.
So the scripts are gone rather than patched: the whole `tools/` folder, the
`scripts` block in `package.json`, and every dangling `npm run` reference in the
docs, which now point at the compiler and `CHECKLIST.md` instead.

Old changelog entries mentioning those scripts are left alone. They were accurate
at the time.

## 2026-07-17 — An HTML deck is still a deck (v2.3.0 → v2.3.1)

Same-day follow-up to v2.3.0, closing the two failures that kept coming back:
tiny fonts, and image models writing gibberish into pictures.

- **Pick your delivery format at intake.** `INTAKE.md` now asks HTML or
  PowerPoint up front, with the trade-off stated plainly. HTML is interactive,
  pixel-exact and great as a link, but nobody can edit it in PowerPoint. A `.pptx`
  is editable by anyone and fights you on fidelity. Rule of thumb: presenting
  live, send HTML; someone else has to edit it, send PPTX. PDF is an export of
  either.
- **And the guardrail that matters: HTML is a rendering technology, not a
  medium.** A 1920×1080 deck that happens to be HTML is a *deck*. Apply web rules
  to it — 16px body, generous whitespace, a 1240px max-width — and you get body
  copy the size of a footnote projected onto a wall. This is the single most
  common route to the tiny-font failure.
- **Stop asking image models to typeset.** Midjourney, DALL·E and Stable Diffusion
  cannot spell. The social and slide prompt blocks now generate imagery and
  backgrounds only; headlines, numbers and labels get set in the deck, where
  letters are letters.

## 2026-07-17 — Ask before you build (v2.2.1 → v2.3.0)

New surface area, all additive, all aimed at the same recurring complaint: "it
doesn't look like the system." Tiny type, truncated titles, half-empty slides, no
imagery, and agents guessing at a brief instead of asking about it.

- **`INTAKE.md` (new) — a gate before anyone builds anything.** A short set of
  questions: what medium, presenter or document mode, audience and language,
  colour direction, and what's happening with images. Then restate the brief back
  in one line. Wired in as step zero from every entry point so no route can skip
  it. Guessing the brief and rebuilding is the most expensive mistake in here.
- **`IMAGERY.md` (new) — settle images before you lay anything out.** Can this
  agent generate images at all? Then ask: generate, supply, or a labelled
  placeholder? If generating, learn a style from a few samples or fall back to the
  house illustration style. Never a bare grey box. Ships three reference samples.
- **`AGENTS.md Section 2.5` (new) — titles.** Never truncate one. Break lines where the
  meaning breaks, not where the box ends. Fill the width or size up — and treat
  the empty half of a slide as a slot for a graphic, not a margin. Plus: dead
  space is a bug, chunk don't dump, and colour the italic emphasis.
- **A linter that looks at the rendered deck**, not the source. Opens it in a
  headless browser at full size and flags type below the floor, titles that
  truncate or under-fill, dead space on the right and along the bottom, content
  slides with no visual, real white-on-white (measured off the actual pixel behind
  the text, so layered colour surfaces read correctly), and overflow.
- **Checklists updated to match**, and `ANTI_PATTERNS.md` gains rows for
  hand-rolled chrome, skipped intake, half-width titles, text-only slides,
  wall-of-text dumps and mixed image styles.

The owner's *writing* voice was deliberately left out of all this. That's taste,
not a system rule.

## 2026-07-15 — We'd been printing the tagline backwards (v2.2.0 → v2.2.1)

*"Complexity in. Clarity out."* In four places. Which, read literally, promises to
take your clarity away and hand you complexity — an honest description of some
agencies, but not this one.

Fixed in the README examples, the portable social brief, a cover slide in the deck
template and the type specimen. The line is playful fodder rather than a fixed
lockup, so either word order is fine as long as it means the right thing; the
deck's correctly-ordered variants were left alone.

Also: **the italic-emphasis reframe was not, in fact, finished.** The v2.2.0 entry
said it was fully propagated. Eight slot specs in the deck template still said
"one italic word," and the portable brief still said "the italic word in lime."
All of them now say "the italic emphasis," which is what `LAYOUTS.md` had been
saying on its own for a week.

Wording only. No new surface.

## 2026-07-15 — The interactive tour becomes a real template (v2.1.0 → v2.2.0)

- **Renamed it to what it is.** "App deck" → "Interactive brand tour," folders and
  files to match, and added to the README map. Nobody knew what an app deck was,
  including us.
- **Fixed it not registering as a template at all.** The compiler was choking on
  some bundler-only metadata in the `<head>`. Moved it, and the tour now registers
  properly — four templates, as intended.
- **Fixed the standalone version, which was colourless.** It pulled the brand
  tokens in through a script, and a static offline file can't run the script. So
  every colour variable resolved to nothing, the whole tour rendered in greyscale,
  and the console filled with errors. Tokens and a slim font set are now inlined
  directly: real colours, real Poppins and Baskerville, no errors.
- **Formalised versioning.** `package.json` holds the canonical number, the README
  carries it at the top, and `CONTRIBUTING.md` explains what counts as major,
  minor and patch. Three places, one ritual, stop guessing.
- **Finished the italic cleanup** across the print deck, both decks' rule text,
  and the last bare "one word" in `PROMPTS.md`.
- **Web hero copy** turned the right way round (see above).

> **One thing didn't make it across:** the rebuilt standalone
> `Hoffman Brand Tour.html` is too big for the sync API's 256 KB limit, so the repo
> still has the old one. Re-export it from Claude Design when you get a chance.

## 2026-07-14 — The storyline line is a signature, not wallpaper

An outside agent built a 26-slide deck and used the full-strength navy storyline
treatment on six of them. Not really its fault: the system explained in detail
*how* to use the line and never once said *how often*. Used six times, it stops
being a signature and becomes the background.

New rule, threaded everywhere it needs to be. The bold full-strength line on navy
is **once per deck — the cover or the closing, never both.** It can appear
elsewhere, but only faded right back to a background texture at 8–15%, sitting
behind the content. A plain navy slide with no line is always fine. The boxed
corner monogram on light surfaces is a different device and is unaffected.

## 2026-07-13 — Native PowerPoint gets a proper route

Pulled the master down and reconciled every file that differed. Two threads.

- **PowerPoint is now a first-class output rather than an afterthought.** A
  `.pptx` has no CSS, no grid and no web fonts, so everything HTML does for free
  has to be placed by hand and then verified in the actual file. New:
  `POWERPOINT.md` (theme setup, the fact that having a font installed is not the
  same as using it, logo geometry, protected zones, connector rules, and a
  validation pass on the finished file), `asset-manifest.json` (every logo's real
  ratio, clearspace, and which variant belongs on which surface), and a layout
  manifest carrying all 48 layout contracts for tools that can't read the HTML
  deck. Threaded in as `AGENTS.md Section 13`, a checklist section, and routing rows
  everywhere.
- **The italic emphasis can be a phrase.** It was written as "one italic word,"
  which is wrong about half the time — sometimes the point lives in two words.
  Now: a key word *or* a short phrase, chosen by meaning, one per line. Synced
  across nine files.

**Deliberately not changed:** the repo's `CLAUDE.md` stays a pointer to
`AGENTS.md` rather than becoming a second copy of the canon; the
compiler-generated files are left to the compiler; `references/` and `uploads/`
stay out of the public copy.

## 2026-07-12 — Audited our own work and it scored 12/20 (v1.1 → v2.0)

Ran a full audit against the system. Twenty-three findings. Fixed all of them on a
branch, checked every one live in a browser at each breakpoint and with a
keyboard, then merged.

- **Contrast (critical).** The lime we had documented as the "WCAG-safe" text
  colour was 2.1:1. The warning badge was 2.6:1. Both were failing the standard we
  had written down ourselves, in the file where we wrote it down. Darkened until
  they pass.
- **Responsive (critical).** `ui_kits/website/` had no breakpoints and no viewport
  tag. Not "poor mobile support" — no mobile support, structurally impossible, in
  a website kit we were shipping to people who would obviously open it on the
  device everyone actually fucking uses. Added breakpoints to the nav (with a real
  hamburger), the hero, the case-study grid and the stats strip, plus the tag.
- **Keyboard and focus.** Modals and drawers now trap focus and close on Escape.
  Fixed a button styled as a link that you could not reach by keyboard at all.
  Darkened form borders that were effectively invisible until clicked.
- **The long tail.** `aria-current` on navigation, a visible focus ring on
  toggles, proper menu semantics, 44px touch targets, font preconnects, one
  ghost-card border-and-shadow combination removed, decorative SVGs hidden from
  screen readers, and a handful of hardcoded colours swapped for tokens.

## 2026-07-03 — Merged Takeo's fork back in

Takeo Apitzsch forked this and extended it. Reviewed the whole thing — four
commits ahead, nothing behind, no brand redesign, nothing removed, purely
additive — and merged it back with his commit history intact, because it was good
work and his name should stay on it.

**What came across**

- **A product/app UI kit (`ui_kits/app/`).** Around 30 React primitives — forms,
  navigation, feedback, data display, disclosure, progress — plus a dashboard demo
  and docs. This fills the "component library beyond the basics" line `DESIGN.md`
  had been carrying as a to-do.
- **Guidance for AI agents** — `LLM_ENTRYPOINT.md` and `ANTI_PATTERNS.md`.
- **Repo tooling** — a validator, smoke checks, `CONTRIBUTING.md`.
- **Catalog fixes** — the manifest now matches the files that actually exist, a
  dead keynote entry removed, and the guidelines deck corrected from 52 slides to
  58.

**What went up to the master:** the design substance only. Not the generated files
(the master's compiler rebuilds those) and not the edited docs, where the master
already had newer versions and pushing ours would have gone backwards.

Repo and master are deliberately not identical after this: the master has a
template the repo doesn't, the repo has tooling the master doesn't.

## 2026-07-03 — Fork "extension" by Takeo Apitzsch (`takeoap`)

_Preserved verbatim from the fork's own CHANGELOG._

### What these changes improve

This fork is easier to use because the catalog now matches the files people can
actually open. It no longer points to a missing keynote template, and the brand
guidelines deck is listed with the correct 58-slide count.

End users should see fewer broken links and less confusion. The previews,
templates, and README files now describe what is really included in this repo.

For Neekchan, the original repo owner, this is not a redesign or a change to the
Hoffman brand system. It is cleanup around the fork: stale generated metadata,
old file names, and missing validation have been corrected so future changes are
easier to review and compare with upstream.

The repo is also easier to maintain because `npm run validate` can catch these
small catalog mistakes before they reach users again.

### Fixed

- Made `_ds_manifest.json` match the current files in this fork.
- Removed the old `templates/keynote` catalog entry because that folder is not included here.
- Updated the brand guidelines deck listing from 52 slides to 58 slides.
- Fixed the website UI kit README so it lists the files that actually exist.
- Made the image-placeholder checklist clearer: placeholders should say what image is needed, how to frame it, and what size to generate.
- Clarified that `references/` is private source material and may not be present in shared copies of the repo.
- Documented that Poppins and Libre Baskerville are self-hosted, while JetBrains Mono, M PLUS 2, and Noto Sans still load from Google Fonts unless they are self-hosted later.

### Added

- Added `CONTRIBUTING.md` so maintainers know what to edit, what is generated, and how to check their work.
- Added `npm run validate` and `npm test`.
- Added a dependency-free validator that checks common sources of repo drift: missing files, stale catalog entries, wrong slide counts, and README links that point nowhere.
- Added `ui_kits/app/`, a product/app UI kit with React primitives for forms, navigation, feedback, data display, disclosure, and progress states, plus a dashboard demo card.
- Added `LLM_ENTRYPOINT.md`, `ANTI_PATTERNS.md`, and `ui_kits/app/COMPONENTS.md` so Claude, ChatGPT, and similar agents can route tasks, avoid common design failures, and use the product UI primitives correctly.
- Added `npm run smoke` for dependency-free catalog HTML and bundle export smoke checks.
- Clarified the README's LLM usage section so it works when the README is the only file pasted or attached to Claude/ChatGPT.
- Added a README comparison section that explains how this fork differs from Neekchan's original version.


## 2026-06-30 — Day one

Created `github.com/neekchan/hoffman-agency-design-system` and synced the whole
system down from Claude Design.

- **Internal material stayed behind** — `references/` and `uploads/`, which hold
  all-hands and strategy decks. Those aren't going on the public internet.
- **Fonts:** 18 Poppins weights self-hosted, plus Libre Baskerville variable,
  upright and italic.
- **Everything else:** the curated Fluent emoji set vendored offline with the CDN
  pinned to specific commits, 10 logo colourways, the storyline marks, 76
  hand-drawn annotations, the deck, one-pager and social-tile templates, the
  58-slide brand guidelines deck, and the website UI kit.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
