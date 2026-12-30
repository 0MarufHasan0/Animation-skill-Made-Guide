# Canonical Shot Fields

Every shot record must carry these fields (missing = "TBD — owner: name" is
acceptable; silently absent is not):

| Field | Content |
|---|---|
| Shot ID | Stable unique id (e.g. `sc03_sh010`) |
| Duration | Seconds; sums across the film must equal target runtime exactly |
| Location /time | Environment id (registered) or bg_description + missing-asset entry |
| Characters | Registered character IDs + positions in frame |
| Actions | Concrete visible actions per character (verb phrases, not feelings) |
| Expressions | Emotion per character per beat (from the expression registry) |
| Body movement | Pose/action_preset references where rigged |
| Camera framing | Shot scale (wide/medium/close-up/OTS…) |
| Camera movement | Movement type + intensity 0–1 + one-line motivation |
| Background assets | Background id or description; foreground/decorative needs |
| Props | Prop ids or descriptions |
| Lighting | Lighting state + time-of-day/weather where relevant |
| Dialogue | Speaker id, exact text, language, emotion, voice profile id |
| Voice instructions | Speed/pitch/delivery notes beyond the profile default |
| SFX | Cue name + offset within shot |
| Music | BGM mood + entry/exit intent |
| Subtitles | Text + in/out offsets (must contain the spoken line's timing) |
| Animation method | A traditional / B AI-assisted / hybrid + tool + risks |
| Continuity | Axis, eyelines, costume/prop state carried in/out; declared breaks |

## Timing invariants (validate before production spend)

1. Σ shot durations == target runtime (exact, ≤0.01s tolerance for rounding).
2. Every dialogue span: `0 ≤ start < end ≤ shot duration`.
3. Every subtitle span likewise, and matches its spoken line's timing.
4. One speaker at a time unless overlap is a deliberate, logged effect.
5. Estimated timings are labelled estimated with their method — never presented as aligned.
