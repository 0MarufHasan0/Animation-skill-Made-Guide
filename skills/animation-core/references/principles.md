# Animation Principles — Production Reference

## Timing & spacing quick tables

| Beat | Typical frames (@24fps) | Notes |
|---|---|---|
| Blink | 3–4 frames total | Down-up; double-blink = punctuation |
| Head turn (90°) | 8–16 | Fast = snap/read, slow = heavy |
| Walk cycle (2D) | 12–24 per cycle | Contact–passing–contact spacing sells weight |
| Anticipation crouch | 4–8 | Longer anticipation = bigger action reads |
| Impact squash | 2–4 in, 4–8 recover | Follow-through overshoot after |
| Hold before punchline | 12–20 (0.5–0.8s) | Comedy lives here; don't rush it |

Spacing = distance between successive drawings. Ease-in/out concentrates
spacing at extremes' endpoints; constant spacing reads mechanical.

## Squash & stretch budgets by style

- **Cartoon/comedy**: ±30–50% volume-preserving deformation on impacts, landings,
  facial takes. Silhouette must stay readable — squash along the action axis.
- **Anime-inspired**: deformation mostly facial/hair/cloth; body mechanics stay dynamic.
- **Cinematic/realistic**: ±5–15%, used for weight (landing compression, muscle anticipation).
- **Explainer/motion graphics**: stretch on entrances/exits of shapes; squash on settle.

## Weight & balance checks

- Centre of gravity over the support polygon in held poses; pass-over poses
  must read as *unbalanced on purpose* (walk/run/fall), never accidental.
- Feet plant before weight transfers; sliding feet = instant amateur signal.
- Heavy objects: anticipation deeper, recovery slower, dust/secondary delayed.

## Follow-through inventory (apply per character design)

Hair tips · clothing hems/sleeves · tails/ears · handheld props · jewellery ·
held containers (liquid lag) · coat tails in wind. Each lags 2–6 frames behind
its anchor with diminishing oscillation. Freeze only for intentional freeze-frame jokes.

## Arcs

Arms, legs, head turns, prop trajectories: favour arcs. Straight-line interpolation
between keys is the #1 cause of "robotic" feel in generated/keyframed motion —
add an arc control point even in simple tools.

## Style exaggeration dial

State it in the project docs: `exaggeration: low|medium|high` per channel profile.
Cinematic 3D defaults low, 2D cartoon defaults high, explainer medium.
Every specialist inherits this dial; a shot that breaks it needs a logged reason.
