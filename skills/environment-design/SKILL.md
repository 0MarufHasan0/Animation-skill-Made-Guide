---
name: environment-design
description: Environment and world design for animation — place conception, category taxonomy (indoor/outdoor/special/custom), depth-layer planning (sky to foreground), spatial logic, and writing the environment brief every background must obey. Use FIRST when creating any new location/background, planning a scene's setting, or reviewing whether a place reads clearly. Depends on animation-core; pairs with art-direction for style.
---

# Environment Design

A background is a **stage set**, not a picture: characters must be able to act
in it, the camera must move through it, and it must survive reuse across
episodes. Design the place, then derive the layers.

## Workflow

1. **Place before pixels.** Answer: what is this place, who uses it, what
   happens here? One sentence of function beats ten adjectives of decoration.
2. **Category.** Pick from the reusable taxonomy — indoor (bedroom, living
   room, kitchen, classroom, office, shop, restaurant, hospital, laboratory…),
   outdoor (village, city, street, park, forest, beach, mountain, garden…),
   special (fantasy, space, underwater, historical, futuristic, dream) —
   or declare a **custom** category slug when none fit. Categories are
   reusable across productions; the *specific place* is still original.
3. **Depth plan (9-layer model).** Separate the place into ordered layers:
   sky · far background · mountains/skyline · buildings · midground ·
   ground · objects · foreground · decorative. Assign each a **depth value
   0 (far) → 1 (foreground)** — this is what makes parallax camera moves possible.
   If two elements can't be separated into layers, the camera can't move between them.
4. **Spatial logic.** Entrances/exits, where characters stand/sit, sightlines,
   practical light sources (windows, lamps) that justify the lighting state.
   Mark actor zones on the plan; furniture nobody can walk around is set dressing failure.
5. **Environment brief (deliverable).** Category, function sentence, layer
   list with depths, palette seed colours, lighting/time/weather states,
   perspective choice, key props (→ architecture-and-props), consistency
   fields (→ environment-consistency). Template: `templates/environment-brief.md`.

## Design rules

- **Layers are promises.** Sky stays sky; foreground stays foreground. Baking
  a tree's shadow into the sky layer breaks parallax forever.
- **Value separation:** adjacent layers need a lightness/hue step so
  silhouettes never merge — especially behind character colours.
- **One hero element per place** (the big tree, the clock tower, the window
  light shaft). Everything else supports it.
- **Reusable ≠ generic.** Category grammar (village = houses+road+fields) is
  shared knowledge; the *specific* village is designed for this story.

## Handoff
To `background-illustration` (rendering the brief as artwork),
`architecture-and-props` (asset families), `environment-consistency` (locking
+ reuse rules), `art-direction` (style bible alignment).

## References
- `templates/environment-brief.md` — copy per location
