---
name: motion-graphics
description: Motion graphics design — kinetic typography, shape/element animation, transitions, lower-thirds and explainer visuals, rhythm and easing grammar for non-character animation. Use for titles, explainers, social edits, infographics in motion, and channel stings. Depends on animation-core and art-direction.
---

# Motion Graphics

Motion graphics is animation where **design elements are the cast**:
type, shapes, charts and logos perform the beats characters would.

## Core grammar

- **Entrance/exit logic**: elements arrive with anticipation (overshoot tiny),
  hold readable, exit with intent (direction carries meaning: out-right = onward).
- **Hierarchy in motion**: the most important element moves first/biggest;
  supporting elements cascade at 60–120 ms staggers.
- **Type as actor**: kinetic type lands word-by-word on the voice rhythm;
  emphasis (scale/colour) only on the message word; never animate what
  the viewer must read and watch simultaneously at full speed.
- **Transitions mean things**: cuts = new idea; slides = continuation;
  morphs = transformation; wipes only with style-bible permission.

## Timing & easing

- UI-style entrances: 200–400 ms with ease-out + slight overshoot (spring feel).
- Holds: let text be read (≥1.2 s for a line; scale by word count).
- Loops (loading/idle motion): seamless or deliberately held — visible pops are defects.

## Explainer specifics

- One diagram idea per beat; build charts piece-by-piece synced to narration.
- Icons/shapes share the production outline+palette system (art-direction).
- Data honesty: animated counters/bars must land on true values and hold them.

## Workflow

1. **Element inventory** — list every graphic element with its message job
   (title, label, data build, transition, sting). Elements without a job get cut.
2. **Timing map** — lock in/out times against the voice/music track first;
   motion is fitted to sound, never the reverse.
3. **Style pass** — typeface, palette and outline from the style bible;
   easing curves from `references/kinetic-type-and-easing.md`.
4. **Build & review at 1×** — reading holds, cascade order, and exit logic
   checked at playback speed; then frame-step the entrances for overshoot control.
5. **Handoff** — element list with timings + transition map to post-production.

## Deliverables & handoff

Element list (id, role, in/out timing), transition map, text-safe margins,
export specs (see post-production). Character-driven pieces belong to
character-acting/2d skills, not here.

## Motion design system (brand-level consistency)

Define motion tokens once per channel/project and reuse everywhere:
entrance duration/easing, stagger step (60–120 ms), overshoot amount,
exit direction rules, loop behaviour. New elements use the tokens;
one-off custom curves need a style-bible waiver note. This is what makes
separate titles/stings/lower-thirds feel like one channel.

## References
- `references/kinetic-type-and-easing.md` — type recipes, easing table, safe areas
