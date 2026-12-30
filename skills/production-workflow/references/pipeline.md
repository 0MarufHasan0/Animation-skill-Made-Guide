# Production Pipeline — Stage Reference

| # | Stage | Inputs | Outputs | Gate |
|---|---|---|---|---|
| 1 | Project intake | Creator brief, channel selected | Intake form, target runtime/format/language | Brief answerable in one page |
| 2 | Story analysis | Intake, references (if any) | Story summary, core message, tone | Message stateable in one sentence |
| 3 | Script development | Story analysis | Script + dialogue (speakable lines) | Read-aloud timing fits runtime |
| 4 | Character design | Script, channel profile | Locked character identities (face/hair/outfit/palette) | Consistency profile recorded |
| 5 | Environment design | Script, style bible seed | Layered environment specs per location | Depths/palette/lighting defined |
| 6 | Visual style bible | Channel profile + project deltas | Style bible doc (palette, outline, camera, exaggeration dial) | Specialists can work from it without asking |
| 7 | Asset planning | Script breakdown | Asset list: registered IDs or explicit missing items | Nothing invented; gaps assigned |
| 8 | Storyboarding | Script, style bible | Boards per shot (camera, action, dialogue) | Every script beat has a board |
| 9 | Animatic | Boards, temp voice/music | Timed animatic proving runtime | Sum of shot durations = target, exactly |
| 10 | Rigging | Model sheets, layer separations | Rigs with hierarchy + constraints validated | Hierarchy check passes; identity unchanged |
| 11 | Method selection | Shot list, asset list | Per-shot A/B/hybrid + tool + risks | Every shot has a method listed |
| 12 | Scene production | Boards, assets | Animated shots (any method) | Acting readable at thumbnail size |
| 13 | Camera & lighting | Boards, environments | Final camera moves, lighting states | Motivated moves only; continuity logged |
| 14 | Voice & sound | Script, voice profiles | Dialogue/narration audio, SFX/BGM cues | No fake success — real files or honest gaps |
| 15 | Subtitles | Final dialogue timing | SRT/VTT, speaker-labelled, safe margins | Sync spot-checked per line |
| 16 | Compositing | Shots, plates, audio | Composited picture | Layers/levels consistent |
| 17 | Editing | Composited shots, sound | Locked cut | Rhythm serves story |
| 18 | Rendering | Locked cut | Master files at delivery specs | Specs verified (codec/size/fps) |
| 19 | QC | Master + checklists | Signed QC log | `animation-quality-control` pass |
| 20 | Export | QC pass | Delivery package (video + subtitles + metadata) | Files probed, durations exact |

## Rules that apply at every stage

- **Honest status**: estimated ≠ aligned, mock ≠ generated, planned ≠ produced.
  Labelled approximations are welcome; silent substitutions are not.
- **IDs are contracts**: characters, backgrounds, rigs, voices, presets are
  referenced by their registered IDs; missing items appear in asset lists.
- **Timing is arithmetic**: durations sum exactly; dialogue/subtitle spans live
  inside their shots; runtimes are proven at the animatic, not discovered at export.
- **Personal layer isolation**: channel data is read at stages 1–6 and via the
  style bible; it never leaks into other channels or into distributable docs.
