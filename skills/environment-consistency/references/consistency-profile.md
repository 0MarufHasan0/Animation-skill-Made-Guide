# Consistency Profile — fields & diff format

## Locked fields (gate applies)
| Field | Examples |
|---|---|
| art_style | flat_cartoon · thick_outline · soft_pastel · bold_vector · storybook · anime · minimal · painted |
| outline_style | clean medium outline · thick outline · soft thin outline |
| color_palette | primary secondary accent sky ground (locked hexes) |
| lighting | daylight · warm · cool · dramatic · soft · night |
| perspective | side_view · front_view · three_quarter · top_down · isometric |
| environment_identity | the category slug (village, bedroom, …) — identity anchor |

## Free fields (scene states, edit freely)
Layers (order/visibility/depth), placed objects, time_of_day, weather, mood,
camera_angle, aspect_ratio, detail_level, background colour, description.

## Diff format
```
Consistency diff for <background_id>:
- lighting: daylight → night
- color_palette.primary: #F5B841 → #FF8800
Confirmation required before applying.
```
Approve per category (Lighting / Palette / Art style / Perspective / Identity), never silently overall.
