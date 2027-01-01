# shots.json schema (renderer input) — types, defaults, examples, errors

Matches `bangla-cartoon-short` format. The produced skill's
`references/example.json` is a worked, original example in this schema.

## Top level

| Field | Type | Required | Default | Example |
|---|---|---|---|---|
| `title` | string | no | — (no title drawn) | `"মাছ ধরার ওস্তাদ"` |
| `audio` | string (path) | no | — (silent) | `"voice.mp3"` |
| `style` | object | no | built-in template constants | see below |
| `shots` | array | **yes** | — | at least 1 shot |

`style` keys (all optional hex strings): `sky`, `cloud`, `hill_far`,
`hill_near`, `water`, `ground`, `path`.

Unknown top-level fields are an **error**: the renderer lists allowed
fields and suggests the closest match (e.g. `"titel"` → did you mean `title`?).

## Per shot

| Field | Type | Required | Default | Example |
|---|---|---|---|---|
| `duration` | number > 0 (seconds) | **yes** | — (error if missing) | `3.5` |
| `characters` | array | no | `[]` (empty stage) | see below |
| `water` | boolean | no | `false` (land ground) | `true` |
| `zoom` | number ≥ 1 | no | `1.0` (no zoom) | `1.15` |
| `focus` | [number, number] px | no | frame centre `[360, 640]` (auto-adjusted to keep heads/feet in crop) | `[360, 700]` |

Unknown shot fields are an **error** with a did-you-mean suggestion.

## Per character

| Field | Type | Required | Default | Example |
|---|---|---|---|---|
| `x` | number (px) | no | `360` | `200` |
| `y` | number (px, ground baseline) | no | `900` | `900` |
| `color` | string `#RRGGBB` | no | style garment colour | `"#d9924b"` |
| `scale` | number > 0 | no | `1.0` | `1.6` (close-up) |
| `mood` | enum | no | `"calm"` | `smug` · `angry` · `shock` · `panic` |
| `talk` | boolean | no | `false` | `true` (mouth flaps) |
| `walk` | boolean | no | `false` (legs/arms swing) | `true` |
| `skin` | string `#RRGGBB` | no | template skin | `"#f1c7a0"` |
| `hair` | string `#RRGGBB` | no | template hair | `"#2b211c"` |
| `hair_style` | enum | no | `"short"` | `cap` · `long` · `bun` |
| `clothes2` | string `#RRGGBB` | no | = `color` darkened band | `"#8a5a2b"` |

Unknown character fields are an **error**; bad hex colour, bad mood, or a
non-numeric `duration`/`scale` stops the render with a plain-language
message naming the shot/character index and the fix.

## Example (complete)

```json
{
  "title": "মাছ ধরার ওস্তাদ",
  "style": { "sky": "#aac7fa", "water": "#6caae6", "ground": "#8bc36a" },
  "shots": [
    {
      "duration": 4,
      "characters": [
        { "x": 200, "color": "#d9924b", "scale": 0.9 },
        { "x": 520, "color": "#5786ae", "scale": 0.9, "walk": true }
      ],
      "zoom": 1.07
    },
    {
      "duration": 3.5,
      "characters": [
        { "x": 200, "color": "#d9924b", "talk": true, "mood": "smug" }
      ],
      "water": true
    }
  ]
}
```

## Renderer auto-checks (warnings printed after render)

- Title wider than frame after shrink → warning (shorten the title).
- Character head entering the title band → warning (move character down
  or lower the title).
- Pillow without libraqm → warning: Bangla shaping may break; install
  `Pillow[raqm]` or expect joined-letter fallback.
- ffprobe duration differs from shots total by >1 s → warning.
- Character `x`/`y` outside the canvas → warning with shot index.

Renderer constants (canvas W×H, FPS, ink, colours, skin/hair defaults)
live at the top of `scripts/render.py` — set them from STYLE.md, once,
per produced skill. Keep one constant per character in the shot file so
the design never changes between shots.
