# Formats & Timing Reference

## SRT skeleton
```
1
00:00:01,000 --> 00:00:03,500
SPEAKER: Hello there, this is a subtitle line
that breaks balanced across two lines.
```

## VTT skeleton
```
WEBVTT

00:01.000 --> 00:03.500
<v Speaker>Hello there, this is a subtitle line</v>
```

## Budgets
| Audience | Max chars/sec | Max chars/line | Max lines |
|---|---|---|---|
| Children | ~12–15 | ~32 (EN) / shorter BN phrases | 2 |
| General | ~20 | ~42 (EN) | 2 |

## Timing rules
- Snap cue in/out to speech onsets/offsets (±100 ms).
- Minimum cue duration ~0.8 s (below that, merge or split differently).
- Gap between cues ≥80 ms unless same-speaker continuation.
- Sentence-final punctuation lands with the voice, not after it.
