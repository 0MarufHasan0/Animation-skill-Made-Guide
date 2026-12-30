---
name: background-illustration
description: Background illustration craft for animation — perspective systems, depth/value separation, lighting continuity, clean layered shapes, foreground framing, and parallax-ready painting for indoor/outdoor/fantasy places. Use when painting, generating, or reviewing a background plate, or when a background looks flat, busy, or fights the characters. Depends on environment-design and art-direction.
---

# Background Illustration

A finished background must do three jobs at once: **place** (readable location),
**stage** (characters act in front of it without fights), and **separate**
(layers move at different rates without breaking).

## Perspective systems (choose per place, then obey it)

- **Side view** — default for dialogue/staging; horizon high/low decides ground share.
- **Front view** — interiors facing camera; symmetry can be a style statement.
- **Three-quarter** — richer depth for exploration/travel scenes; costlier to keep consistent.
- **Top-down** — planning/map-like clarity, games-adjacent staging; characters need top-down designs.
- **Isometric** — diorama clarity; strict angles, no lens distortion allowed.
Picking perspective is an environment-design decision; illustration's job is
never breaking it (one vanishing logic per plate, even stylized).

## Painting rules

1. **Value steps between layers.** Sky ≠ far hills ≠ midground ≠ ground ≠ foreground
   in lightness *or* hue. If two layers share a value edge, silhouettes merge —
   especially behind the lead character's colours.
2. **Detail budget by depth.** Foreground gets texture/edges; far layers simplify.
   Uniform detail everywhere = flat cardboard.
3. **Light is one system.** One key direction + practicals (windows/lamps) justify
   every highlight/shadow. Time-of-day/weather states change the *whole* plate's
   values, not one corner.
4. **Clean shapes, loose texture.** Animation backgrounds read as shapes first;
   painterly texture is seasoning. Outlines: one stated weight family (see style bible).
5. **Actor zones stay calm.** Keep midground behind characters lower-contrast and
   lower-detail than the characters. Busy backgrounds behind faces are a QC fail.
6. **Foreground frames, never blocks.** Foreground elements crop at edges
   (branches, doorframes) to create depth; they never cover faces or the action zone.

## Parallax-ready separation

- Each depth layer is painted **complete at its edges** (no element clipped by
  a neighbouring layer's boundary in a way that tears when shifted).
- Overlap margins: side elements extend beyond frame edges by the max parallax shift.
- Ground plane is its own layer — characters' feet contact lives there; never
  bake contact shadows into a shifted layer.

## Generated plates: concept vs stage plate (hybrid rule)

AI-generated images serve as **concept references** (composition, palette,
mood) — never directly as stage plates. Small diffusion models routinely miss
eye-level staging (top-down/pattern compositions with no flat character ground).
The production plate is rebuilt in the layered editor from the concept's
*composition decisions* (horizon height, layer order, hero element placement),
then passes the review checks below. A generated image may be used directly
only when it independently passes every check including the shift test.

## Review checks

- Squint test: 3 value masses readable (sky / mid / ground)?
- Character test: place the lead silhouette — instantly separable?
- Shift test: slide layers ±parallax range — no holes, no tears, no merged silhouettes?
- Light test: can you name the key light source and direction?

## References
- `references/perspective-and-depth.md` — systems + value-step recipes
