# Timing Honesty — ladder & guard

## Rungs (declare yours)
1. **Provider phonemes** — acoustic phoneme spans from the aligner/TTS.
2. **Provider words** — acoustic word spans; phonemes estimated within words.
3. **Text estimation** — grapheme phonemes × proportional allocation over
   measured duration, respecting measured silence. Label `estimated` everywhere.
4. **Unavailable** — no mouth timing claims; manual keys or phoneme-free animation.

## Anti-hallucination guard
Provider word timings must substantially match the expected transcript
(≥50% of provider words found in expected text). Small ASR models garble
Bengali badly (observed with ggml-base: reality checks fail, guard discards).
Failed guard → fall to rung 3 (labelled) or refuse (accurate_only). Never
average a hallucination into the track.

## Language notes
- English whisper-class ASR: word timing reliable at base model size.
- Bangla: base Whisper garbles text even when audio is clear Bengali —
  accurate BN timing needs a larger Whisper (large-v3, heavy) or BN ASR.
  Until then BN lip-sync is rung 2-at-best (if guard passes) or rung 3.

## Silence
Measured WAV silence (RMS frames < threshold, ≥120 ms) is real evidence and
may shape estimated placement. MP3 silence without decoding = unknown; don't guess.
