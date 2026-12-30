# AUDIO.md template — script, voices, SFX, caption timing

Honesty rule: only claim what was actually heard/accessible. If you cannot
listen (chat-only frames, silent decode), write UNKNOWN for heard content —
never invent dialogue/music descriptions.

## Script table

| Time | Speaker (character id) | Line (Bangla, original) | Emotion / speed | Caption timing source |
|---|---|---|---|---|
| 00:00–00:03 | <style-id>-<slug> | <line> | smug, fast | measured word-times / estimated |

- Speech rate: ~<n> words/sec (from STYLE.md; keep lines short).
- Bilabial check: lines with b/m/p words need visible lip closure on
  those words — flag the frame times here.

## Voices

| Character | Voice intent (pitch/age/energy) | Engine/profile | Notes |
|---|---|---|---|
| <style-id>-<slug> | <intent> | <own recording / Piper BN / TTS name> | |

- User's own recording where possible (best); TTS is narration-clean, not
  theatrical — say so in Limits if used.
- Bangla lines: natural spoken Bangla, never translation-robotic.

## Sound effects & music

| Time offset | Cue | Type (own/royalty-free) | Level note |
|---|---|---|---|
| 0.4 s | soft boing | royalty-free | duck under dialogue |

- BGM: <mood/instruments>; duck −6 to −12 dB under dialogue.
- Deliberate silence beats (0.3–0.6 s) before punchlines where the style uses them.
- Never copy reference music, laugh tracks or voice recordings.

## Caption timing

- Source: word-times from transcription (measured) or shot-level estimate
  (labelled estimated) — state which, per line.
- No running subtitles unless STYLE.md says the reference has them; title
  card text only where specified. Reading-speed budget for Bangla lines.

## Access honesty

- Heard: <what was actually listened to, timestamps>
- UNKNOWN: <everything not accessible — exact tracks, word timestamps,
  mix levels> — downstream skills must not treat these as known.
