# shots.json schema (renderer input)

Matches `bangla-cartoon-short` format. The produced skill's
`references/example.json` is a worked, original example in this schema.

```json
{
  "title": "<short Bangla title, optional>",
  "audio": "<optional path to voice/SFX mix, relative>",
  "shots": [
    {
      "duration": 3.5,
      "characters": [
        { "x": 200, "y": 900, "color": "#d9924b", "scale": 0.9, "mood": "smug", "talk": true }
      ],
      "water": true,
      "zoom": 1.07,
      "focus": [360, 700]
    }
  ]
}
```

## Fields

Top level:
- `title` (string, optional) — drawn near the top on shot 1 only.
- `audio` (string, optional) — if present, muxed with `apad`/`-shortest`.
- `shots` (array, required) — 6–7 shots typical; total ≈ measured runtime.

Per shot:
- `duration` (seconds, required) — shot lengths from STYLE.md pacing.
- `characters` (array) — drawn left-to-right order as listed:
  - `x` stage position px (default 360 = centre; canvas 720 wide)
  - `y` ground baseline px (default 900; canvas 1280 tall)
  - `color` body fill hex (default style garment colour)
  - `scale` overall size multiplier (default 1.0; close-ups 1.3–1.7)
  - `mood`: calm (default) | smug | angry | shock | panic
  - `talk`: true → mouth flaps while the line is spoken
- `water` (bool) — water foreground instead of land ground.
- `zoom` (float ≥1, optional) — crop-zoom around `focus`.
- `focus` ([x, y] px, optional) — zoom centre; defaults to frame centre.

Renderer constants (in `scripts/render.py`, set from STYLE.md):
canvas W×H, FPS, ink colour/width scale, sky/cloud/hill/ground/water
colours, skin and hair colours. Keep one constant per character in the
shot file so the design never changes between shots.
