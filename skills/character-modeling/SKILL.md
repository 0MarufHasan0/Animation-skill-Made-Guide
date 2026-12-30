---
name: character-modeling
description: 3D character modeling fundamentals for animation — proportion-driven base meshes, deformation-ready topology (edge loops at joints), facial topology, hair/costume construction for movement, and model-sheet-to-mesh translation. Use when building 3D characters, reviewing meshes for rigging/animation, or translating 2D designs into 3D. Depends on character-design and character-model-sheets. Modelling-tool execution claims require adapter verification — this skill teaches the craft, not fake automation.
---

# Character Modeling (3D)

A character model is built **for deformation first and beauty second**.
Pretty topology that tears at the elbow is a failed model.

## Workflow

1. **Proportion blockout from the model sheet** — match head/body ratio, eye
   line, and shoulder/hip widths exactly; identity lives in proportions
   (character-consistency locks apply to meshes too).
2. **Primary masses** — head, torso, limbs as clean volumes; silhouette
   readable before any detail. In clay/gray preview, not textured.
3. **Deformation topology** — concentric edge loops around eyes/mouth/shoulders/
   elbows/knees; no triangles/ngons on bend areas; pole placement away from deformation peaks.
4. **Face** — eye loops, mouth loop for shaping, nose/chin massing that survives
   expression shape keys/blendshapes. Test range: jaw open, brow raise, smile —
   mesh must not invert at extremes used in production.
5. **Costume/hair as separate meshes** parented logically (skinned or rigid
   to the right bones) with clearance through the joint range — test with the
   rig's extreme poses before detailing.
6. **UVs & texture** — seams at natural breaks (behind ears, inner arms, hairline
   back); texel density consistent across body; palette from the locked identity hexes.

## Review gates

- Bend test: elbow/knee/shoulder at production limits — no pinching/explosion.
- Expression test: full smile/frown/shock range — no lip intersects, no eye clipping.
- Silhouette test at final camera distances; detail only where camera actually reads it.
- Identity test: mesh vs model sheet overlay (proportions, eye placement) — drift = remodel, not texture blame.

## Boundaries

- This skill is **method**, tool-neutral. Blender/Unreal/etc. specifics belong
  in `adapters/` after hands-on verification on the production machine.
- 2D rigging preparation is a different skill (`rigging-preparation`); don't
  apply mesh topology rules to flat vector layers.
