---
name: character-acting
description: Character acting and motion design — pose language, gesture readability, body mechanics in performance, walk/run/sit/think/sleep pose vocabulary, and translating emotion into whole-body action. Use when blocking scenes, designing poses for a character, reviewing whether acting reads, or choosing action/animation presets per shot. Depends on animation-core and character-design.
---

# Character Acting

Acting is **intent made visible through the body**. A pose that doesn't state
what the character wants *right now* is decoration.

## The acting sentence (write it per shot, before posing)

`<character> wants <goal>, so they <action>, feeling <emotion>.`

If the pose can't be described by that sentence, re-block it. Every shot's
action/expression fields in the shot list should be traceable to this sentence.

## Pose vocabulary (canonical 10 — design each character's version)

Standing · Sitting · Walking · Running · Jumping · Pointing · Waving ·
Shrugging · Thinking · Sleeping.
Each pose is a *contract*: weight distribution, limb angles, head/eye target,
and root height relative to standing. Per-character variants (lazy slump vs
energetic bounce) belong in the model sheet. Full semantics:
`references/pose-language.md`.

## Blocking rules

- **Weight first**: feet planted before gestures; hips lead turns; head follows
  with a 2–4 frame lag (follow-through), eyes arrive first (anticipation).
- **Gesture size by shot scale**: close-ups read in brows/gaze/head tilt;
  wides need silhouette gestures (whole arm, lean, travel). Never spend a
  close-up gesture budget in a wide shot.
- **One clear action + one secondary**: primary action states intent;
  secondary (fidget, prop handling, breathing) adds life. Two primaries = confusion.
- **Contact integrity**: hands meet props/faces/other characters without
  interpenetration or floating; check every contact frame, not just keys.
- **Loop honesty**: walk/run cycles must loop on contacts, not on arbitrary
  frames; a popping cycle breaks every scene it touches.

## Emotion into body (quick map)

| Emotion | Body tells |
|---|---|
| Joy | chest open, bounce, arms up/out, head back |
| Sadness | collapsed centre, head down, small/self-hugging gestures |
| Anger | forward lean, clenched hands, sharp staccato moves |
| Fear | shrink, retreat steps, hands protective, gaze darting |
| Surprise | freeze → recoil → lean-in sequence (the take) |
| Thought | still body, head tilt, gaze up/away, hand to chin/cheek |
| Smug | weight on one hip, chin up, slow minimal gestures |

## Review

Thumbnail test per shot (silhouette + expression) → contact test (hands/props)
→ loop test (cycles) → range test (within character amplitude from
character-design). Failures route back with timecodes.

## References
- `references/pose-language.md` — the 10 canonical poses, semantics and variants
