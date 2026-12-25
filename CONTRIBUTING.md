# Contributing

This repository is a portable design-system bundle. Most changes should edit
source docs, tokens, assets, templates, or JSX components, then validate the
catalog.

## Edit These

- `README.md`, `AGENTS.md`, `DESIGN.md`, `LAYOUTS.md`, `CHECKLIST.md`, and
  `PROMPTS.md` for rules and guidance.
- `colors_and_type.css` for design tokens, base styles, font registration, and
  shared utilities.
- `ui_kits/website/*.jsx` for marketing website-kit component source.
- `ui_kits/app/*.jsx` for product/app UI component source.
- `preview/*.html`, `slides/*.html`, and `templates/**/*.dc.html` for visible
  catalog cards and reusable artifacts.
- `assets/` and `fonts/` when the brand assets themselves change.

## Generated Files

`_ds_bundle.js`, `_ds_manifest.json`, and `_adherence.oxlintrc.json` are
compiler-generated, and so is every `templates/*/support.js` (from a
`dc-runtime` that is not in this repository). **After the November 2026
handover the compiler is gone with the author's Claude Design account**, so
treat all of them as frozen artifacts, with one exception below; oxlint is
neither installed nor required. Their sources (`ui_kits/**/*.jsx`,
`colors_and_type.css`, the `@dsCard`/`@template` comments) are in the repo for
whoever writes a builder later.

If the compiler is not available and the current export must be repaired, keep
the generated-file change mechanical: update only stale paths or metadata that
can be derived from source files.

**The code in `_ds_bundle.js` can be rebuilt.** After any change to
`ui_kits/**/*.jsx`, `assets/emoji/fluent-emoji.js`, `slides/deck-stage.js` or
`slides/image-slot.js`, run this and commit the result with the change:

```bash
node tools/sync_bundle.js
```

It compiles them with the Babel in `vendor/` and leaves the bundle's header and
export list alone. `deck-stage.js` also has a copy in `templates/deck/` and
`templates/social-tile/`: change all three. `node tools/sync_bundle.js --check` changes nothing and fails if the
bundle has fallen behind its sources.

## Validate

Before every push, run this (needs Node and git, no packages) or ask your AI
assistant to run it:

```bash
node tools/check_repo.js
```

It finds private files (also in older commits, other branches and tags), broken
links and missing assets, wrong addresses of the live site, leftovers of a merge, a
version number that differs between files, a bundle that is older than its sources,
wrong layout and photo counts, and start pages that do not open. It says what to do
about each.

It does not judge the design. Open the changed template or page in a browser and
look; use `tools/title_check.js` for headings and `tools/tile_count.js` for
tiles, then the `CHECKLIST.md` gate on anything visual you changed.

## The Automatic Check

GitHub runs the same check by itself (`.github/workflows/check.yml`) after every
push and on every pull request. Each Monday it also tests that the live site and
the raw documents answer.

- **Where the result shows:** the **Actions** tab of the repository. Green is
  fine. For a red run, open it: the page lists what is wrong and what to do.
- **Who hears about it:** GitHub emails the person who pushed. For the Monday
  test it emails whoever last changed the schedule in `check.yml`. In your GitHub
  notification settings, under System → Actions, choose Email and "Only notify
  for failed workflows". If an AI tool pushed with its own account, nobody at the
  agency gets the email, so look at the Actions tab.
- **It warns, it does not stop anything.** By the time it is red, the change is
  already live. That is why you run it before pushing too.
- **When it fails:** give the message to your AI assistant or a developer and ask
  for a fix, or undo the last change. If the message says the browser did not
  install, press **Re-run jobs**.
- **After 60 days without any change here,** GitHub switches the Monday test off.
  Switch it on again in the Actions tab. **Run workflow** there runs it at once.

### If a private file got out

A file uploaded on the GitHub website skips `.gitignore`, so the check only sees
it once it is public. Deleting the file is not enough: the old version stays open
to anyone in the history, and the check stays red until that is clean too.

1. Tell the maintainer the same day. Treat the content as seen.
2. Delete the file and push.
3. Have a developer remove it from the history of every branch and tag, following
   GitHub's guide [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
   Everyone then makes a fresh clone, or an old one brings the file back.
