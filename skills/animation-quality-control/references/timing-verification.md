# Timing Verification

## Numeric invariants
1. Σ shot durations == target runtime (tolerance ≤0.01 s rounding).
2. Dialogue spans: `0 ≤ start < end ≤ shot duration`.
3. Subtitle spans likewise; subtitle text timing tracks its spoken line.
4. Speaking-rate sanity: words ÷ span ≈ 2–3.5 words/sec (cartoon pace);
   slower for kids' content, faster only for deliberate rapid-fire comedy.
5. Reading-speed sanity: subtitle characters ÷ span ≲ 20 chars/sec
   (shorter lines for children/violin-paced gags — break lines instead).

## Lip-sync honesty ladder (state which rung you are on)
1. **Provider phoneme timings** — strongest; still spot-check bilabial closures.
2. **Provider word timings** — phonemes inside words estimated; mouth events
   anchored at word starts. Label exactly that.
3. **Text-estimated timings** — proportional allocation; preview-grade only.
   Must be labelled `estimated` in every doc/UI/export note.
4. **Unavailable** — no timing claims at all; mouth animation is manual or absent.
   Report missing timing as a missing asset; never fabricate precision.

## Verification procedure
1. Extract shot durations and dialogue/subtitle spans from the shot list (not memory).
2. Check invariants 1–3 mechanically (script or spreadsheet — don't eyeball sums).
3. Listen/watch at 1× with subtitles on: mark late/early lines by timecode.
4. For rung-2/3 timing, verify at least: first word, a bilabial word (m/b/p),
   and the last word against the audio waveform/onsets.
5. Record results per `checklists.md` format; failures route to lip-sync-planning
   or subtitle-production with timecodes attached.
