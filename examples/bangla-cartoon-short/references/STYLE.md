# STYLE.md — Combined 3-Video Offline Decode

**Route:** `New style` (`base: "drawn"` with `k.sheet()` layers — none of the 17 built-in looks matches clean-line 2D digital cel/meme-cartoon outlines + flat rural backgrounds + no-subtitle gag pacing).

## Access Log
- **Method:** 100% offline decode using `video-style-clone/scripts/stylelib.py` + `ffmpeg`/`ffprobe` (v9.1) + direct visual/audio inspection (`read_file`). **No** `hyperframes` download, **no** `whisper.cpp` transcription, **no** external network calls.
- **Files inspected (copied to scratch):**
  - `ref1`: `WhatsApp Video 2026-12-30 at 8.33.21 PM.mp4` — 720×1280, 30 fps, 25.49 s, AAC audio (overview, closeup1, motion@5.43s, cut1, full audio 0–26 s)
  - `ref2`: `WhatsApp Video 2026-12-30 at 8.33.23 PM.mp4` — 720×1280, 25 fps, 26.88 s, AAC audio (overview, closeup1, motion@7.60s, cut1, full audio 0–27 s)
  - `ref3`: `WhatsApp Video 2026-12-30 at 8.33.23 PxM.mp4` — 720×1280, 30 fps, 22.02 s, AAC audio (overview, closeup1, closeup2, motion@0.40s, cut1, still4, full audio 0–23 s)
- **Known gaps:** Exact font family name (`TO CONFIRM`), exact speech word-by-word timestamps (estimated by listening, not forced-aligned), exact production software/rig (`INFERRED`).

