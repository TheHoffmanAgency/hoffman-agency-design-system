# Hoffman Agency — AI Generation Prompts

Copy-paste templates for generating brand-consistent imagery with AI tools (Midjourney, DALL·E, Stable Diffusion, etc.). Use these as your starting prompt and fill in the bracketed values.

> **Deciding *whether and how* to source an image — generate vs. ask the user vs. house photo (mood only) vs. labelled placeholder, the capability check, and the Hoffman house *illustration* style — is [`IMAGERY.md`](./IMAGERY.md). This file is the prompt library you reach for once you've decided to generate.**

> **⚠ Image models can't typeset.** Midjourney / DALL·E / Stable Diffusion garble real words — never ask them to render your headline, series number, or labels. Generate the **imagery / background only**, then set ALL type in the deck (HTML or PPTX). The type specs in the blocks below describe what to set in the **deck layer** — they are not instructions to bake text into the picture.

> **Sizes are given in both px and pt** (1pt = 2px on a 1920×1080 slide). Use whichever unit your tool expects — pixel-based generators (Midjourney / DALL·E / SD, browsers) take px; point-based tools (PowerPoint, Keynote, print layouts) take pt. When you add a size to any prompt, write both.

---

## Social tile (LinkedIn / IG carousel)

> **Read `AGENTS.md` Section 20 first: the per-tile budget.** Two paths. **A — build the tile** from `templates/social-tile/` and use an image model for imagery only (the default; first block). **B — one-shot a whole tile in an image generator** (ChatGPT, Gemini, Lovart) only when building is not possible (second block); it carries the budget as numbers. **Never paste a link to this repo as the brief:** a chat image model does not open it, so whatever it needs must be in the prompt. Brief the carousel as a per-tile ledger first (`INTAKE.md`), then write one prompt per tile.

### A — imagery only (the default)

```
An image for a square LinkedIn tile for The Hoffman Agency, 2160×2160 px.
Subject: [ONE subject — a photograph, a portrait treatment or a texture], [photography seed from the section below, or the house illustration prefix from IMAGERY.md].
Composition: the subject fills [the right half / the lower third]; [the left 60% / the top half] stays plain flat [Deep Navy #182D43 / Teal #145F7B / Purple #6103B9] so type can be set over it later.
NO text, letters, numbers, logos, wordmarks, marks, squiggles, swooshes, frames, rules, badges or icons — the type and every brand asset are added afterwards.
NO gradients, glows, drop shadows, 3D renders, confetti, trophies.
```

Then set every word in the template: the series marker, one headline with one italic emphasis, at most 15 words on the tile.

### B — one tile, one generation (when building is not possible)

Fill the brackets and run it once per tile. The numbers are the brief: don't trade them for adjectives like "restrained" or "minimal" — a model ignores those.

```
ONE square LinkedIn tile, 2160×2160 px, for The Hoffman Agency. Tile [n] of [N].

THE ONE IDEA: [one sentence: what a reader takes away in two seconds].

SURFACE: flat [Deep Navy #182D43 / Teal #145F7B / Purple #6103B9 / Lime #D2EB00 / Aqua #86FFF1 / Violet #CB65FF], edge to edge. ONE accent colour: [Lime #D2EB00 / Aqua #86FFF1 / …]. Type is [white / Deep Navy #182D43]. No other colours.

TEXT — render EXACTLY these words and no others. Do not add, drop, reword, shorten or translate anything. No other text anywhere: no labels, pills, badges, captions, slogans, signatures, handwriting, fake newspaper text.
- Series marker, top-left, small, clean monospace (JetBrains Mono), [white at 85% — 70% fails contrast on teal]: "[Name · n/N]"
- [Hero figure, very large, Poppins ExtraBold, in the accent colour: "[12]"]   (optional)
- Headline, large, Poppins Bold, [white]: "[the headline]". The word "[word]" in an elegant italic serif (Libre Baskerville Italic), in the accent colour. Every other word is sans.
- [Support line, small, Poppins Regular: "[at most 8 words]"]   (optional)
That is [n] words. The maximum is 15.

BUDGET — absolute, not suggestions:
- At most 4 elements on the whole tile.
- At most 3 type sizes, plus the hero.
- At most ONE hand-drawn mark: a single [underline / loose circle] in [white — a different colour from the word it marks], [under / around] "[word]". No other doodles, arrows or scribbles.
- At least 40% of the tile is empty flat colour.
- [No image.] / [ONE image: (subject), occupying (where).]
- Leave the bottom-[left] 320×120 px corner empty: the logo is added afterwards. Do NOT draw a logo or wordmark.

NEVER: mastheads, header or footer bands, divider rules, issue numbers, icons, pills, torn paper, newspaper clippings, paper or grain textures, wavy or swoosh lines, gradients, glows, shadows, 3D, confetti, trophies, emoji.
```

