# Identity Fields — design rationale

| Field | Why it is identity | Design guidance |
|---|---|---|
| Face shape | Proportion changes read as a different person | Pick from round/oval/square/heart/diamond/long; exaggerate one axis at most |
| Eye style + colour + proportion | Eye size/placement is the strongest likeness cue | Record numeric proportion (0.5–1.8× baseline); dots vs whites is a casting-level choice |
| Hair style + colour | Silhouette + palette anchor | Style must survive head turns; colour from locked palette |
| Skin/fur colour | Instant recognition | One base hex + one shadow tone family |
| Body type + proportions | Weight/movement language | Numeric height/width/head scales |
| Outfit (style + all colours) | Episode-to-episode continuity | Costume states (default/formal/sleep) are *variants*, each locked separately |
| Palette (7 hexes) | Brand of the character | Primary/secondary/accent + skin/hair/outfit/outline |
| Accessories | Signature recognition | Max 3; each must be rig-safe (no joint-crossing cloth unless simulated) |

Non-identity (freely editable): description wording, personality notes,
default expression choice, voice assignment, pose preferences.
Changing any field in the table above after lock requires the
character-consistency confirmation flow — by design, not by friction.
