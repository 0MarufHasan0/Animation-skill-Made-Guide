---
name: physics-based-motion
description: Physics-informed motion for animation — weight, secondary motion, cloth/hair/prop dynamics thinking, simulation-vs-faked decisions, and believable constraints for falls, collisions and environments. Use when motion feels floaty/wrong, when secondary action needs systematizing, or when choosing simulation vs hand-authored keys. Depends on animation-core and character-acting.
---

# Physics-Based Motion

Physics in animation is **believability engineering**: the audience feels
gravity, mass and resistance even in impossible worlds. Simulate where it
pays; fake it where hand-authored keys read better.

## Principles in production form

- **Mass edits timing**: heavy = slower anticipation, deeper squash, longer
  recover, secondary parts lag more. Light = quick, bouncy, settles fast.
- **Gravity is a constant of the world**: falls accelerate; hangs stretch;
  throws arc. A world that changes gravity per shot feels broken.
- **Secondary motion**: hair, cloth, tails, props-in-hand lag the primary
  action with damped oscillation (few cycles, decaying amplitude).
- **Contacts are events**: landing compression, dust/shape response, sound
  cue — all within 1–3 frames of contact, or the eye rejects it.
- **Rotation has inertia**: spinning things wind up/down; limbs overshoot
  and settle (follow-through) instead of stopping dead.

## Simulate vs fake — decide per element

| Choose simulation when | Fake by hand when |
|---|---|
| Many interacting parts (crowd cloth, chains, debris) | Hero acting beats (timing is the performance) |
| Need variety/reuse across shots | Style is graphic/flat (sim breaks style) |
| Motion is background texture | A gag depends on exact frame timing |

**Simulation output still gets animated**: fix intersections, add anticipation,
and grade timings by hand. Raw sim is a draft, never a shot.

## Common fixes

- Floaty jumps → deepen crouch, add squash on land, delay secondary parts.
- Weightless falls → accelerate spacing (ease-in), add stretch, dust on contact.
- Cloth/cardboard limbs → add lag + overshoot keys on hems/sleeves.
- Prop sliding in hand → parent/contact fix: prop follows hand with lag, never glued rigidly to world.

## Honesty rule
Name the method in the shot log (simulated/faked/hybrid per element).
"Physically based" in a doc means the *thinking* was applied; don't claim
a simulation ran if keys were hand-authored.

## References
- `references/secondary-motion.md` — lag/oscillation recipes per element type
