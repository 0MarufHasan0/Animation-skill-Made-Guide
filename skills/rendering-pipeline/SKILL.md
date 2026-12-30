---
name: rendering-pipeline
description: Rendering and export pipeline — render settings by style, passes/layers, colour management, render-time budgeting, encoding/delivery specs, and probe-verified outputs. Use when preparing renders, choosing engine settings, troubleshooting slow/ugly renders, or packaging final exports. Depends on post-production and animation-quality-control. FFmpeg encoder specifics live in post-production + adapters/ffmpeg.
---

# Rendering Pipeline

Rendering converts approved animation into files. Done well it's boring:
settings are declared per style, costs are estimated before committing,
and outputs are **probed**, never trusted.

## Settings by style (declare in the style bible)

| Style | Engine approach | Watch-outs |
|---|---|---|
| Flat 2D/vector | vector rasterize / compositing export | line-weight scaling at delivery res; alpha edges |
| Toon 3D | few samples + edge/outline passes | banding in gradients; outline thickness vs distance |
| Soft/painterly 3D | moderate samples + denoise | denoise smearing faces; test at delivery size |
| Realistic 3D | path-traced budget per frame | time × frames estimate before committing (3d skill) |

## Passes & compositing

Render/store meaningful passes (beauty, alpha, depth, normals/AOVs where the
pipeline uses them) so relighting/recompositing doesn't force full re-renders.
Name passes consistently; archive the exact settings file with the project.

## Colour management

- One working colour space end-to-end (linear workflow): textures/scenes
  declared sRGB vs linear correctly; view transform chosen once per production.
- Double-gamma (washed out) and crushed blacks are the classic failures —
  check a known grey ramp frame at QC, not eyeballs alone.

## Budgeting & throughput

Estimate: `seconds/frame × frames` on ONE test frame at final settings.
GPU VRAM ceiling (this machine class: 8 GB) limits resolution/samples —
exceeding it spills to RAM and collapses throughput; choose settings that fit,
or split renders (passes at lower cost). Queue order: finals before previews.

## Encoding & delivery (handoff to post-production recipes)

- Master: highest-quality codec the delivery allows; platform encodes derive from it.
- Verify with ffprobe: codec, resolution, fps, duration, audio streams, loudness.
- Subtitles: sidecar masters (SRT/VTT) travel separately; burn-in only when required.
- Package: video + subtitles + metadata + QC log; filenames/versions consistent.

## Failure protocol

Render crash/OOM → reduce samples/resolution or split passes (log the change).
Encoder failure → software fallback (libx264) with the fallback recorded.
Never deliver a stale file from a previous render as the new output.
