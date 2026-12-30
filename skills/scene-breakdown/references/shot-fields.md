# Canonical Shot Fields (breakdown form)

| Field | Rule |
|---|---|
| Shot ID | Stable unique slug (scNN_shNNN) |
| Beat | Exactly one per shot |
| Duration_sec | >0; Σ over film == target runtime exactly |
| Location | background_id (registered) or bg_description + missing entry |
| Cast | character_id + frame position (left/centre/right/foreground/background) |
| Action / emotion | Concrete verbs + expression per character |
| Camera | shot scale + movement + intensity 0–1 + motivation note |
| Dialogue | speaker_id, exact text, language, emotion, voice profile id (or null + missing note), start/end offsets *inside* shot |
| Narration | single string (may be empty) |
| SFX | cue + offset in shot |
| BGM mood | from the mood enum (happy/sad/tense/calm/adventurous/funny/emotional/energetic/mysterious/none) |
| Subtitles | text + offsets mirroring speech + highlight words |
| Method input | A/B/hybrid recommendation + required assets (final decision: production-workflow) |
| Continuity | axis/eyeline/costume/prop in-out state; declared breaks |

## Invariants (validate before boards)
1. Σ durations == target (±0.01 rounding).
2. Every dialogue/subtitle span inside its shot, start < end.
3. Every speaker/cast id exists in the character list.
4. One speaker at a time (overlaps logged as deliberate).
5. No invented registered ids anywhere.
