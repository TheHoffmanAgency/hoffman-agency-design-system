# CLAUDE.md

This file sends Claude (Claude Code, claude.ai, and any Claude-based tool that looks for `CLAUDE.md`) to the parts of the design system that fit the job.

**`AGENTS.md` is the canonical instruction file for this project.** Where two files disagree, it wins, over this file too. For an exact colour, font or spacing value, use `DESIGN.md`; its type sizes are for web pages, not slides. `AGENTS.md` is long, so open it only when a step below sends you there.

## Building something with the system

A deck, a page, a tile, a document or an app screen:

1. Read **[`LLM_ENTRYPOINT.md`](./LLM_ENTRYPOINT.md)**, all of it. It has the brand rules in short, and one row per job that says what else to read and which file to start from. Its first part is for people who only have the link. You can skip the addresses there, but the notes on decks, websites, PowerPoint and other languages apply to you too.
2. Before you build, settle the brief with the questions in **[`INTAKE.md`](./INTAKE.md)** and the pictures with **[`IMAGERY.md`](./IMAGERY.md)**. Keep the user's own wording. For agency copy you write yourself, `LLM_ENTRYPOINT.md` Section 2 has the voice.
3. Read what your row names. If it names `AGENTS.md`, leave out the sections for other jobs: 13 is PowerPoint, 14 to 16 are HTML only, 19 is research decks, 20 is social tiles.
4. Work in a copy of the start file, and leave `templates/` and `ui_kits/` as they are: they are the shared samples. This repository is public, so save finished work and client material somewhere else. If you don't know where, ask.
5. When the work is finished, check it against **`ANTI_PATTERNS.md`**, go through **[`CHECKLIST.md`](./CHECKLIST.md)**, the parts for your medium, and paste its delivery report.

For looking something up, not for reading through, unless your row names a section: **`README.md`** (the brand in prose, the file map), **`DESIGN.md`** (exact values), **`POWER-DESIGN-PRINCIPLES.md`** (general craft).

## Changing the system itself

A rule, a colour, a template, a component, a tool or an asset. Skip the steps above and read **[`CONTRIBUTING.md`](./CONTRIBUTING.md)**. Then:

- Search the whole repository for the old value or wording, `AGENTS.md` included. The guides, templates and PowerPoint script repeat it, and every copy has to change, apart from old `CHANGELOG.md` entries and the archived v1 guidelines. For a colour, search for its name too: contrast figures are written out in several files.
- Change the version in `package.json`, the Version line in `README.md` and `CHANGELOG.md` in the same commit.
- Web decks and pages already sent out load their styles, scripts and fonts from the live site, so a push to `main` changes those parts of them. PDFs and PowerPoint files stay as they were. Tell the owner before you push a visible change.
- Run `node tools/check_repo.js` before every push.

## Runtime files you load in code
- **`colors_and_type.css`** — all color + type tokens + `@font-face`. Link on every page.
- **`_ds_bundle.js`** — compiled components on `window.HoffmanAgencyDesignSystem_d10f7f`.

## Do NOT hand-edit
- `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` and `templates/*/support.js` are generated. When you change the system itself, edit the sources; after changing `ui_kits/**/*.jsx`, `assets/emoji/fluent-emoji.js`, `slides/deck-stage.js` or `slides/image-slot.js`, run `node tools/sync_bundle.js`. It rebuilds the code in `_ds_bundle.js` only. The other files are frozen: if one repeats a value you changed, correct just that value and log it in `CHANGELOG.md`.
- `templates/powerpoint/Hoffman.pptx`, `Hoffman.potx` and `potx-index.json` are built by `python3 tools/build_powerpoint_template.py`. Change the script and run it, with `python-pptx` installed (`tools/requirements.txt`): without it the files lose their example slides.
- `Hoffman Brand Tour.html` is built from `templates/brand-tour/BrandTour.dc.html` by `python3 templates/brand-tour/export_standalone.py`. The banner `assets/readme/hero.svg` is built by `python3 assets/readme/build-hero.py`, after the tour.

## 🔒 Confidential
`references/` is the owner's private source material. **Never** export, copy, bundle, publish, or include it in any deliverable. Read for context only.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
