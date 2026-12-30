---
name: sound-and-music-direction
description: Sound design and music direction for animation — SFX cue writing with shot-relative timing, BGM mood mapping to story beats, narration/music ducking, and silence as a deliberate tool. Use when specifying sound cues in a shot list, choosing music moods, or reviewing a mix for clarity. Depends on scene-breakdown.
---

# Sound & Music Direction

Sound is half the performance. Cues are *written* (name + shot-relative offset
+ intent), not discovered in the mix.

## SFX cue writing

Per cue: name (descriptive, e.g. `door-creak-short`), offset within the shot,
target event (what on screen it belongs to), and style notes (cartoon-realistic
vs realistic). Rules:

- SFX land on their visual events within ±2 frames for story-critical hits.
- One hero cue per beat; kitchen-sink layering buries dialogue and reads as noise.
- Cartoon library sounds (boing/pop/slide) are the exaggeration dial applied to audio —
  match the visual style budget, don't mix photoreal foley into flat cartoons accidentally.

## BGM mood mapping

Moods are production vocabulary (happy · sad · tense · calm · adventurous ·
funny · emotional · energetic · mysterious · none). Map from the *beat*, not
the location: same village square can be `calm` (morning), `tense` (ambush),
`emotional` (farewell). Change mood only when story emotion genuinely shifts;
log entry/exit intent per cue (fade in under dialogue, sting on turn).

## Dialogue-first mixing

- Music ducks under speech (level rides down 6–12 dB under lines) — automated
  or manual, but deliberate.
- Narration sits **above** music bed and below dialogue intelligibility priority;
  never let BGM lyric/hook compete with spoken words.
- Silence is a cue: before punchlines, after shocks, under held reactions.
  Write `silence` explicitly in the cue list so nobody "fixes" it.

## Foley, ambience & loudness

- **Foley** (footsteps, cloth, props): record/choose per surface+action;
  mismatched footstep material (grass steps sounding like office floor) is a QC fail.
- **Ambience beds**: room tone / park birds / rain — continuous beds per location,
  ducked under dialogue like music; a suddenly silent world means a missing bed, not drama.
- **Loudness delivery**: normalize to the platform's current target with a
  true-peak ceiling; verify with a meter on the final file (post-production probe),
  don't trust render settings. Dialogue intelligibility outranks loudness cosmetics.

## Deliverables

Cue list per shot (name/offset/intent/status: temp/library/original/commissioned),
mood map per sequence, mix notes (ducking, loudness target per platform spec —
verify current platform specs at delivery time in post-production).