**After it renders:** read every word on the image against the ledger, letter by letter. One added, missing or changed word means regenerate, or rebuild the tile by path A (`CHECKLIST.md` → Content integrity, HARD). Composite the real logo from `assets/`; never keep a generated one. Then count the tile against Section 20.

### Example (filled, path B)

```
ONE square LinkedIn tile, 2160×2160 px, for The Hoffman Agency. Tile 1 of 5.

THE ONE IDEA: trust earns more than attention does.

SURFACE: flat Deep Navy #182D43, edge to edge. ONE accent colour: Lime #D2EB00. Type is white. No other colours.

TEXT — render EXACTLY these words and no others. Do not add, drop, reword, shorten or translate anything. No other text anywhere.
- Series marker, top-left, small, clean monospace (JetBrains Mono), white at 85%: "Point of view · 1/5"
- Headline, large, Poppins Bold, white: "Trust beats attention, every time." The word "attention" in Libre Baskerville Italic, in Lime #D2EB00. Every other word is sans.
That is 5 words. The maximum is 15.

BUDGET — absolute, not suggestions:
- At most 4 elements on the whole tile. At most 3 type sizes, plus the hero.
- ONE hand-drawn mark: a single white underline under "attention". No other doodles, arrows or scribbles.
- At least 40% of the tile is empty flat colour. No image.
- Leave the bottom-left 320×120 px corner empty: the logo is added afterwards. Do NOT draw a logo or wordmark.

NEVER: mastheads, header or footer bands, divider rules, issue numbers, icons, pills, torn paper, newspaper clippings, paper or grain textures, wavy or swoosh lines, gradients, glows, shadows, 3D, confetti, trophies, emoji.
```

---

## Slide (16:9 presentation)

```
A presentation slide for The Hoffman Agency, 1920×1080 px, with [BACKGROUND COLOR] background.

Type — set these IN THE DECK layer, do NOT render them in the image:
* Eyebrow label, top-left, Poppins Bold 22px / 11pt, letter-spacing 0.14em, UPPERCASE, color [Lime Green on dark / Navy 500 on light].
* Hero headline, left-aligned, Poppins Bold or Black — 64–80px / 32–40pt for a content title, up to 120–176px / 60–88pt for a statement or cover — with one or two words in Libre Baskerville italic for emphasis.
* Body subhead, Poppins Regular 30–36px / 15–18pt (default 32px / 16pt), max-width 28em.

Layout: asymmetric — type anchored in the left ~60%, the image or graphic filling the right. No empty right-hand strip (`AGENTS.md Section 2.5`).

Chrome:
* Horizontal logo, bottom-left, ~32px tall, 72px from the left/bottom edges (inside the 0.5″ safe margin). Variant matches background (2-color on paper, navy on lime and cyan, white on purple, teal and lavender, white or white + lime on navy).
* Slide number + label, bottom-right, JetBrains Mono 22px / 11pt, letter-spacing 0.12em, UPPERCASE.

Optional: one hand-drawn annotation (underline / double underline / circle / arrow / tick / cross-out — the approved set in `assets/annotations/`), in a brand colour different from the word it marks.
Optional: one Microsoft Fluent emoji as the slide's single storytelling graphic, following `AGENTS.md Section 8`. In code, use `<fluent-emoji name="[NAME]" variant="3d" size="[96-160]"></fluent-emoji>`. In raster image prompts, request a Fluent-style emoji illustration only when the emoji is the intended hero graphic.

Constraints: NO wavy lines outside the Storyline squiggle motif. NO gradients. NO frosted glass. Square corners (0–2px). NO text, letters, or numbers rendered by the model — set all type in the deck. NO raw unicode emoji, emoji stacks, or decorative emoji. Fluent emoji are allowed only as the deliberate single graphic/story beat.
```

