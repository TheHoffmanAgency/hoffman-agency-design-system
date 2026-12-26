# Handover — taking this repository on

Written 3 November 2026 by Nicolas Chan, the system's author, on handing it to The Hoffman Agency. v3.0.0 (5 November 2026) is the last version he ships; everything after it is yours.

## What this is

The Hoffman Agency design system: brand tokens, the 56-layout deck library, the one-pager, social-tile and PowerPoint templates, and the rules an AI needs to build on-brand. `LLM_ENTRYPOINT.md` is where any agent starts; `README.md` is where a person starts; `CHANGELOG.md` says what changed and why, newest first.

## Get a copy

Clone it (needs git; GitHub Desktop works too):

```bash
git clone https://github.com/TheHoffmanAgency/hoffman-agency-design-system.git
```

Or on the repository page, **Code → Download ZIP**. A ZIP is a snapshot and never updates; a clone can be brought current with `git pull`. Before any build, run `git fetch && git status -sb`: if it says `behind`, pull first. A stale clone teaches last quarter's rules (`AGENTS.md`, Step 0, point 3).

## Ownership

Done on 19 November 2026. The repository lives at **github.com/TheHoffmanAgency/hoffman-agency-design-system**, in the `TheHoffmanAgency` organisation; the old `neekchan/hoffman-agency-design-system` address redirects there. History, tags, stars and the `takeoap` fork moved with it.

What is left is people, not code:

1. **The agency's owners join the organisation.** Ideally two, so access never hangs on one person. An owner invites them under the organisation's People tab, as Owner; each accepts by email.
2. **The agency decides on the author's access.** `neekchan` and `neeekchan` are still owners. Removing them is the agency's call, under People, whenever it chooses; GitHub refuses to remove the last owner, so it only works once the agency's own owners are in.
3. **Review access.** Organisation owners have admin on every repository. Anyone added to this repository directly shows under Settings → Collaborators and teams.

Do not create a new repository named `hoffman-agency-design-system` under `neekchan`: it would break the redirect. The author keeps a private, read-only copy of everything up to v3.0.0 in his own account.

## One master: this repository

Until the handover the system was edited in a Claude Design project and mirrored here. That project is tied to the author's account and does not transfer with git. From the handover, **this repository is the master**: edit the sources here, follow `CONTRIBUTING.md` for versioning, and add a `CHANGELOG.md` entry with every change. If the Claude Design project is shared with you as well, treat it as a working copy and push the result here.

## What runs where

Audited on 5 November 2026 so nobody discovers these on a deadline.

- **Rendering needs nothing installed and no network.** Fonts, emoji, photography and the three runtime libraries (`vendor/`: React, ReactDOM, Babel) are in the repo; every loader tries the local copy first, then (in the start files) the live site, then the pinned CDN. Open any `.html` from a clone and it works. The Google Fonts `@import` in `colors_and_type.css` only adds the mono font and the fonts of other languages; offline, a system font stands in.
- **GitHub checks every change by itself** (since December 2026), and each Monday the live site. The result is in the repository's **Actions** tab, and GitHub emails the person who pushed when it fails. It warns after the push and blocks nothing. What to do then: `CONTRIBUTING.md`, "The Automatic Check".
- **The design checks need a browser, nothing more.** `tools/title_check.js` and `tools/tile_count.js` are pasted into any browser's console or run under headless Chrome or Edge (Windows lines are in each file's header).
- **Python is optional** and used by four helper scripts only: `tools/title_check.py` (CI runner), `tools/build_powerpoint_template.py` (both PowerPoint files), `templates/brand-tour/export_standalone.py` (rebuilds the standalone tour) and `assets/readme/build-hero.py` (the README banner). `tools/requirements.txt` lists what each needs. They find Chrome or Edge on Mac and Windows by themselves.
- **Node is optional.** Two scripts need it: `tools/check_repo.js`, before a push, and `tools/sync_bundle.js`, when you change a component or the emoji, deck-stage or image-slot script. `package.json` carries the version number and nothing else.
- **Frozen artifacts.** `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` and `templates/*/support.js` were produced by a compiler that stayed with the author's Claude Design account. They work as they are; they cannot be regenerated here, except the code inside `_ds_bundle.js`, which `node tools/sync_bundle.js` rebuilds from its sources. Their sources are in the repo (`ui_kits/**/*.jsx`, `colors_and_type.css`) for whoever writes a builder later. Edit them only mechanically and log it.
- **The standalone Brand Tour** (`Hoffman Brand Tour.html`) inlines everything except React, which it fetches from unpkg when mailed on its own; opened from the repo it uses `vendor/`. Rebuilding it needs its previous version as the donor, so do not delete the file; the two export rules it learned the hard way are in the exporter's docstring.
- **Host-only code** (anything mentioning `omelette`, `?slide=`, `__dc_design_mode`) is the Claude Design bridge. It is inert everywhere else and can be ignored.

## Keep it alive

- Before every push: `node tools/check_repo.js`, or ask your AI assistant to run it. It says in plain words what is wrong and what to do.
- Do not rename, move or hide the repository: web decks already sent to clients load from its live site and would open blank. Send a PDF with anything that goes to a client.
- Every change: a `CHANGELOG.md` entry, a version bump in `package.json` and the **Version** line in `README.md`. Patch for wording, minor for a new rule or layout, major for anything that breaks existing work.
- New layouts: an example slide in `templates/deck/Deck.dc.html`, an entry in `LAYOUTS.md`, a contract in `templates/powerpoint/layout-manifest.json`, and the counts in `AGENTS.md`, `README.md`, `SKILL.md`, `POWERPOINT.md`.
- Nothing generated by an AI leaves the building unreviewed (`AGENTS.md` Section 22).
- The design checks in `tools/` run in a browser with nothing installed: `title_check.js` and `tile_count.js` are pasted into the console or loaded under headless Chrome. Only the CI runner `title_check.py` needs Playwright (`tools/requirements.txt`).

## Who to ask

**Now:** Takeo Apitzsch, Chief Digital + AI Officer, APAC, owner and maintainer at The Hoffman Agency · [tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)

**The author:** Nicolas Chan, at The Hoffman Agency until November 2026 · [neekchan.com](https://www.neekchan.com) · [linkedin.com/in/nicolaschan](https://www.neekchan.com)
