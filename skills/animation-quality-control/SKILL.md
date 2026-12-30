---
name: animation-quality-control
description: Quality-control foundation for animation productions — consistency, mechanics, facial acting, lip-sync honesty, subtitle sync, audio, and export-spec checklists with pass/fail recording. Use at every stage gate, before animatic lock, before export, and whenever reviewing generated or human-made shots. Companion to production-workflow gates; depends on animation-core.
---

# Animation Quality Control

QC is a *recording* discipline: every check ends in pass / fail / not-tested
with a note. "Looks fine" is not a QC result.

## The non-negotiables (auto-fail)

1. **Identity drift** — a character's face/hair/outfit/palette changed without the
   explicit consistency confirmation. (Compare against the locked identity profile.)
2. **Invented assets** — any referenced character/background/rig/voice/preset ID
   that is not registered. Missing must be listed, never fabricated.
3. **Timing arithmetic broken** — shot durations don't sum to target, or a
   dialogue/subtitle span escapes its shot.
4. **Fake success** — audio claimed generated but silent/wrong, timings claimed
   aligned but estimated, GPU/render claimed but not exercised. Labels must match reality:
   `estimated` stays estimated, `mock` stays mock, `unavailable` stays unavailable.
5. **Language mixing** — dialogue/subtitles drift from the declared language
   (mixed BN/EN unless the script approves it line-by-line).

## Checklists (load detail references on demand)

- **Consistency**: proportions, palette, lighting direction, screen direction,
  eyelines, prop/hand states, environment style vs style bible.
  → `references/checklists.md` §Consistency
- **Mechanics & acting**: anticipation present, arcs (no robotic linear paths),
  follow-through, weight in landings, expression readability at thumbnail size,
  blink/gaze aliveness. → §Mechanics
- **Lip-sync honesty**: timing source declared (provider / estimated / unavailable),
  mouth closures at bilabials, no viseme claims beyond the timing evidence.
  → `references/timing-verification.md`
- **Subtitles & audio**: lines fit shot timing, reading speed humane, speakers
  labelled, no clipped/overlapping dialogue, music doesn't bury voice.
- **Export**: probe the actual file (codec, resolution, fps, duration, audio
  streams) — never trust the render log alone.

## Recording format

Per shot or per film (state scope): item · result (pass/fail/not-tested) ·
evidence (frame/time/file) · fix owner. Not-tested is an honest result;
pretending it passed is the only real failure.

## When QC fails

Route back to the owning specialist (acting → character-acting, timing →
production-workflow, sync → lip-sync-planning, identity → character-consistency).
Re-run the failed items after fixes; keep the previous fail notes in the log
(audit trail beats a clean-looking lie).

## References

- `references/checklists.md` — full checklists per category
- `references/timing-verification.md` — numeric timing invariants + how to verify