---

## Hero background block (with Storyline squiggle)

```
A hero block for The Hoffman Agency, with the Storyline squiggle as the background motif.

Composition:
* Background: solid Deep Navy (#182d43) covering the full canvas.
* Storyline squiggle — the LINE variant (`storyline-line-lime.svg`), because the field is navy. It sits as a background layer directly above the navy fill and behind the content, edge-locked to the top, right and bottom edges at full canvas height (no bleed; the sharp diagonal ends are absorbed by the frame). Lime. (The boxed monogram is only for light / non-navy grounds — never floated on a navy field.)
* The navy fill holds the content to the left of the waveform — width variable.
* On the navy-extension area: headline in Poppins Bold, 176–240px / 88–120pt, white, with the emphasis — the key word or short phrase — in Libre Baskerville italic, lime green.

Constraints: NO other graphics. NO additional wavy lines, NO arrows. The squiggle is the only motif on the canvas.
```

---

## Annotation reference (for AI hand-drawn marks)

When asking an AI to add a hand-drawn mark, use these exact terms:

| Mark | Prompt phrase |
|---|---|
| Underline | "hand-drawn single underline beneath [word], lime green, 4px stroke, slightly imperfect" |
| Double underline | "hand-drawn double underline beneath [word], purple, 3px parallel strokes, slightly imperfect" |
| Circle | "loose hand-drawn ellipse around [word/phrase], lime green, 4px stroke, organic shape — not perfect" |
| Cross-out | "hand-drawn diagonal strike-through across [word], purple, 4px stroke" |
| Arrow | "hand-drawn curved arrow from [point A] to [point B], lime green, 4px stroke, organic curve" |

**Banned visual elements** — explicitly exclude these in your prompt:

> "NO wavy decorative lines outside the Storyline squiggle motif. NO squiggly arrows. NO geometric shapes with hard edges as decoration. NO gradients, drop shadows, or glows. NO stock photography. NO raw/decorative emoji or unicode pictograms unless a named Fluent emoji is the intentional storytelling device. NO logos on the body of carousel tiles (cover/closing only)."

---

## Voice guidance for copy

When asking an AI to write headline or body copy for Hoffman:

```
Write in the voice of The Hoffman Agency: Smart, Human, Energetic, Distilled, Bold, Creative, Authentic. Short sentences. Active voice. Lead with the punchline. No agency jargon (no "leverage", "end-to-end", "best-in-class", "at the intersection of", "revolutionary", "disruptive", "storytelling solutions"). No decorative emoji. CTA is a direct verb + object, never "Learn more". Italicize the line's emphasis — one key word or short phrase — chosen for sound and meaning, not grammar.

Topic: [...]
Format: [headline / pull quote / body paragraph / CTA]
Length: [...]
```

---

## Photography (placeholder `__prompt` seeds)

> These are **photography** seeds (people at work, offices, streets). A generated photo sets a mood; it never stands for our real team, office, event or client (`IMAGERY.md`). For flat-editorial **illustration** — concepts and metaphors — use the **Hoffman house illustration style** in `IMAGERY.md`, not these.

