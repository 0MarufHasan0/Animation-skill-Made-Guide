---
name: bangla-cartoon-short
description: Make 22-27 second vertical Bangla 2D comedy cartoon shorts (clean-outline characters, soft rural backgrounds, 3-beat visual gag, no subtitles). Use whenever the user wants a Bangla cartoon short, funny animation, reel or gag video, or its script and shot list, even if they only give a topic.
---

# Bangla cartoon short

Full style measurements are in `references/STYLE.md`; read it before writing the first script.

## Workflow
1. **Topic.** Ask one question only if there is no topic at all.
2. **Script.** Write an original 3-beat gag: calm setup (0-7 s), absurd escalation (7-17 s), twist and reaction (17-25 s). Dialogue is short, natural Bangla. Show it to the user as a shot table (time, framing, action, line, SFX) and wait for approval.
3. **Shot file.** Write `shots.json` like `references/example.json`: 6-7 shots, median about 3.4 s, total 22-27 s.
4. **Render.** `python3 scripts/render.py shots.json out.mp4` (needs Pillow with raqm, ffmpeg, a Bengali font; pass `--font path.ttf` if the default lacks Bangla).
5. **Check.** Extract a few frames and look at them (title shaping, framing, faces) before delivering.

## Style rules
- 720x1280, 30 fps, hard cuts, final fade to black.
- Locked camera or slow push-in (zoom 1.07-1.15; up to 1.38 on the punchline).
- Dark outlines on characters and props; no outlines on background.
- Hold poses; animate one thing per shot (mouth, eyes, or shake).
- No running subtitles. At most one short Bangla title near the top of shot 1.

## Audio
The script renders silent video unless `"audio"` in the shot file points to a voice/SFX mix. Use the user's own recordings and royalty-free or original sounds.

## Never copy
Channel logos or watermarks, meme faces, real people's caricatures, the reference videos' gag premises, dialogue, music or laugh tracks.

## Limits
The renderer draws simple shape characters only. It cannot reproduce hand-drawn caricature, painted foliage or theatrical voice acting; for that, use supplied artwork or an animation tool and follow this skill for script, timing and camera.
