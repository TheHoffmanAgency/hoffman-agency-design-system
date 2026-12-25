# Fluent emoji: what is stored here, and why

For people who maintain the set. How to use emoji in a deck, and where to fetch one for an offline file, is `AGENTS.md` Section 8.

| Path | What it is |
|---|---|
| `fluent-emoji.js` | The `<fluent-emoji>` element. It tries the local file first, then the CDN |
| `3d/` | 75 PNGs, about 2 MB. The default style ([its own README](3d/README.md)) |
| `color/` | The same 75 as 2D colour SVGs |
| `flat/` | The same 75 as Flat SVGs, the style of `assets/icons/` |
| `animated/` | The 24 of the 75 that move, as APNGs |
| `animated-manifest.json` | Which local files animate, with sources and licences |
| `fluent-full-index.js`, `fluent-full-index.json` | Index of all 1,595 upstream emoji, for `preview/fluent-emoji-library.html` |

- **What belongs in the curated set.** The vocabulary an agency deck actually needs, in four groups: **the work** (charts, documents, tools, laptop, magnifying glass), **the outcome** (trophy, bullseye, growth, hundred points), **the people** (handshake, raising hands, brain, eyes), and **the medium we work in** (newspaper, studio microphone, television, movie camera, camera, satellite antenna, speaking head). That last group was missing until v2.10.0: a communications agency whose emoji set could draw a wrench but not a press interview. Add to the set against these four groups, not by taste. The count is a consequence of the criterion, never a target.
- **What we store.** Store what an offline deliverable needs at the documented default. Everything else stays upstream with a documented fetch path. An offline deliverable (native PowerPoint, an embedded PDF, a self-contained HTML deck) cannot reach a CDN, so whatever it needs must already be in `assets/`. Anything a *browser* will render can come from the CDN. Apply this test before adding or refusing an asset family.
- **Not stored, on purpose: the full animated library.** Microsoft animates 746 emoji in `microsoft/fluentui-emoji-animated` (MIT) at roughly 0.7 to 1.4 MB each. That is 550 MB to 1 GB, which would make this repo 25 to 45 times larger for everyone who clones or forks it. The motion budget is about one animated emoji per few slides, so a deck needs a handful, not all of them.
- **Check that an "animated" file moves.** 43 of the original 67 were silently stills and were removed. An APNG carries an `acTL` chunk: `head -c 200 file.png | grep -a acTL`. Keep the `-a`: without it grep treats the file as binary and reports everything as a still.
- **Where the local APNGs come from.** They are Microsoft's artwork, made smaller, from the MIT mirror `Tarikul-Islam-Anik/Animated-Fluent-Emojis`. The web CDN pin in `fluent-emoji.js` points at the same mirror. That is right for the browser; offline files embed Microsoft's original.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
