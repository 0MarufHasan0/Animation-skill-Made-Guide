---
name: animation-core
description: Universal foundation for all animation work in this ecosystem — the 12 principles, timing and spacing, anticipation, follow-through, squash and stretch, weight and balance, acting readability, camera language, composition, lighting/color basics, editing rhythm, and continuity. Use FIRST for any animation task (2D, 3D, vector, motion graphics, AI-assisted) to ground decisions before loading specialist skills. Not a substitute for specialist workflows.
---

# Animation Core

The shared grammar every other skill in this ecosystem speaks. Load this skill
before specialist skills; specialists assume its vocabulary and quality bars.

## When to load

- Any animation, storyboard, animatic, or shot-planning task.
- When a brief mentions a style (cartoon, anime, explainer, cinematic) — core
  principles apply in all of them; style changes *how* they are exaggerated,
  not *whether* they apply.

## The 12 principles (production form)

1. **Squash & stretch** — volume is preserved; deformation sells weight and life.
   Apply to bodies, props landing, impacts. Exaggeration budget by style:
   cartoon high, cinematic low (but never zero).
2. **Anticipation** — prepare every major action (crouch before jump, inhale
   before a shout, glance before a turn). Missing anticipation reads as a jump cut.
3. **Staging** — one clear idea per frame/shot; silhouette readable at thumbnail size.
4. **Straight-ahead & pose-to-pose** — choose deliberately: pose-to-pose for acted
   dialogue/comedy beats, straight-ahead energy for chaotic motion. Hybrid is normal.
5. **Follow-through & overlapping action** — secondary parts lag primary action
   (hair, clothing, tails, props). Nothing stops dead except intentional freezes.
6. **Slow in & slow out** — ease key poses; hold the extremes. Constant velocity
   reads robotic in characters (acceptable for machines/camera trucks).
7. **Arc** — limbs and bodies travel on arcs, not straight lines between keys.
8. **Secondary action** — supporting motion that reinforces the primary action
   (breathing, blinking, object handling) without stealing focus.
9. **Timing** — more frames on holds and important poses; rhythm is comedy and
   emotion. Dialogue timing is measured in words-per-second, not vibes
   (~2.5–3 words/sec English; Bengali similar pace, short lines win).
10. **Exaggeration** — push the readable trait further than life; keep appealing.
11. **Solid drawing / solid three-degrees** — believable volume and weight in
    every pose, including ones the audience sees for 4 frames.
12. **Appeal** — likable, readable design beats accurate anatomy for stylized work.

Details, numeric ranges, and per-style budgets: `references/principles.md`.

## Acting readability (the core contract)

- **One readable emotion per beat.** If the face, body and action disagree,
  the audience believes the body. Align all three or justify the mismatch (comedy).
- Face first at thumbnail size: brows (upper-surface emotion), eyelid openness,
  mouth *shape* (not teeth detail) carry the read. Body second: weight shift,
  lean direction, gesture size. Props last.
- Eye behaviour is acting: gaze target states the intention; blinks punctuate
  thought; a held stare after a line lands a joke better than another gesture.
- See `references/acting-and-expressions.md` for expression construction.

## Camera language (minimum grammar)

Shot scale (wide → close-up) states information budget; movement states intent:

- **Static** for dialogue two-shots and comedy timing (holds let acting land).
- **Slow push-in** for realization/reveal; **pull-out** for context or loneliness.
- **Pan/tilt** to follow travel or reveal space; **tracking** only when a
  character actually travels. Intensity: reserve high values for climaxes.
- Every camera move needs a *reason* written in the shot notes
  ("push-in as he realizes the trick"). Unmotivated movement is a QC reject.

Full taxonomy + intensity scale: `references/camera-language.md`.

## Time is a budget

- Durations are arithmetic, not feelings: shot durations must sum **exactly**
  to the target runtime; dialogue/subtitle timings must live inside their shot.
- Rule of thumb: a line needs ~0.35–0.45 s per English word at cartoon pace;
  never schedule 10 s of speech into 2 s of shot.
- Holds are content: a 0.5 s beat before a punchline is animation, not dead air.

## Continuity (the invisible craft)

- Screen direction, eyelines, 180° axis, prop/hand consistency, lighting
  direction, and costume/hair state persist *within* a sequence unless a cut
  or time-skip is declared. Log every deliberate break in the shot list.
- A character's design (face, hair, outfit, palette) is an identity contract:
  it changes only via the character-consistency confirmation pattern
  (see `character-consistency` skill), never mid-shot.

## What this skill is not

- Not a tool tutorial — software specifics live in `adapters/`.
- Not a style guide — channel visual identity comes from the selected
  channel profile (personal layer), loaded by `production-workflow`.
- Not a prompt generator — AI-video prompts are one optional execution
  method (see `hybrid-production`), never the default.

## References to load on demand

- `references/principles.md` — principle-by-principle production guidance
- `references/camera-language.md` — shot scales, movements, intensity scale
- `references/acting-and-expressions.md` — readable faces, gaze, blinks

## Exit criteria

Before handing off to a specialist: the task's style budget, timing budget,
and camera intent are stated in one or two sentences each, and the shot's
single readable idea is nameable. If you cannot name the idea, you are not
ready to animate — storyboard first (`scene-breakdown`).