Every `.tha-placeholder` for a photo carries a `__prompt` — one or two sentences an image generator can run with. Build it from this template:

```
[SHOT TYPE — candid documentary photo / environmental portrait / wide shot / close-up / over-the-shoulder],
[SUBJECT — who is doing what, concretely],
[LIGHT — natural window light / soft directional light / warm ambient],
[WARDROBE/SET — business-casual, lived-in workspace, no staging],
bright high-key, clean NEUTRAL white balance, eye-level, documentary style. [ASPECT RATIO + pixel size from `AGENTS.md Section 4`, e.g. 16:9 · 1920×1080px].
```

Always exclude: `no stock-photo posing, no motion blur, no lens flares, no 3D renders, no dark moody grade, no heavy amber grade.`

> ⚠️ **Corrected in v2.14.0.** This template used to say *"warm colour grade… no cool-blue
> grade."* **That was wrong**, and it is why generated imagery kept coming back amber and
> murky. The official Visual Identity deck's reference photography is **bright, high-key
> and clean, on a neutral white balance** — windows blown out to white, open shadows.
> **Colour comes from saturated wardrobe and solid backdrops, not from a grade.**

Add `no suits` **only when business-casual genuinely suits the subject** — it is the house lean, not a rule, and a formal sector or a formal moment can carry a suit.

### Examples

- *Bright high-key photo, comms team mid-conversation around a laptop, natural window light, business-casual in saturated colours, clean neutral white balance, eye-level, unposed. 16:9.*
- *Environmental portrait, tech executive, shoulders up, direct eye contact, soft natural light, clean neutral white balance, shallow depth. 4:5.*
- *Black-and-white editorial portrait, CTO seated by a window, soft directional light, direct gaze, honest skin texture, no retouching gloss. 4:5.* (B&W is allowed for case-study portraits only.)
- *Wide shot, engineering team reviewing work on a glass wall, dusk light through office windows, neutral white balance, nobody aware of the camera, documentary, dark tones that hold white type. 16:9.* (For full-bleed heroes — ask for dark tones so the navy overlay + white type read.)

### Wardrobe: vary it deliberately, or every shot looks like the same shot

The fastest way to make a photo library look cheap is to write the same wardrobe
line into every prompt. It happened here: **"business casual in saturated colours
— cobalt blue, warm orange, crisp white, soft pink"** went into nearly every
prompt, and the result was **cobalt blue in about 20 of 32 photographs**, almost
every garment a crew-neck knit or a plain button shirt, and essentially no pattern
in the entire set.

**Vary along five axes, and name them explicitly in the prompt:**

| Axis | Reach for |
|---|---|
| **Colour** | The whole brand palette *and* the muted range — sand, stone, cream, charcoal, olive, rust, burgundy, camel, sage, plum |
| **Garment** | Blazer, cardigan, overshirt, gilet, denim jacket, rollneck, polo, tee, shirt-dress, tunic, waistcoat — not just knits and button shirts |
| **Pattern** | Stripe, check, gingham, houndstooth, glen check, batik, songket, floral, buffalo check |
| **Texture** | Linen, denim, corduroy, herringbone, cable knit, silk crepe, fleece, leather |
| **Layering** | A jacket over a shirt, a vest over a knit, a coat carried over an arm, a scarf |

**Most people should NOT be in a hero colour.** Real offices are largely neutral
with one or two accents, and so is the brand's own reference photography. Saturated
brand colour is a *punctuation mark* in a photograph — one or two garments in a
group shot, not all of them.

**Put the repeats in the negative prompt.** Once a colour or garment has appeared a
few times, ban it by name: `no cobalt blue, no crew-neck knit sweater, no plain
button shirt`. Models gravitate to the same safe choices unless told not to.

**Cultural specificity counts as variety and is not optional** — batik as genuine
Jakarta office wear, songket-inspired print in Kuala Lumpur, a patterned tudung.
See the per-city notes below.

### The four official categories (VI deck, slides 25–28)

