# QC Checklists

Record per item: **pass / fail / not-tested** + evidence (shot id, timecode, file).

## Consistency
- [ ] Character proportions/face/hair/outfit/palette match the locked identity profile
- [ ] Environment style (outline, palette, lighting) matches the style bible
- [ ] Lighting direction consistent within the sequence; time-of-day continuous
- [ ] Screen direction & 180° axis respected (breaks declared in shot log)
- [ ] Eyelines match across cuts; gaze targets plausible
- [ ] Prop custody: who holds what, in which hand, across cuts
- [ ] Background stability: no boiling textures/unintended flicker between frames

## Mechanics & acting
- [ ] Anticipation present before major actions
- [ ] Movement on arcs (no straight-line robotic paths)
- [ ] Follow-through on hair/cloth/props; micro-motion alive in holds (breath/blink)
- [ ] Weight: crouch before jump, compression on landings, feet planted before transfer
- [ ] Expression readable at thumbnail size; face/body emotion agree
- [ ] Gaze: eyes look at the acting target before/with the action line

## Camera & editing
- [ ] Every move motivated in one line; intensity outliers justified (climax only)
- [ ] Cut points land on action/reaction; no accidental mid-gesture truncations
- [ ] Headroom/look-room intentional; faces clear of subtitle band during dense dialogue

## Audio
- [ ] Dialogue intelligible; no clipping; music under voice by a clear margin
- [ ] SFX cues land on their visual events (±2 frames story-critical sync)
- [ ] Silence intentionally placed, not accidental dropouts
- [ ] Real files exist for every claimed asset (probe, don't trust logs)

## Export
- [ ] Container/codec/resolution/fps match delivery spec (ffprobe the file)
- [ ] Duration equals approved runtime (exact sum of shots)
- [ ] Audio streams present + loudness sane; subtitles sidecar/burned as specified
- [ ] Filename/metadata match the delivery package
