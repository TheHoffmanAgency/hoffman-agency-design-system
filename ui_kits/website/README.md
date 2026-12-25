# Hoffman Agency — Website UI Kit

A near-fit recreation of what a Hoffman marketing site could look like, built from the brand guidelines only (no live site or codebase was provided).

## Files
- `index.html` — interactive homepage demo (nav, hero, services, case studies, quote, footer)
- `Nav.jsx`, `Hero.jsx`, `Services.jsx`, `StatsStrip.jsx`, `PaletteStrip.jsx`, `CaseStudyGrid.jsx`, `QuoteBlock.jsx`, `CTABand.jsx`, `Footer.jsx`
- `Button.jsx`, `Em.jsx`, `Eyebrow.jsx`, `Circle.jsx`, `Scribble.jsx`
- `StorylineDivider` is exported from `QuoteBlock.jsx`; it is not a separate file. **Deprecated:** the Storyline is never a divider (`DESIGN.md`), and both variants now draw the navy-and-lime mark, because the old dark one vanished on navy. Don't use it.

## Notes
- Link `colors_and_type.css` and put `class="tha"` on `<body>` (or `class="tha-scope"` on the element you mount into): the section breakpoints, hover states and focus ring come from there.
- After changing a `.jsx` file, run `node tools/sync_bundle.js` from the repo root.
- The quote, the person and company it names, the case studies and the stats are demo copy, not verified results. Replace them with real, sourced content before anything ships (`CHECKLIST.md` → Content integrity).
- All type via Poppins + Baskerville italic `<em>`.
- Icons: use `assets/icons/` (Fluent Flat). Lucide is retired.
- Imagery: house photos, listed in `assets/photography/README.md`. They are AI-generated, for mood only: never show one as our team, our office or a client. Swap in real campaign photography when you have it.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
