---
name: 3d-animation-workflow
description: 3D animation pipeline literacy — blockout, modeling/scene building, rigging, animation, camera, lighting and rendering stages, plus per-shot method decisions between 3D and 2D/AI routes. Use when planning or reviewing 3D shots, writing Blender (or other DCC) workflows, or choosing 3D vs 2D for a shot. Depends on production-workflow. Tool execution claims require the adapters/ verification (Phase 11) — this skill teaches the pipeline, it does not fake renders.
---

# 3D Animation Workflow

3D changes *where* the work happens, not *what* good animation is:
the animation-core principles (timing, arcs, anticipation, staging) apply
unchanged. This skill sequences the 3D-specific production stages.

## Pipeline stages

1. **Blockout** — primitives + camera match to the storyboard at final lens.
   If the shot doesn't read in blockout, modeling won't save it.
2. **Modeling / scene build** — topology that deforms (edge loops at joints),
   real-world scale, reusable environment assets with the same registration
   discipline as 2D (ids, missing list, no invented assets).
3. **Materials & lookdev** — palette/outline language from the style bible
   translated to shaders; toon/Cel shading is a *declared* pipeline choice.
4. **Rigging** — control rigs over deformation rigs; FK/IK switchable limbs,
   constraints mirroring the 2D contract (limits are production data, not defaults).
5. **Animation** — keys in pose-to-pose with breakdowns; graph-editor spacing
   over linear defaults; cycles loop on contacts. Reuse the 2D preset *intent*
   (walk/run phase relationships) rather than copying numbers blindly.
6. **Camera & lighting** — lens choice is shot-scale grammar; light rigs per
   declared lighting state (art-direction), volumetrics/shadows budgeted for render time.
7. **Render** — samples vs style: flat/toon styles need few samples + denoise care;
   realistic needs budget honesty (time per frame × frames = schedule).
8. **Compositing/export** — passes, colour management, delivery specs (post-production skill).

## Method selection honesty

3D shines for: camera moves through space, reusable sets, consistent
multi-angle coverage, mechanical motion. It loses (vs 2D rigs) for:
exaggerated squash/smear acting, fast iteration on flat styles, and when
the team lacks modeling time. Record the choice per shot (hybrid-production).

## Adapter boundary

Blender (or other DCC) button-level instructions, scripts and version quirks
live in `adapters/blender/` (Phase 11) and are only claimed after execution
is verified on the production machine. Until then this skill teaches the
pipeline in tool-neutral terms — never claim a render happened that didn't.

## References
- `references/pipeline-stages.md` — stage checklist with common failure modes
