---
name: ai-image-prompting
description: Structured AI image prompt engineering for animation assets — building prompts from shot/environment specs (category, art style, palette, lighting, time, weather, camera, aspect, detail), negative prompts, iteration and drift QC. Use when generating background plates, props, or concept images inside an AI-assisted/hybrid shot. Depends on art-direction and environment-design.
---

# AI Image Prompting

A prompt is a **shot specification**, not a wish. Generated images enter
production through the same QC gates as drawn plates (`animation-quality-control`),
and most fail drift review on first generation — budget iterations.

## Prompt formula (structured fields, always complete)

```
<subject/place description — concrete nouns, no camera words yet>,
<category grammar: bedroom/village/city/...>,
art style: <flat cartoon|thick outline|soft pastel|...>, outline: <...>,
palette: primary <hex> secondary <hex> accent <hex> sky <hex> ground <hex>,
time: <morning|day|afternoon|sunset|night>, weather: <...>, lighting: <...>,
mood: <...>, camera: <wide|medium|close-up|aerial|low angle> shot, <aspect> composition,
detail level: <low|medium|high>,
flat 2D cartoon background plate for animation, no characters, no text, no watermark,
clean layered scenery suitable for parallax
```

Negative prompt (default): `blurry, low quality, deformed, watermark, text,
letters, logo, characters, people, photorealistic` — adapt per style bible.

Full field rationale: `references/prompt-formula.md`.

## Iteration protocol

1. Generate at the **target aspect** (composition changes with crop; never stretch).
2. **Drift-check** against the environment/character consistency profile:
   palette sampling, outline weight, perspective system, layer separation.
   Fail → adjust the *named field* (e.g. "lighting: warm" not "prettier"), regenerate.
3. **Plate-check**: edges extendable for parallax? Actor zones calm? Any text-like
   artefacts (regenerate — never paint over text artefacts into a plate).
4. Log provider, model, prompt, seed where available, and accepted file id.
   Unregistered generations are drafts, not assets.

## Honesty rules

- Provider/model claims only from actual runs (mock procedural ≠ AI-generated;
  label mock output as mock in every doc and UI).
- No identity-critical artwork (hero faces) from generation without drift review
  and a registered approved version.
- Aspect/detail settings are production commitments (render time/VRAM in local
  ComfyUI-class setups) — check `adapters/` for machine constraints.

## References
- `references/prompt-formula.md` — field-by-field construction + failure fixes