## Combined Measurements (3 Videos, 20 Shots)
- **Format (`measured`):** Vertical 9:16 (720×1280), H.264 + AAC
- **Total duration (`measured`):** 22.02–26.88 s (**median 25.49 s**)
- **Shot count (`measured`):** 6–7 shots per video (scene threshold `0.28`)
- **Median shot length (`measured`):** **3.44 s** across all 20 shots (per-video medians: 3.97 s, 3.36 s, 3.53 s; range 0.84–10.32 s — note ref2's 10.32 s tail includes ~4.5 s of black frames)
- **Cuts per 10 s (`measured`):** 1.9–2.7 (**median 2.4**)

---

## 1. How it is made
- **Seen / Inferred:** Clean-line 2D digital cel/vector comedy cartoon animation — flat-coloured characters with crisp dark ink outlines placed over softer, lightly shaded outdoor/rural daylight backgrounds with minimal hard outlines. (`INFERRED`: rigged/cut-out 2D animation with swapped facial expressions and limited limb cycles.)

## 2. Pacing
- **Measured:** Median shot length **3.44 s**; **2.4 cuts per 10 s**; runtime **22–27 s**.
- **Seen:** First 3 s always establish a calm rural/lakeside scene with the main character(s) and immediate visual hook (bench reaction / aiming bow / struggling in water), before hard-cutting to the comedic escalation between 5.0–7.2 s.
- **Note:** `ref1` and `ref2` both end with a black tail/fade; `ref3` ends with a ~1 s dim fade.

## 3. Camera (first 6 shots per video)
- **Measured (`stylelib.camera`) + Seen:** Mostly **locked static shots** or **gentle slow push-ins** (`x1.07` to `x1.15`, occasionally `x1.38` on punchline builds). No whip-pans or handheld shake.
  - `ref1`: S1 push in `x1.07` (5.03 s) → S2–S5 still (2.43–6.00 s) → S6 push in `x1.15` (4.50 s).
  - `ref2`: S1–S2 large animated change within shot (7.20 s, 3.00 s) → S3 push in `x1.07` (1.56 s) → S4 push in `x1.38` (3.36 s) → S5 still (1.44 s) → S6 black tail.
  - `ref3`: S1 push in `x1.15` (5.43 s) → S2–S4 still (0.84–2.43 s) → S5 push in `x1.15` (4.17 s) → S6 push in `x1.07` (3.53 s).
- **Framing (`seen`):** Classic **wide establishing two-shot → medium close-up reaction → wide reveal / reverse close-up** coverage.

## 4. Colour
- **Measured (`stylelib` dominant families):**
  - Bright daylight sky blues: `#aac7fa`–`#d8eafb` (ref1 ~39%, ref2 ~43%, ref3 ~44%)
  - Rural greens / water tones: `#558e52` / `#8bc36a` (grass/foliage), `#6caae6` / `#5786ae` (water)
  - Warm accent / earth props: `#c6b16c` (sand/bench), `#d9924b` (warm garment accent)
  - Ink / deep shadow: `#000000` (note: ref1/ref2 10% share is inflated by black ending tails; true ink share is lower)
- **Measured:** Brightness **151–176 / 255** (median **167**); colourfulness **0.20–0.28** (median **0.24**, clean daytime pastel-to-mid saturation); top 5 colours cover **65% (ref1) / 86% (ref2) / 91% (ref3)**.
- **Seen:** Soft overhead daylight with minimal hard cast shadows; contrast comes mainly from **crisp dark character ink vs soft airy backgrounds**.
- **Measured:** Corners `0.86x–1.09x` of centre brightness (no strong vignette); **no constant border**.

## 5. Lines and texture
- **Measured (`stylelib`, scaled to 1080 wide):**
  - Thin dark lines: **1.6–2.1%** of picture (median **2.0%**), usually **3–6 px wide** (median **4 px**).
  - Thin light lines: **0.9–1.7%**, usually **9–12 px** (sky streaks / highlights).
  - Texture/grain in calm areas: **0.0–0.38** (very clean, digital flat).
  - Perfectly flat area: **68–76%** (median **75%**).
- **Seen (`closeup1`/`closeup2`):** Uniform dark ink around characters, props, and foreground branches; background hills, bushes, grass patches, and clouds use **soft painterly/airbrush edges with no heavy black outlines**, creating immediate figure-ground separation.

## 6. Shapes and characters
- **Seen (principles only):** Simplified cartoon silhouettes with **oversized, highly readable heads & eyes** (heavy lids, dramatic brows, wide sclera on shock beats, exaggerated open mouths on shouting/panic). Clean limbs, minimal costume folds (1–2 crease lines max), flat colour fills with at most one subtle shadow band. Backgrounds stay deliberately sparse (1 horizon line, 1 tree/branch/bank, cloud puffs) so the joke reads instantly at phone size.

## 7. Movement
- **Measured:** New picture every **1.0 frames** (30 fps smooth in ref1 & ref3) to **1.8 frames** (~14 fps stepped in ref2).
- **Seen (`motion.jpg`, `cut1.jpg`):** **Pose-hold driven** — characters hold a key pose for several frames while **only one focal feature animates** (mouth flap, eye shift, arm gesture, water ripple, or vibration lines around the head on annoyance/panic). Transitions between shots are **clean hard cuts** (no wipes/dissolves, except final black fade-out).

## 8. Captions & on-screen text
- **Seen:** **No running word-by-word subtitles** in any of the 3 videos.
- **Seen:** `ref1` and `ref2` show a brief **single-line Bengali title** near the upper sky (~15–20% down from top), white/light fill with dark outline (`font family: TO CONFIRM`). `ref3` has no title text.
- **Note:** Small channel logo/watermark appears top-right/bottom-left/in clouds — **EXCLUDED** (never copied).

## 9. Story shape and sound
- **Story shape (`seen`/`heard`):** Tight **3-beat visual comedy gag (22–27 s)**:
  1. *Calm setup (0–7 s):* Everyday rural/lakeside scene + clear visual premise.
  2. *Escalation / absurd complication (7–17 s):* Deadpan reaction, exaggerated smugness, or absurd interruption; alternating cuts heighten tension.
  3. *Twist / payoff (17–25 s):* Role reversal or deadpan punchline + sudden reaction face + abrupt fade.
- **Audio & pacing (`heard`):**
  - Natural, expressive, slightly pitched/theatrical spoken **Bangla** dialogue (in ref3, ~2.5–3 words/sec in active bursts) or comic musical parody (ref1) / pure pantomime + SFX (ref2).
  - Heavy use of **ambient bed** (birdsong / water) + **punctuating comedy SFX** (record/dramatic sting, reaction gasp, viral laugh track on the punchline). Exact tracks are third-party/copyrighted — **never copied**; use original/free SFX only.

## 10. Cannot match (honest free-kit limits)
- The bundled `video-style-clone` code-drawn kit (`k.sheet()` Canvas 2D / Three.js) **cannot** easily match:
  1. Organic, hand-drawn **caricature anatomy, expressive meme face warping**, and variable-weight vector brush strokes without significant custom SVG/artwork drawing.
  2. Authentic **Bangla theatrical voice acting** and specific viral/copyrighted meme laugh tracks (local Piper TTS is functional for clean narration, not comedic multi-character exaggeration).
  3. Complex soft airbrushed background foliage brushwork (code-drawn gradients look cleaner/flatter than painted strokes).
- **Mitigation:** Keep characters clean-shaped with modular swappable eyes/brows/mouths, use clean layered vector/flat backgrounds, and use user-recorded voice + royalty-free SFX at Gate 2 / Step 4.

## Excluded (Principles Only — Never Copied)
- Channel branding, logos, and watermarks (top-right icon, bottom-left pill, cloud text)
- Real-world political, historical, or celebrity caricatures
- Recognizable internet meme face templates (e.g., Pepe-style frogs/smug eyes)
- Exact gag premises/plots (singing frogs, archery target bird, dove-and-ant slipper)
- Original dialogue, music/song recordings, and copyrighted meme laugh audio
