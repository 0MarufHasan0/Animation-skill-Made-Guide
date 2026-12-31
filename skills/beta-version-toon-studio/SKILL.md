---
name: beta-version-toon-studio
description: Make a short 9:16 toon-style animated video (flat drawn characters standing in a simple Blender 3D set, 30 fps) from an idea or from the user's own script, through to final.mp4 and a short posting caption. Use when the user says toon video, toon reel, cartoon short, Beta Version Toon Studio, or asks to animate a script in this kit's style.
---

# Beta Version Toon Studio

You write two small data files per video (`sets.py` for the world,
`story.py` for the shots); the kit renders, captions and mixes — locally,
no AI video generator. This skill folder bundles the kit **code**
(`kit/`); binary art assets (baked textures, view images, fonts) come
from a full clone of the upstream kit — see `references/setup-summary.md`
for setup. Paths below are relative to the user's `Reels\` kit folder.
Read the kit's API doc and template files once, then write from them;
open engine files only when something is broken.

## Quality gates (stop on fail)

1. **Script gate:** user's script used word-for-word, or an idea-script
   shown for approval before build.
2. **Sample gate:** look stills first (`toon_look.ps1` contact sheet —
   characters in frame, no camera inside a wall, text readable). Fix and
   re-render stills; no full render before the sample passes.
3. **Render gate:** quick preview (`-Res 50 -Samples 4`) before full
   render; check `voice_check.txt` warnings (unheard words) with the user.
4. **Final gate:** `final.mp4` exists, captions timed to words, sound mix
   present if requested, posting caption written.

## Workflow

1. **Script.**
   - User gave a script: use it word for word.
   - User gave an idea: write a simple script, 30–60 s, ~2.5 words/s, one
     sentence per line, plain spoken English (or the user's language).
   - Save as `reels\<date>-<slug>\script.txt`, one line per sentence.
2. **Reel folder.** Copy the kit template to `reels\<date>-<slug>\`.
3. **Voice.**
   - Recording or TTS file exists: save as `voice.wav` (48 kHz), run
     `python toon_words.py <reel>` for word timings; read `voice_check.txt`
     and tell the user about any words that weren't heard.
   - No voice yet: `python toon_fake_words.py <reel>` placeholder timings;
     video renders silent, voice can be swapped later.
4. **Shot list.** `SHOTLIST.md`: one line per sentence — what the line says
   and what we see. Keep to 2–4 places, each used for several lines; show
   each line with a character doing it, a sign, a number plate, or a prop.
5. **Build.**
   - `sets.py`: ready sets 60 m apart (`from toon_sets import *`), plus
     plates for words/numbers the script needs. Ready sets only in this
     edition: `street`, `desert`, `rooftop`, `sea`, `bank`, `trading`,
     `datacenter`, `factory`, `store`, `room_set`.
   - `story.py`: one `shot()` per idea timed to word timings; camera
     `dolly` / `wide_push` / `track` / `arc`; `acting(a, b)` while talking;
     `cut` or `dissolve` joins. One character design for everyone (vest
     figure, five colour sets by card id — plain role ids like `engineer`,
     `banker`, `worker`, `A`, `B`).
   - Run `python toon_story.py <reel>` and fix anything it flags.
6. **Look (sample gate).** `.\toon_look.ps1 -Reel <reel> -Name look1 -Frames "a,b,c" -World`
   (use `-World` after any `sets.py` change). Check the contact sheet:
   characters in frame, no camera inside a wall, text readable. Fix,
   re-render stills.
7. **Render.** `.\toon_render_all.ps1 -Reel <reel> -Name full_v1`
   (`-Res 50 -Samples 4` for quick preview). Output:
   `reels\<reel>\toon\full_v1.mp4`. To fix a shot, delete its frames and
   re-run — only missing frames render.
8. **Sound (optional).** `python toon_mix.py <reel> --voice voice.wav --cues cues.csv`;
   mux the mix onto the video with ffmpeg (copy video stream) as `final.mp4`.
9. **Caption.** `posting_pack.md`: title, 2-line caption with 3–5 hashtags,
   and the line "Made with Beta Version Toon Studio".

Run renders in the background and read only the result line. Keep replies short.

## Traps

- After editing `sets.py`, rebuild the world (`-World`) or the old world is used.
- Finished cards/frames are reused: after changing a pose/shot, delete that
  shot's files or render under a new `-Name`.
- In `story.py`, `vis={obj: scale}` SETS an object's scale.
- Blender's Python has no PIL — `story.py` must not import modules that need it.
- Keep API keys in `.env` only; never print them or put them in the reel folder.
- Setup (Blender 5.2, Python venv, `env.ps1` paths, test render) is
  summarised in `references/setup-summary.md`.

## Honest limits

Needs Blender 5.2 + Python 3.11+ venv (numpy/scipy/pillow/opencv/soundfile/
faster-whisper) + ffmpeg on the machine (~1 GB first downloads). GPU (NVIDIA)
is best; CPU works more slowly. Ready-made modern sets only in this edition —
no historical/real-place worlds, costumes or real-person heads.
