# IMAGERY — generating, sourcing, and placeholding images

How any agent handles images in a Hoffman artifact. The recurring failure is either skipping images entirely (a text-only slide) or dropping a bare grey box. Both are wrong: on slides, imagery is the **default** (`AGENTS.md Section 3`), and a placeholder is a finished, actionable slot, never an empty rectangle. This file is the decision procedure — run it as part of `INTAKE.md`.

> **This file is the *workflow* (whether to source an image at all, how, and the house illustration style). The copy-paste *generation prompts* — social tile, 16:9 slide, hero block, photography seeds, annotation phrasing — live in [`PROMPTS.md`](./PROMPTS.md). Decide here, then prompt from there.**

## The workflow

**1. Check your own capability first.**
Work out whether you can actually generate images in this session — an image-generation skill, an MCP image tool, or an image-model API key the user provides (for example a Gemini / Imagen key). State plainly what you have. Never promise images you can't produce.

**2. Ask the user** (this is intake question 5):
Generate images · the user supplies them · house photos, for mood only · labeled placeholders for now. Only offer "generate" if step 1 says you can.

**3. If generating — learn the style before you generate.**
- Ask the user for **2–4 sample images** in the look they want.
- Study them and write a **reusable style prompt**: a subject-agnostic description of medium, palette, character / object treatment, texture, composition, and mood. Save it and reuse it for every image in the piece so the set stays consistent.
- Generate each image at the **correct aspect and resolution** (the table in `AGENTS.md Section 4`), one clear subject per image, composed to **fill the frame or bleed to an edge** (`AGENTS.md Section 2`).
- For the prompt scaffold itself (slide / social / hero blocks) start from `PROMPTS.md` and prepend your reusable style prompt.

**4. If generating with no samples (or the user says "use ours") — fall back to the house style.**
Use the **Hoffman house illustration style** documented below. It is the default so a build never stalls for lack of references.

**5. If you can't generate, or the user declines — look for a house photo first.**
Pick one from the 49 photos in [`assets/photography/README.md`](./assets/photography/README.md) when the picture only has to set a mood. They are AI-generated, so read "House photos are AI-generated" below before you use one. Don't link to a stock photo site.

**6. If no house photo fits, or the picture must show something real — use placeholders, never bare boxes.**
Drop a labeled `.tha-placeholder` where each image belongs (`AGENTS.md Section 4`): `Type · Aspect · generate W×Hpx`, an art-direction hint, and a full two-to-three-sentence generation prompt. A placeholder is a real slot the next person can act on — not a grey box, and not an excuse to leave the slide text-only.

## Two kinds of image — don't confuse them
- **Illustration** (the house style below) — flat editorial illustration for a **concept or metaphor**: "why now," "the choice," a tension, an idea. This is what the AI generates by default.
- **Photograph** — candid, natural-light, bright high-key (neutral white balance, never an amber grade), business-casual people and places (`README.md` → Imagery direction). Real teams, offices, events and clients need **real photos**, supplied by the user. Until those arrive, use a photo placeholder; never illustrate a real, named person. Build photo prompts from the photography seeds in `PROMPTS.md`.

## House photos are AI-generated
All 49 photos in `assets/photography/` were made by an image model. The people are not Hoffman staff, and the places are not our offices. Use them for mood. Never caption or imply one as our team, our office, an event or a client. Tell the user whenever you used one, and which. The same goes for any photo you generate yourself.

## The Hoffman house illustration style
The documented default when the user hasn't supplied their own samples.

> **📚 36 worked examples, each with the exact prompt that made it, live in
> [`assets/house-style/`](./assets/house-style/README.md) — browsable at
> [the illustration library](https://thehoffmanagency.github.io/hoffman-agency-design-system/preview/brand-illustration-library.html).**
> Copy the prefix below, append a subject line, paste into any image AI. Start
> there rather than writing a style description from scratch.

**Where it comes from.** Hoffman's own editorial illustration, as used across
[storytelling.hoffman.com](https://storytelling.hoffman.com) and the *Great Myth
of Storytelling in Business Communications* paper. Mid-century editorial
tradition — conceptual, calm, a bit dry; never cute, never corporate clip-art.

**Look.** Flat vector editorial illustration with a subtle paper-grain, gouache texture. One clear conceptual metaphor, generous negative space, soft small drop shadows. Whimsical, intelligent, calm, dry-witted — high-end conceptual magazine illustration.

**Palette (maps to the Hoffman secondaries).** Coral-salmon red, petrol teal-blue, mustard / golden yellow, cream off-white, plum purple, muted slate-blue and grey. One or two dominant colours per image over a flat textured ground.

**Characters.** Simple and stylised — rounded or elongated heads, small round dot eyes, a prominent angular nose in profile, thin minimal limbs, flat solid-colour clothing, warm terracotta skin. Naive and warm, never rendered or photoreal.

**Never.** No text, letters, numbers, words, logos, watermarks, or signatures inside the image.

**On suits.** Business-casual is the lean, because we work in tech — not a ban. A suit is fine where the subject or the client's world calls for one (finance, legal, a formal announcement). Illustration is looser still: these are caricatures, not photographs of real people, so dress serves the joke and the character.

**Reusable style-prompt prefix** — paste this before the per-image subject:

> Flat vector editorial illustration with a subtle paper-grain, gouache-textured finish. Warm muted editorial palette: coral-salmon red, petrol teal-blue, mustard golden-yellow, cream off-white, plum purple, and muted slate-blue and grey. Stylised human characters with simple rounded or elongated heads, small round dot eyes, a prominent angular nose in profile, thin minimal limbs, flat solid-colour clothing, warm terracotta skin tones. One clear conceptual metaphor, generous negative space, a flat single-colour textured background, soft small drop shadows. Whimsical, intelligent, calm, dry-witted business-editorial mood. Absolutely no text, letters, numbers, words, logos, watermark, or signature.

**Reference samples** — the 36 in `assets/house-style/examples/` are the current set (subject lines in `assets/house-style/README.md`). Three originals in `assets/house-style/` are kept for lineage:
- `robot-handoff.jpg` — a robot handing finished documents to a worker (character + object).
- `toolbox-choice.jpg` — a figure choosing a full toolbox over a single shiny gem (metaphor carried by a figure).
- `iceberg.jpg` — a small iceberg tip over a hidden mass (pure object metaphor, no character).

## Consistency
Whatever the source — the user's samples or the house style — keep **one** image style across a single artifact. A photo-real image beside a flat illustration beside a 3D render reads as three design languages. One look per piece.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
