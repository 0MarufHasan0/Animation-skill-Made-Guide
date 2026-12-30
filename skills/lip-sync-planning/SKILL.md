---
name: lip-sync-planning
description: Lip-sync planning — phoneme-to-viseme mapping for English and Bangla, the timing-honesty ladder (provider phonemes, provider words, text estimation, unavailable), mouth-asset coverage, co-articulation smoothing, and manual correction workflow. Use when planning mouth animation for dialogue, generating/reviewing a lip-sync track, or deciding if timing evidence is strong enough. Depends on facial-expression-design and voice-production.
---

# Lip-Sync Planning

Lip-sync quality is bounded by **timing evidence**. This skill plans mouth
animation at exactly the honesty level the evidence supports — and no higher.

## The honesty ladder (state your rung in every doc/UI)

1. **Provider phoneme timings** — strongest. Still spot-check bilabial closures.
2. **Provider word timings** — acoustic word spans; phonemes estimated *inside*
   words. Label both parts precisely.
3. **Text-estimated timings** — grapheme phonemes distributed proportionally
   across measured duration (+ measured silence spans when available).
   Preview-grade only; always labelled `estimated`.
4. **Unavailable** — no timing claims. Mouth animation is manual or absent.

Rule: `accurate_only` productions must refuse rungs 3–4 rather than silently
downgrading. Every generated track records its rung, method, and estimator.

## Phoneme → viseme mapping (language-specific!)

Use the language's own profile — English and Bangla pronunciation differ
(Bangla inherent vowel, retroflex/aspirate series, vowel inventory):
- **Viseme set**: rest · a_i (open vowels) · e (spread) · o (rounded) · u (pursed) ·
  closed · fv (teeth-on-lip) · l (tongue-tip) · mbp (bilabial) · wq (rounded release) ·
  teeth · open.
- Profiles are configurable tables (phoneme → viseme), per language, user-extensible.
- Unknown phonemes fall back to rest **and are reported** (warning list), never silently mapped.

## Mouth-asset coverage

Per character, record which visemes have registered mouth assets vs procedural
fallback. Partial coverage is normal: report `missingVisemeIds` in the track
warnings and preview those visemes procedurally until assets are registered.
Mouth assets never alter the locked face design (identity gate still applies).

## Smoothing (avoid robotic mouths)

- Merge sub-minimum viseme segments (<60 ms default) into neighbours.
- Jaw/lip interpolate across a transition window ending at each boundary
  (co-articulation anticipation), not step jumps — except deliberate snap takes.
- Rest/closed during measured silence ≥120 ms so mouths close naturally in pauses.

## Manual correction workflow

Generated tracks are editable: change viseme, retime, delete wrong keys,
add expression/eye keys — edits persist with `source: manual` and preview
immediately. Regeneration replaces a track wholesale (new id); corrections
live on the current track. Keep both: regenerate for a fresh pass, correct
for targeted fixes.

## Execution (mouth keyframes in the timeline)

- Generate keys from the phoneme sequence, then **review at 1× with audio**
  before correcting: closures on bilabials (m/b/p) are pass/fail checkpoints.
- Jaw anticipation: open *into* vowels from the preceding consonant; don't
  treat visemes as isolated stamps. Minimum-duration merging prevents flutter.
- Manual fixes (change viseme, retime in 10 ms steps, delete segment) persist
  with `source: manual` and preview through the shared audio clock — never
  export a track whose preview you haven't watched at production speed.

## References
- `references/timing-honesty.md` — ladder details + BN ASR caveat + guard rule