4. Ask GitHub Support to clear the old copies, and check the forks.
5. Delete the red runs in the Actions tab. They show the file's name.

## The Live Address

People paste the GitHub link into ChatGPT or Claude, so the start files load from
`thehoffmanagency.github.io/hoffman-agency-design-system` when they are opened
without the repository. If the repository is renamed, moved or made private, or
GitHub Pages is turned off, change that address in the `<head>` of
`templates/{deck,one-pager,social-tile}/*.dc.html` and
`ui_kits/{website,app}/index.html`, and in `LLM_ENTRYPOINT.md` and
`POWERPOINT.md`. Search the repository for `github.io` to find every use. Change it
at the top of `tools/check_repo.js` too: the check then names each document and
page that still has the old address.

**Decks already sent out depend on it too.** A web deck or page built from the
link loads its styles, fonts and scripts from the live site each time someone
opens it. Move, rename or hide the repository and every one of them opens blank;
nobody can change the address in a file a client already has. Offline they are
blank as well, and a changed brand colour changes old decks. So send a PDF with
anything that goes to a client.

## PowerPoint Template

`templates/powerpoint/Hoffman.potx`, `Hoffman.pptx` (the same file saved as a
presentation) and `potx-index.json` are built, never edited by hand. The
overview picture `Hoffman-layouts.jpg` is not: when a layout changes, render
that slide and replace its tile.

```bash
python3 tools/build_powerpoint_template.py
```

The package needs only the Python standard library; the example slides need
`python-pptx` (`tools/requirements.txt`). Layout geometry is authored in px on
the 1920x1080 canvas, the same as the HTML deck, and each layout implements the
contract of the same code in `layout-manifest.json`. After a rebuild, open the
template in PowerPoint once and run the hard checks in `POWERPOINT.md` Section 9.
A layout added to the HTML deck does not appear in the template until it is
added to the build script.

## Adding A Preview Card

1. Create a static HTML file under `preview/`, `slides/`, or another cataloged
   folder.
2. Add a leading comment in this form:

   ```html
   <!-- @dsCard group="Brand" name="Card name" subtitle="What it shows" viewport="700x400" -->
   ```

3. Keep paths relative to the artifact. Regenerate the manifest on the master, or
   sync it mechanically in the repo; the compiler validates it at the next sync.

## Adding A Template

1. Create a template folder under `templates/<slug>/`.
2. Add an entry file named for the template, such as `Thing.dc.html`.
3. Include a leading `@template` comment in the DC file.
4. Include `ds-base.js` or the equivalent loader if the template consumes this
   design system. Copy the "Saved on its own" script from the `<head>` of the deck
   and put the new folder in its address.
5. Regenerate the manifest on the master, or sync it mechanically in the repo; the
   compiler validates it at the next sync.

## Versioning

This system uses [Semantic Versioning](https://semver.org) — `MAJOR.MINOR.PATCH`.

- **MAJOR** — a breaking brand change: a token/color/font is removed or redefined, a
  component's API changes, or a rule reverses such that existing on-brand work would
  now read as off-brand.
- **MINOR** — additive, backward-compatible: new components, templates, layouts,
  assets, or new/clarified rules that don't invalidate existing work.
- **PATCH** — fixes and copy edits: wording, typos, contrast fixes, stale paths,
  metadata sync — no new surface area.

The canonical number lives in **`package.json`** (`"version"`). On every change:

1. Bump `package.json` to the new SemVer number.
2. Prepend a dated, newest-first entry to `CHANGELOG.md` that says **what changed**
   (not just that the version moved) and the `old → new` version in its heading.
3. Update the **Version** line at the top of `README.md` so the current number and a
   one-line "what's new" are the first thing a reader (or agent) sees.

Keep these three in sync — `package.json`, `CHANGELOG.md`, and the README version line
are the version's single source of truth, history, and shopfront respectively.

## Confidential Material

`references/` is private source material. It may be absent from distributable
clones. Never copy it into exports, zips, published URLs, PPTX/PDF handoffs, or
standalone builds.

This repository is public. `.gitignore` leaves out that folder and every office,
PDF, CSV, ZIP and password file except the two PowerPoint templates. Never force
one in, and never upload one on the GitHub website. If the system one day ships
another such file, name it in `.gitignore` and in `TEMPLATES` in
`tools/check_repo.js`.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
