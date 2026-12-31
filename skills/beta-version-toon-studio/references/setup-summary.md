# Setup summary — Beta Version Toon Studio

Condensed from the upstream kit's SETUP.md. Full upstream repo:
`ezpeezee/beta-version-toon-studio` (MIT). This skill folder bundles the
kit **code** under `kit/`; binary art assets (baked textures, view/set
images, brand fonts — several MB in the upstream kit) are taken from a
full upstream clone when you set up a real `Reels` project.

## Tools

- **Blender 5.2** (portable zip is fine): https://www.blender.org/download/
- **Python 3.11+**, **ffmpeg**, **Git** — e.g.:
  ```
  winget install Python.Python.3.12
  winget install Gyan.FFmpeg
  winget install Git.Git
  ```
- **Claude Code** (desktop app or CLI)
- Fresh PC downloads ≈ 1 GB total (Blender ~350 MB, Python+ffmpeg+Git
  ~185 MB, Python packages ~250 MB). NVIDIA GPU best; CPU works slower.

## Install

1. Copy this skill folder to `~/.claude/skills/beta-version-toon-studio/`
   so `SKILL.md` sits directly inside it. Restart Claude Code.
2. Make a project folder; copy the kit into it as `Reels`
   (from this skill's `kit/` code + upstream binary assets if needed).
3. Python environment in `Reels`:
   ```
   python -m venv .venv
   .venv\Scripts\python -m pip install numpy scipy pillow opencv-python soundfile faster-whisper
   ```
4. Set paths in `Reels\env.ps1`: ffmpeg `bin` folder (winget lives under
   `%LOCALAPPDATA%\Microsoft\WinGet\Packages\` — find with
   `Split-Path (Get-Command ffmpeg).Source`) and `TOON_BLENDER` pointing at
   your `blender.exe` (portable: inside the unzipped Blender folder).

## Test

```
cd Reels\pipeline\toon
Copy-Item -Recurse template ..\..\reels\test
.\toon_render_all.ps1 -Reel ..\..\reels\test -Name test -Res 50 -Samples 4
```

Expect `Reels\reels\test\toon\test.mp4` — a silent 6-second clip; the
first run builds the world (a minute or two).

## Use

Open Claude Code in the `Reels` folder:

```
/beta-version-toon-studio a short video about why bread goes stale
```

Or paste your own script after the command. To add a voice, save
`voice.wav` in the reel folder — first word-timing pass downloads a
speech model locally (faster-whisper).

## Troubleshooting

- "blender is not recognized": set `TOON_BLENDER` in `env.ps1`.
- "running scripts is disabled": `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`
  once, or run scripts with `powershell -ExecutionPolicy Bypass -File ...`.
- `sets.py` changes don't show: rebuild with `-World`.
- Old frames come back: render under a new `-Name`.
