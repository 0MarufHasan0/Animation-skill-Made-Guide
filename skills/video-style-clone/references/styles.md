# The 17 styles

Put the name in `look:` on `STORY` (whole video) or on one shot. The same story code works in every look: colours,
outlines, shading, lettering and frame rate change by themselves. Run `assets/examples/styles-tour.js` to see them all.
The reference links are for studying the look only; never copy their story, characters, art or sound.

| # | Style | `look` | Suits | Make it feel right | Study |
|---|---|---|---|---|---|
| 1 | Rick style | `rick` | Absurd true stories | Push in on the face at the key word, `sky`, `hits` | [1](https://www.youtube.com/watch?v=9qoGmURmWI8) |
| 2 | In this town | `town` + `k.blocky()` | One strange rule | Two-shots, everyone walks, cliffhanger | [1](https://www.youtube.com/watch?v=zn2AjjCdMbs) |
| 3 | 3D explainer | `explainer` | How a thing works | One object, slow orbit, `k.glass` to see inside | [1](https://www.youtube.com/shorts/w-6mTTZgumA) |
| 4 | Blueprint | `blueprint` | Machines, buildings, plans | `reveal: 1.4` draws it on; `k.dim()` for real sizes | [1](https://www.youtube.com/shorts/9gAQg5vcaW0) |
| 5 | Pixel art | `pixel` | Machines, game-like stories | Big simple shapes; small details vanish | [1](https://www.youtube.com/watch?v=fRXp3xXZZk4) |
| 6 | Papercut | `papercut` | Folk tales, history | Many layers at different depths, slow sideways camera | [1](https://www.youtube.com/watch?v=qwTESFFx2-E) |
| 7 | Chalkboard | `chalkboard` | Lessons, maths, science | `reveal: 1.4`, few objects, `k.dim()` | [1](https://www.youtube.com/shorts/LnGAkbo991o) |
| 8 | Comic book | `comic` | Action, jokes | `k.pow("THAK!")` with a `hits` on the same second, `k.bubble()` | [1](https://www.youtube.com/watch?v=M8ERoEGyAWw) |
| 9 | Stained glass | `stainedglass` | Myths, devotion, epics | Large simple figures, still camera, one symbol | [1](https://www.youtube.com/shorts/AsrlxFlH7ZI) |
| 10 | Claymation | `claymation` | Warm, funny stories | Moves at 12 fps by itself; small gestures, close camera | [1](https://www.youtube.com/watch?v=H1cCU62loqU) |
| 11 | Hologram | `hologram` | Space, tech, the body | Turn one object slowly; keep the ground | [1](https://www.youtube.com/watch?v=R3dKBg8iIIQ) |
| 12 | Paper pop-up | `popup` | Children's and fairy tales | `k.ground()` is the book; each shot opens it | [1](https://www.youtube.com/watch?v=xtDps9uKLoE) |
| 13 | Art deco | `artdeco` | Money, luxury, 1920s | Symmetry, centred subject, `card` titles | [1](https://www.youtube.com/shorts/zzXngwzmNhA) |
| 14 | One line | `oneline` + `k.oneLine()` | Emotional, wordless ideas | Draw it on, then morph one idea into the next | [1](https://www.youtube.com/watch?v=MBCPgQxlrD4) |
| 15 | Silent film | `silentfilm` | Comedy, old times | Title `card` between shots, `iris: "in"` and `"out"` | [1](https://www.youtube.com/shorts/r56bqN-lzM0) |
| 16 | Flat vector | `flatvector` | Big ideas, facts | Simple shapes, few colours, sunset gradient is built in | [1](https://www.youtube.com/watch?v=ne90oYvwcF0) |
| 17 | Watercolour | `watercolour` | Nature, memories, poems | Light colours, slow camera, few outlines | [1](https://www.youtube.com/watch?v=Z6X-cHeLGdQ) |

Rules that keep a style believable:

- One look per video, unless the video is about styles. A change of look needs a reason in the story.
- Title and caption lettering is chosen for you. Only pass a caption colour to mark a key word.
- `sky` is ignored in blueprint, chalkboard, hologram, popup, artdeco and oneline: they have their own background.
- In `popup`, keep objects within x -4 to 4 and z -5.5 to 3, camera about `pos: [0, 4.6, 15], look: [0, 1.7, -2]`.
- In `claymation`, `hologram`, `flatvector` and `explainer`, `k.stickman()` becomes a rounded 3D person with the same options and poses.
- These are code-drawn versions of each look. Real clay, real glass or hand-painted brushwork has detail they cannot match; say so.

## Is the reference one of these?

Only if its drawing method, colours, lines, texture, characters and lettering all fit the row. If one of them clearly does
not, build the reference's own style with `new-style.md`. Do not settle for the nearest look. Real people on camera and
realistic AI film cannot be recreated for free: say so.

## Recipes

**Stickman story.** Use a named `sky`, painted textures and real props from `kit.md`; plain boxes look unfinished. One surprising true event. Hook states the absurd result in the first line. Faces change on the key
word. Mostly pushes toward the face, wide shots for new places, a camera hit on the impact. Captions of 1 to 3 words.

**Blocky story.** First line sets one strange rule of the town. Show ordinary people obeying it, then one person who does
not. End on a cliffhanger. Wide two-shots, then a close shot for each reaction. Keep the characters walking or gesturing.

**Pixel engineering.** Title asks "How does X work?". Show the whole object, open it (move the shell away or use
`k.glass`), then follow the force from part to part, one part per shot. Moving parts must really drive each other: for
gears, equal r1/teeth1 and r2/teeth2, centres r1 + r2 apart, speeds in the ratio teeth2/teeth1, opposite directions.

**Studio explainer.** One object, one question, one cutaway. Fewer cuts, longer moves, labels with real numbers.

**Map, paper and text styles.** Draw them with `k.sheet()`; see `new-style.md`.
