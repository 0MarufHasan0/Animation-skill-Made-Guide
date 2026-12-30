---
name: post-production
description: Post-production — picture assembly/compositing order, editing rhythm, FFmpeg automation recipes (probe, convert, burn subtitles, loudness, render), export/delivery specs, and the final QC handoff. Use when assembling shots, rendering previews/finals, or preparing delivery packages. Depends on animation-quality-control and production-workflow.
---

# Post-Production

Post turns approved shots into a **delivered file that matches its spec** —
verified by probing the output, never by trusting the render log.

## Editing craft

- **Cut on action** moves energy forward; **cut on reaction** lands emotion/comedy.
- **J/L cuts**: audio anticipates picture (J) or trails it (L) — use to smooth
  transitions and carry emotion across cuts; log them, they're choices not accidents.
- **Breathes are edits too**: reaction holds from the animatic survive assembly;
  tightening them away is a director-level change, not an editor shortcut.
- Assembly order rules below still govern; this section governs *why* cuts fall where they do.

## Assembly order

1. **Picture lock** — shot order/durations final (from animatic lock + production changes logged).
2. **Composite** — plates/rigs/generated layers in declared order; colour/lighting
   continuity across cuts checked here (grade tints are lighting states, not fixes).
3. **Sound build** — dialogue → narration → SFX → music with ducking per sound direction.
4. **Subtitles** — sidecar masters placed; burn-in only when delivery requires it.
5. **Render** — encode per delivery spec; keep a lossless/mezzanine master when platform allows.

## FFmpeg automation (verified patterns)

Recipes + encoder fallback logic: `references/ffmpeg-recipes.md`.
Core principles (the recipes instantiate them):

- **Probe everything**: `ffprobe` the output (codec, resolution, fps, duration, streams).
- **Encoder honesty**: hardware encoders (h264_qsv on Intel Arc, verified) when present,
  software libx264 as guaranteed fallback — record which encoder actually ran.
- **Never upscale-render silently**: render at delivery size from the highest-quality source.
- **Loudness**: normalize to the platform target with a true-peak ceiling; verify after.

## Editing rhythm

Cut on action for energy, on reaction for emotion/comedy (camera-direction covers grammar).
Hold punchline beats from the animatic — don't tighten them away in assembly.

## Delivery package

Video file (probed) + subtitle sidecars (SRT/VTT) + metadata (titles/descriptions/tags
from the Director/publishing stage) + QC log signed by animation-quality-control.
Filenames, duration, and specs in the log must match the probed files exactly.

## Failure protocol

Render/probe failures are logged with the exact command, encoder, and error.
Retry order: fix the named cause (missing font, codec, path) → software
fallback encoder → report blocked with evidence. Never ship a file whose
probe you haven't seen, and never reuse a stale "successful" output file
from a previous render as if it were the new one — timestamps and durations
in the QC log must match the delivered bytes.

## References
- `references/ffmpeg-recipes.md` — probe/convert/render/burn recipes with fallbacks
