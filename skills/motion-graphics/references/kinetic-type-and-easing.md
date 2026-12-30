# Kinetic Type & Easing Reference

## Kinetic type recipes
- **Word-pop (voice-synced)**: words land on spoken beats, 80–140 ms apart,
  key word scales 1.0→1.15 with ease-out; hold ≥1.2 s total for reading.
- **Lower-third**: name/title slides from character side, settles by 300 ms,
  exits toward the side it entered (continuity) or fades on next cut.
- **Countdown/list builds**: items cascade 90–150 ms apart; chart values
  tween to *true* numbers and hold — animated counters must land exactly.

## Easing grammar (24/30fps)
| Move | Duration | Curve |
|---|---|---|
| Element entrance | 200–400 ms | ease-out cubic + 3–6% overshoot settle |
| Exit | 180–300 ms | ease-in (accelerates away) |
| Emphasis pulse | 200 ms | scale 1→1.12→1.0, never looped >2× without intent |
| Camera-style drift on graphics | continuous | linear (drift is texture, not an event) |

## Transitions (meaning-bearing)
Cut=new idea · morph=transformation · slide=continuation · wipe only if style bible allows.
Match transition direction to reading direction (LTR→rightward progress flows right).

## Safe areas
Keep essential text inside title-safe margins; lower-third zone clear of
platform UI (progress bars/captions) on vertical formats.