The brand's own photography guide defines **four**, each with its own technical
spec. A moodboard that only shows one of them is not showing the brand.

| Category | What it is | Technical |
|---|---|---|
| **Digging Stories** | The work. 2–5 people, diverse, discussion in the office. Professional but approachable. | Medium shot · eye level · **f/4–f/5.6** · natural lighting |
| **HA Moments** | The culture. How a good day at work feels: activity, celebration, family. Nobody posing. **For our own moments, use real phone photos.** | Natural lighting · candid |
| **Storyteller · Business** | Portrait. Emotion, confidence. Different coloured clothes encouraged. | **50–80mm · f/5.6 · loop lighting** · eye level · **solid studio backdrop** |
| **Storyteller · Creative** | Portrait. Fun, personality, accessories, posing differently. | Same, with creative posing |

**"No suit and tie" is official policy**, stated on three of those four slides. It
is the house lean, not an absolute — a formal sector or a formal moment can carry
one — but the default is business casual.

**The treatment, in one line:** bright, high-key, clean neutral white balance,
open shadows, windows blown to white, **saturated wardrobe and solid backdrops
carrying the colour.** Never a dark or amber grade.

### In situ, not "candid" — the four moves that actually do it

Writing *candid* and *no staging* in a prompt does not produce a candid photo. It
produces the stock-library version of one: people walking abreast, evenly spaced,
turned toward each other, smiling, dead-centre, nothing in the way. That is a
pose of candidness. Four concrete moves break it, and they have to be spelled out:

1. **Give them a task, not a verb.** Not "walking and talking", not "collaborating"
   — a specific thing with a purpose and an awkward bit. Stowing a helmet under a
   scooter seat. Taking a bag of kopi across a counter. Shaking rain off a
   collapsed umbrella. Threading a bike lock while a backpack pulls you off
   balance. The awkwardness is what sells it.
2. **Say nobody is aware of the camera.** Explicitly: *"Nobody looks at the
   camera. Taken by a bystander who did not stop the scene."* A subject who knows
   they are being photographed stands differently, and the model draws that.
3. **Put something in the way.** *"Shot past the out-of-focus [scooter / shoulder /
   vending machine / handlebars] in the near foreground."* A clear, unobstructed
   view is the signature of a photographer who was allowed to set up. An
   obstruction says someone was just standing there.
4. **Break the composition on purpose.** *"Off-centre imperfect framing, the frame
   clipping objects at its edges."* Symmetry reads as art direction.

Then name the failure modes as negatives, because they are the defaults:

```
no stock-photo posing, no smiling at the lens, no group walking abreast,
no arranged huddle, no symmetrical clean framing
```

Also: **let people be ordinary.** Varied ages and builds, unglamorous posture,
honest skin texture, a crooked lapel mic, ink on a finger. And let the place be
cluttered — the stuff of a room (mismatched mugs, a cardigan on a chair back,
crossings-out on a page) does more for believability than the room itself.

### Market shots — the per-city notes

`AGENTS.md Section 3.5` sets the rule: if a slide is about a market, the image has
to be recognisably that market. These are the notes that make it work. Add a
**MARKET** line to the template — city and district, street texture, local
wardrobe, climate — and the shot comes back looking like the place.

**Specify the wardrobe, not the race.** Asking a model for an ethnicity gets a
caricature; asking it how people in that city dress for work gets you the city.

