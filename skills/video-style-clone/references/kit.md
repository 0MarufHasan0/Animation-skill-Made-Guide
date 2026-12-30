# What the kit can do

`k` is the first argument of every shot's `build(k, scene)`. Positions are `[x, y, z]`; y is up, +z is toward the camera.

## Shot options

| Option | Meaning |
|---|---|
| `at` | Start second |
| `look` | One of the 17 names in `styles.md` (or the plain `toon`, `blocky`, `pixel`, `studio`) |
| `reveal` | Seconds for the picture to draw itself on: `blueprint`, `chalkboard`, `oneline` |
| `card` | `"LINE ONE\nLINE TWO"`: a full-screen title card in the look's own style. Such a shot needs no `cam` or `build` |
| `iris` | `"in"` or `"out"`: the round silent-film opening or closing. `"out"` does both. Works in looks with a finishing shader (not 1, 2, 3, 5, 16) |
| `pop` | Seconds for objects to fold up from the page. Automatic in `popup`; 0 turns it off |
| `sky` | `morning`, `noon`, `sunset`, `golden`, `night`: gradient, sun or moon, clouds and matching light. Or your own `{ stops: [top, ..., horizon], sun, sunI, fill, fillI, from, disc: [colour, height, side], clouds, cloud }` |
| `dissolve` | Seconds to blend in from the previous shot. Leave out for a hard cut |
| `cam` | `[{ t, pos, look, fov }]`, eased between keys |
| `hits` | Seconds in the shot when the camera shakes |
| `label` | Big text at the top |
| `shadow` | Half-width of the shadowed area, default 14. Raise for wide scenes |

`scripts/decode.py` finds hard cuts only: shots joined by a dissolve are reported as one long shot. Look at the
reference frames to spot dissolves, and expect the same when you decode your own render.

`dissolve` keeps running the outgoing shot, so its `update` is called slightly past its own length.

## Textures

`k.paint(kind, { color, repeat: [x, y] })` returns a material: `mud`, `thatch`, `soil`, `wood`, `grass`, `brick`.
Pass it where a colour goes: `k.rbox(2, 1, 1, k.paint("mud"), [0, 0.5, 0])`.

## Shapes

`k.rbox(w, h, d, colour, pos, { r })` soft-edged box (use this instead of `k.box`), `k.bar(from, to, radius, colour)` round
bar between two points, `k.ball`, `k.rod`, `k.gear`, `k.glass`, `k.ground`, `k.mesh(geometry, colour, pos)`.

`k.cone(radius, height, colour, pos, { sides })` cone, or a pyramid roof with `sides: 4`.

## Words in the picture

- `k.pow("THAK!", { height, color, edge })` impact star. `k.bubble("Arre\nbaap re!", { height, side: -1 | 1 })` speech bubble.
- `k.dim([x, y, z], [x, y, z], "1.8 m")` measured line with ticks. Use only real, checked numbers.

They always face the camera: add them to the scene and set `position`. Keep x within about 1.5 at 10 units away.

## One-line drawings

```js
cam: [{ pos: [0, 0, 26.4], look: [0, 0, 0] }],
build(k, scene) {
  const line = k.oneLine(); scene.add(line);
  const a = k.linePath([["house", 0.8], ["gap", 1, { w: 30 }], ["man", 0.9, { arm: 60 }]], { zoom: 1.25 }), b = k.linePath([["heart", 1.4]], { zoom: 1.4 });
  return (t) => (t < 1.5 ? line.show(a, range(t, 0, 1.4)) : line.show(k.morph(a, b, ease(range(t, 1.5, 2.2)))));
}
```

Drawings: `man { walk, arm, mouth, sad }`, `house`, `mountain { cut: 0..1 }`, `tree`, `bicycle`, `goat`, `car`, `sun`, `heart`,
`bulb`, `rocket`, `gap { w }`. Each is `[name, scale, options]`. Two or three fit across the frame.

## Props (each returns an object; set its `position`, `rotation`, `scale`)

| Prop | Notes |
|---|---|
| `k.hill({ w, h, d, gap, color, seed })` | Layered rock. `hill.cut(0..1)` digs a path from the front to the back |
| `k.hut({ w, h, d, wall, roof })` | Mud hut, thatch roof, door and window face +z |
| `k.goat({ color, patch })` | Faces +x. `goat.pose({ walk, head })`, head 60 = grazing |
| `k.bicycle({ color })` | Faces +x. `bike.roll(metres)` turns the wheels |
| `k.hammer()`, `k.chisel()` | About 1 unit tall, for close-ups. For a character's hand use `hold` |
| `k.cot()` | Charpai, 2 long |
| `k.tree({ h, leaf, seed })`, `k.rock(radius, seed, colour)` | |
| `k.burst({ n, color, size, seed })` | Chips and dust. `burst.at(t - hitTime)` |
| `k.model("name", { height })` | A `.glb` file: add `models: { name: "assets/file.glb" }` to STORY. Show the user its link and licence before downloading one |

## 2D character: `k.stickman({ ... })`

- Clothes: `shirt`, `top: "kurta"`, `bottom: "dhoti"`, `bottomColor`, `gamchha: colour`, `sari: colour`, `hat: colour`
- Head: `hair`, `skin`, `beard: 0..1`, `moustache: true`. `height` 2 to 2.4 adult, 1.6 child
- `pose({ face, armL, armR, walk, lean, talk, blink, age, sit, back, look, tilt, hold, holdL })`
  - `face`: calm, happy, shock, angry, sad. `age`: 0 black hair, 0.5 grey, 1 white with wrinkles and a stoop
  - `sit`: seated. `back`: seen from behind. `look`: -1..1 turns the face. `tilt`: head degrees
  - `hold`, `holdL`: `hammer`, `chisel`, `lota`
- Keep one constant with the character's options and reuse it in every shot, so the design never changes.

He is a flat drawing that always faces the camera. For close hand work, use the 3D hammer and chisel.

## 3D blocky person: `k.blocky({ shirt, pants, skin, hair, scale })`

`pose({ walk, armL, armR, face, nod, turn })`.
