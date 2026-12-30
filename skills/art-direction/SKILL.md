---
name: art-direction
description: Visual art direction and style-bible authoring — art style, outline/shading language, colour-palette design, lighting direction states, composition values, and the exaggeration dial that keeps a production visually coherent. Use when establishing or revising a project's look, reviewing style drift, or writing the style bible specialists obey. Depends on animation-core.
---

# Art Direction

The style bible is the production's visual constitution. Every specialist
(character, environment, camera, generation prompts) cites it instead of
inventing local taste. This skill authors and stewards it.

## Style-bible contents (deliverable)

1. **Art style family** — flat cartoon / thick-outline / soft pastel / bold vector /
   storybook / anime / minimal / painted (pick one primary; hybrids allowed if stated).
2. **Outline & shading language** — outline weight + colour (near-black vs tinted),
   shading model (flat cel / soft gradient / painterly), texture allowance.
3. **Colour palette system** — channel/project palettes per key element class
   (characters, environments, sky, ground, accents) as locked hex families,
   plus how palettes shift by time-of-day/mood states.
4. **Lighting direction states** — key light logic per state (day/warm/cool/night/
   dramatic): direction, value range, what stays readable in shadow.
5. **Composition values** — preferred shot scales, headroom habits, foreground
   framing style, negative-space philosophy.
6. **Exaggeration dial** — low/medium/high (see animation-core) + acting amplitude caps.
7. **Forbidden list** — off-style elements (photoreal textures, off-palette hues,
   mixed outline weights) that QC rejects on sight.

Template + recipes: `references/style-bible.md`.

## Palette design method

- Build from **character first**: lead character colours are the anchor;
  environments are tuned around them (complementary/analogous logic, value separation).
- 60/30/10 rule per frame family: dominant, supporting, accent.
- Lock hexes at bible time; per-scene lighting tints values but never swaps hue families.
- Test palette at thumbnail + in grayscale: value structure must survive colourblindness-ish checks.

## Lighting direction states

Declare 2–4 named states per production (e.g. `daylight`, `warm interior`,
`sunset`, `night`) with: key direction, shadow value floor, practical sources,
and which elements keep accent colour. Scenes pick a state; they don't invent one.

## Stewardship

Style-bible changes are identity-class changes for the whole production:
diff, confirm, log (same gate pattern as character/environment consistency).
New channels get new bibles — never edit one channel's bible for another's needs.

## References
- `references/style-bible.md` — template + palette/lighting recipes