| Office | Street texture that reads as home | How people actually dress for work |
|---|---|---|
| **Taipei** · Da'an, Dunhua S. Rd | Banyan and camphor over the pavement, a rank of parked scooters, tiled mid-rises with rooftop water tanks | Relaxed and comfortable — oversized soft shirts, wide-leg trousers, muted earth tones, canvas tote, white sneakers, a sun umbrella |
| **Seoul** · Yongsan, Hangang-daero | Wide swept pavement, glass towers, Namsan's wooded slope behind, ginkgoes | The most fashion-forward — oversized monochrome tailoring in cream/charcoal/beige, cropped trousers, immaculate white sneakers, structured tote |
| **Tokyo** · Kyobashi, Chuo-ku | Narrow immaculate streets, vending machines, tidy utility poles, vertical signage | The most conservative — navy and grey, precise fit, leather briefcase, restrained and low-contrast |
| **Hong Kong** · Central, Queen's Rd | Steep pavements, dense vertical signage, trams, bamboo scaffolding | Sharp and fast — fitted dark tailoring, crisp shirts, good leather, moving at pace |
| **Beijing** · Jianguomenwai CBD | Wide boulevards, ginkgoes, tall glass, dry northern light | Status-aware — structured blazers even off-duty, darker sharper palette, polished shoes |
| **Singapore** · North Bridge Rd | Shophouses with five-foot ways, rain trees, glass behind | Tropical and unfussy — short sleeves, **no jackets ever**, office pass on a lanyard. Genuinely multiracial: Chinese, Malay (incl. tudung) and Indian Singaporean |
| **Kuala Lumpur** · Jalan Sultan Ismail | Monorail line, angsana and palms | Smart-casual tropical, modern tudung common. Malay, Chinese and Indian Malaysian |
| **Jakarta** · Sudirman / SCBD | Wide boulevard, glass towers, pedestrian overpasses, palms | **Batik is real office wear**, not costume. Modern hijab common |
| **Bangkok** · Wireless Rd, Lumpini | The Skytrain line overhead, orange motorcycle-taxi vests at the kerb | Brighter and well-pressed — smart blouses, soft silk-like textures |
| **San Jose** · The Alameda | Low-rise Californian commercial, palms, wide dry sky, golden light | The most casual anywhere — fleece vest, jeans, company tee, backpack. **No ties at all** |
| **Portland** · Lloyd District | Damp pavement, Douglas firs, the MAX light-rail, brick and a green bike lane | The Pacific Northwest uniform — waxed or shell jacket, flannel, beanie, jeans, boots, coffee in hand; olive, brown, denim |
| **Boston** · Franklin Street | Granite and brick meeting glass towers, black iron lamp posts, autumn leaves on the kerb | East-coast smart — herringbone coat over a rollneck, quilted gilet and scarf, chinos, loafers; navy, cream, tan |
| **London** · Kings Cross Road | Wet pavement, black cab and red bus, yellow-stock brick terraces, plane trees, black railings | Layered and weatherproof — wool overcoat or quilted jacket over a knit, dark denim or cords, leather boots, canvas tote; greys, olive, camel |
| **Munich** · Rosental, Altstadt | Cobbles, market awnings, racks of bicycles, a church spire, ochre and cream facades | Smart but unshowy — tweed or wool blazer over an open collar, field jacket and scarf, dark trousers; earth tones, no ties |
| **Paris** · rue Feydeau, 2e | Café terrace, rattan chairs, a marble bistro table, Haussmann limestone, iron balconies | Effortless tailoring — trench, black blazer over a cream shirt, a silk scarf, a Breton stripe; navy, black, beige |
| **Shanghai** · former French Concession | Plane trees, shikumen stone-gate lanes, a scooter at the kerb, towers glimpsed beyond | Polished and quiet — belted trench, oversized cardigan over a striped shirt, pleated wide-leg trousers, structured bag; beige, cream, grey |

Two things that give a fake away instantly: **a blazer on a tropical pavement at
noon**, and **legible signage** — generated lettering is always gibberish, so ask
for script *distant and out of focus*.

The finished shots are in `assets/photography/cities/`, one per office city. They were generated from these notes, so none shows a real Hoffman office or its staff.

---

## Files referenced

- `README.md` — full design system
- `DESIGN.md` — portable AI context file (google-labs-code/design.md format)
- `CHECKLIST.md` — the delivery gate (HARD checks + delivery report)
- `assets/` — logo variants and Storyline squiggle SVGs

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
