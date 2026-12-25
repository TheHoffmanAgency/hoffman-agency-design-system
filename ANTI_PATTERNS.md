# Hoffman Agency Anti-Patterns

Use this as a quick failure-mode check before shipping an LLM-generated design.

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| Applying web spacing to slides | Fixed 1920x1080 slides look empty when web whitespace rules are used. | Use `AGENTS.md` slide scale, 72px safe margins, and fill the frame. |
| 16px or 18px slide body text | It is web type, not readable presentation type. | Use 30-36px body, 64-80px titles, 120px+ statement slides. |
| One generic big-type slide repeated across a deck | The deck loses rhythm and looks AI-made. | Pick named layouts from `LAYOUTS.md` and keep composition varied. |
| Mixing Presenter and Document modes | A sparse live slide beside a dense reading slide breaks trust. | Declare one mode and keep word count/bullet density consistent. |
| Leaving out imagery on slides | Hoffman slides expect a graphic, image, or Fluent emoji on most slides. | Use real imagery first, then a house photo for mood, then labelled placeholders, then Fluent emoji as the graphic beat. |
| Raw emoji as bullets or decoration | Platform emoji vary and look casual in the wrong way. | Use Fluent emoji deliberately, usually one per slide or charged word. |
| Hotlinked emoji in an offline deliverable, or the wrong Fluent style | A CDN link breaks the moment `.pptx`/PDF is opened offline; Color art doing icon duty looks noisy. | Offline: download from `microsoft/fluentui-emoji` and embed (PNG static, GIF animated). Storytelling: 3D first, animated 3D at the peak, 2D Color fallback. Utility icons: Flat. |
| "NO emoji" in slide guidance | It contradicts the slide SOP. | Ban raw/decorative emoji, but allow Fluent emoji when it carries the story beat. |
| Wrong Storyline version | The motif reads as pasted-on decoration. | Use boxed monogram on light/non-navy; use line variant edge-locked behind content on navy/dark. |
| Floating the Storyline line as a small object | The line variant is a field/background device, not an icon. | Edge-lock it to top/right/bottom at full frame height. |
| Storyline line on many slides, or solid behind content | The signature becomes wallpaper — the deck flattens and content fights the line. | Full-strength navy line once per deck (cover OR closing, not both). Elsewhere the line is only a faded low-opacity texture (≈8–15%); a plain navy field has no line. |
| Lime text on white | It fails contrast. | Use navy or `--fg-accent` / `#687600` on light surfaces. |
| White text on lime or cyan | It fails contrast. | Use navy/dark text on lime and cyan surfaces. |
| Bare grey image boxes | They give no art direction and look unfinished. | Use `.tha-placeholder` with label, hint, prompt, and exact generate size. |
| Marketing hero layout for an app | Operational UI needs scanning, repetition, and controls, not a sales page. | Use `ui_kits/app/`, compact panels, tables, forms, and restrained navigation. |
| Nested card-heavy dashboards | Cards inside cards reduce scanability and waste space. | Use page sections, panels, dividers, and tables with clear grouping. |
| Too many accent colors on one surface | The palette starts to vibrate instead of structure content. | Pick one dominant color per slide/surface; rotate color across a sequence. |
| Upright Libre Baskerville | The brand uses the serif as an italic accent only. | Keep Poppins as the workhorse and set Baskerville italic for emphasis. |
| Vague placeholders like "image here" | The next agent or designer cannot finish the asset. | Write subject, composition, mood, aspect, and exact generation size. |
| Agency jargon in headlines | It sounds generic and off-brand. | Use short, active, opinionated lines with one clear point. |
| Hand-authoring bespoke slide chrome / not loading the bundle | The output drifts off-system — the #1 "it doesn't look like the design system" failure. | Load `colors_and_type.css` + `_ds_bundle.js`, start from a `templates/` file, use named `LAYOUTS.md` layouts; heed the adherence linter (in Claude Design) or check by hand that both files load. |
| Skipping intake, then rebuilding | Guessing medium/mode/audience/imagery wastes a whole build when it's wrong. | Run `INTAKE.md` first; restate the one-line brief; then build. |
| Truncated or half-width title with dead space on the right | Reads as unfinished; the empty strip is the classic "AI whitespace" tell. | Never clip a title; break at sense boundaries; grow the type or fill the right with a graphic/emoji (`AGENTS.md Section 2.5`). |
| Text-only slide with empty margins | Hoffman slides carry a graphic by default; a bare text slide looks hollow. | Add an image/placeholder/icon/Fluent emoji/annotation, or scale the type to fill the frame (`Section 2`, `Section 3`). |
| Dumping a paragraph or six-line bullet stack | A wall of text can't be read from the room and flattens the slide. | Chunk into 2–4 short labelled beats — stat row, captioned cards, step strip (`Section 5`). |
| Two competing image styles in one piece | Photo beside flat-illustration beside 3D render reads as three brands. | One image language per artifact; decide it in `IMAGERY.md` and hold it. |
| Slides with no identity in the markup | Every slide occupies the same 1920×1080 box, so a review comment, diff or DOM read cannot say which slide it means. | `data-screen-label="NN Label"` on every slide, authored not inherited (`AGENTS.md Section 14`). |
| A corner mark that vanishes on its own surface | `storyline-navy-white.svg` sounds like the dark variant; all its paths are navy and the line is a transparent gap. On navy it is invisible, silently. | Use `storyline-mark.svg` and tint it via CSS `color`. Check `assets/asset-manifest.json` → `surfaceToVariant`. |
| A hand-drawn mark the same colour as the word it marks | Emphasis is coloured and marks default to `currentColor` — both land on lime and the mark disappears into the word. | Word takes the accent; mark takes the surface's other contrast colour. |
| Promising motion with an emoji that doesn't move | `assets/emoji/animated/` is a folder name, not a guarantee; a still ships with no error. | Check `animated-manifest.json` first. If the right emoji doesn't animate, change the emoji. |
| A tap affordance that shouts | A labelled pill on all 20 cards, a pulsing dot, or a coloured offset block — noise, and it breaks the no-coloured-shadow and no-loop rules. | Quiet glyph at rest, motion on hover, one mark per card (`AGENTS.md Section 15`). |
| A ghost chip on a saturated surface | A transparent chip with a faded navy outline disappears on lime or aqua. | Use the solid fills — `.tha-chip--navy` / `--teal` / `--purple` on light grounds, `--white` on dark. |
| An invented statistic, quote, client, logo or result | The agency sells earned credibility; plausible filler ships by accident and is indistinguishable from a lie once it's in front of a client. | Real and sourced (notes / footnote / build note), or a visible `[REAL DATA · what · who supplies it]` slot. Never fill the gap with something that "looks right" (`DESIGN.md` → Content integrity). |
| A stand-in picture with no swap flag | It reads as the final photo; nobody remembers to replace it. | Caption, corner tag or placeholder hint saying it is a stand-in, until the real asset lands. |
| A house photo shown as our team, our office, an event or a client | The 49 house photos are AI-generated: the people and places don't exist, so the page says something untrue. | Use them for mood only and tell the person. Real subjects need real photos, or a labelled placeholder (`IMAGERY.md`). |
| Ghost links and dead controls (web/app) | `href="#"` and buttons that do nothing turn a demo into a trap; the first click exposes it. | Every link resolves, every control acts or is visibly marked inert; reserved states get a labelled TODO marker, not an invented spec (`CHECKLIST.md` → Functional). |
| A delivery report that says PASS with nothing behind it | A tick is a claim, not a check; self-graded gates fail silently. | Each PASS line states what was checked and how — counts, paths, the render looked at. No evidence = FAIL (`AGENTS.md` §18). |
| The stuffed social tile | A masthead, issue line, rules, three numbers, icons, handwritten asides and a footer on one square: not ugly, *full* — the tile the feed has learned to read as AI-made. | One idea, ≤4 elements, ≤15 words, ≤1 mark, ≥40% quiet per tile; extra content becomes another tile (`AGENTS.md` Section 20). Count it with `tools/tile_count.js`. |
| Deck doctrine on a tile | Fill the frame, imagery by default and an emoji on every beat are slide rules; on a two-second phone read they become clutter. | Social is its own medium (`AGENTS.md` Section 0): subtract, don't fill. |
| Letting an image model typeset the tile | It invents and drops words — a "First time" pill nobody claimed, a missing headline — and sets six to eight sizes because nothing stopped it. | Build the tile and set the type yourself; the model makes imagery only. If you must one-shot, quote the exact copy, one tile per generation, and read every word back (`PROMPTS.md` → Social tile). |
| An inventory prompt limited by adjectives | "Use: rules, dividers, issue numbering, paper collage, print grain, handwritten notes… keep it restrained." Models treat each noun as an order and each adjective as flavour. | Write numbers, not adjectives. Brief a carousel as a per-tile ledger and name the one device each tile gets (`INTAKE.md`). |
| A repo link as the brand brief | A chat image model doesn't open links; the brand you get is its guess at "Hoffman" — a generic swoosh, invented wordmarks, an approximate logo. | Put the rules the model needs in the prompt (`PROMPTS.md` → Social tile). Real brand assets are composited, never generated (`AGENTS.md` Section 4.6). |
| Furniture repeated on every tile | A masthead band and footer on all four tiles eat a quarter of each and make the set read as one template. | Series marker only (`Name · 1/4`); logo on cover and closing. |
| Building against a stale checkout | A clone is a snapshot; three minor versions behind, it teaches last quarter's rules with no warning. | `git fetch && git status -sb` before authoring. Fast-forward if behind. |

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
