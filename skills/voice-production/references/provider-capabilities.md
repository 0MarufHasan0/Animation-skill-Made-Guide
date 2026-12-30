# Provider Capabilities (verified behaviour, not marketing)

| Capability | openai-class | elevenlabs-class | piper (local) | mock |
|---|---|---|---|---|
| Languages | en, bn (model-dependent quality) | voices vary | only installed voice languages | en/bn tones (not speech) |
| Emotion styles | approximate via instructions (supported models) | approximate via style/stability | none native | pitch contour only |
| Speed | 0.25–4× | ≈0.7–1.2× clamp | length-scale ≈0.5–2× effective | any (synthetic) |
| Word timings | not supplied | not supplied | not supplied | not supplied (duration measured from generated WAV) |
| Duration metadata | unknown (null) | unknown (null) | measured from WAV | measured from generated WAV |
| Voice IDs | built-in voice names | per-account voice IDs required | local .onnx per language | n/a |

## Reporting template per generation
`provider · model · profile · emotionSupport(native|approximate|unsupported) · speedApplied · duration(sec, source) · warnings`
If any field is unknown, write `unknown` — blank fields become fabricated facts downstream.
