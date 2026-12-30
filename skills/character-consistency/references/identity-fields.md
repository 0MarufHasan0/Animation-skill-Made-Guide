# Identity Fields (locked) vs Free Fields

## Locked (confirmation gate applies)

| Category | Fields |
|---|---|
| Face shape | face_shape |
| Eye proportions/style | eye_style, eye_colour, eye_proportion (numeric size) |
| Hair | hair_style, hair_colour |
| Colour palette | skin_colour + palette primary/secondary/accent/skin/hair/outfit/outline |
| Body proportions | body_type, height/width/head scales |
| Outfit | outfit style text, top/bottom/shoe colours |

## Free (edit without gate)

Name corrections · description/personality wording · traits list ·
default expression · voice profile assignment + language/speed/emotion
preferences · pose preferences · layer visibility in tools.

## Diff output format (use verbatim in reviews)

```
Identity diff for <character_id>:
- Hair: hair_colour #FF8800 → #0000FF
- Colour palette: palette_primary #F5B841 → #FF0000
Confirmation required before applying.
```

Category grouping matters: reviewers approve *categories of change*, not 19 raw fields.
