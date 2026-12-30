---
name: architecture-and-props
description: Reusable environment asset design — buildings, vegetation, furniture, vehicles, signage and props as a consistent object library with shared scale, silhouette and style rules. Use when designing new buildings/props/vegetation, auditing an asset library for style drift, or specifying assets for background-illustration to place. Depends on environment-design.
---

# Architecture & Props

Props and buildings are a **cast**: recurring characters of the world.
Design them as families with shared scale and silhouette grammar, or every
scene invents a new universe.

## Asset families (canonical library)

- **Nature**: round tree, pine tree, bush, flower patch, potted plant, mountain, cloud
- **Furniture**: chair, table, sofa, bed, bookshelf, floor lamp
- **Structure**: door, window, house, fence
- **City**: tower building, car, street lamp, sign post, road segment

Full inventory + design notes: `references/object-library.md`.
New assets enter the library only through registration (id, name, family,
description, artwork reference) — placements reference registered ids,
never ad-hoc shapes. User-registered assets (custom SVG/raster) join the
same families under the same rules.

## Family design rules

1. **One scale system.** Doors ≈ character height ×1.15; chairs seat at knee
   height; trees 2.5–4× door height. Write the scale anchor in the library doc.
2. **Silhouette first.** Every asset must read in solid black at thumbnail size:
   pine triangle, house roof+door, car cabin+wheels. Detail is added after.
3. **Style lock.** Same outline weight family, same corner radius language,
   same value range as the style bible. A photoreal chair in a flat world is a bug.
4. **Variant discipline.** Round tree / pine / palm are *variants of one family*
   (canopy on trunk): shared trunk logic, distinct canopies. Don't design
   unrelated one-off trees per scene.
5. **Vegetation grammar**: canopy masses (2–3 overlapping rounds), trunk taper,
   ground contact shadow ellipse. Flowers = dots-with-stems at this scale, never petals detail.
6. **Architecture grammar**: base/body/roof reads; window rhythm (even spacing,
   lit/unlit states); door placement marks entrances actors actually use.
7. **State variants are separate registered assets** (day/night windows,
   broken/intact, seasonal) — never repaint a placed asset per scene.

## Placement guidance (feeds environment layer plan)

- Ground-contact assets sit on the ground layer's contact line; wall-mounted
  items (windows, signs) anchor to their wall/building layer.
- Scale by depth layer: far assets smaller + lower contrast (aerial perspective),
  foreground assets cropped by frame edges.
- Repeated assets rotate/flip/vary scale ±15% — clones at identical size read as copy-paste.

## Review

Library audit: every placed asset id registered? Scale anchors consistent?
Outline/palette within style bible? Variants registered instead of edited in place?
