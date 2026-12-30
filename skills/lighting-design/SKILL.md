---
name: lighting-design
description: Lighting design for animation — key/fill/rim logic adapted to flat and 3D styles, colour temperature, practical light sources, time-of-day lighting states, shadow shapes, and readability under lighting. Use when establishing a production's lighting states, fixing flat/washed-out or murky frames, or lighting a scene/shot. Depends on art-direction; pairs with background-illustration and camera-direction.
---

# Lighting Design

Lighting is **story information**: time of day, mood, focus, and readability
are all communicated by where light appears to come from and what it touches.

## The three-point logic (adapted, not copied from live action)

- **Key light** — the dominant source; defines shadow direction for the whole shot.
  In flat cartoon it is usually *implied* (consistent highlight/shadow shapes),
  in 3D it is a real rig. Either way: one key only.
- **Fill** — softens shadows; in cel styles this is the shadow *value choice*
  (never pure black unless the state declares it).
- **Rim/back light** — separates subject from background by value/color edge,
  especially silhouettes against busy environments.

## Colour temperature as storytelling

Warm (3200K-ish feel) = intimacy, safety, morning nostalgia.
Cool/daylight = clarity, neutrality. Mixed warm-interior vs cool-window is
the classic "cozy inside, world outside" contrast. Declare temperature per
lighting state in the style bible; shots inherit, never improvise.

## Practical sources

Windows, lamps, screens, fire — visible sources *justify* the light.
No visible source + strong directional light = does the style allow it?
(Magic light is a declared style choice, not an accident.)

## Animation-specific rules

- **Shadow shapes are drawn shapes**: in 2D, shadows are locked-value shapes
  parented to the light state, not per-frame guesses. Consistency across cuts matters more than realism.
- **Character readability first**: faces keep a readable value step after lighting;
  a beautiful background state that eats the hero is a failed state.
- **State transitions**: dawn→day or interior→night changes are *events* —
  animate the change (time-lapse) or cut on it; never morph silently mid-dialogue.
- **3D budgets**: shadow-casting lights, volumetrics and high sample counts are
  render-time decisions (see rendering-pipeline); declare the budget in the state.

## Lighting states (deliverable)

Named states per production (e.g. `daylight`, `warm_interior`, `sunset`, `night`,
`dramatic`) each with: key direction, temperature, shadow floor value,
practical sources, accent survival rules. Scenes pick a state; consistency
review (environment-consistency) checks adherence.

## References
- `references/lighting-states.md` — state recipes by time/mood
