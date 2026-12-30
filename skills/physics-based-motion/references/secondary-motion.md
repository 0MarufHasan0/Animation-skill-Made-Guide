# Secondary Motion Recipes

| Element | Lag | Oscillation | Settle |
|---|---|---|---|
| Hair tips / ponytail | 3–6 frames behind head | 2–3 decaying swings | longer for heavy/long hair |
| Coat tails / skirt hem | follows hip velocity | swing opposite travel | flutter on stops |
| Held prop (in hand) | 1–3 frames tilt lag | small pendulum | plant firmly on grip changes |
| Loose prop (ball, tool) | follows throw arc physics | bounce squash per impact | roll/friction decel |
| Ears/tail (animal chars) | 2–5 frames | wag ∝ excitement | droop when tired/sad |
| Jewellery/charms | high-frequency small lag | sparkle-swing on accents | — |

## Damping cheats
- Multiply overshoot amplitude ×0.6 each cycle; stop when movement <1px/frame.
- Stagger by mass: heavier parts lag more and oscillate slower.
- Freeze secondary *only* for declared freeze-frames; otherwise alive = believable.
