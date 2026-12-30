# FFmpeg Recipes (verify flags against your installed build: ffmpeg -h)

## Probe (always, on outputs)
```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 out.mp4
ffmpeg -hide_banner -encoders | grep -E 'h264_qsv|libx264'   # what's available here
ffmpeg -hide_banner -hwaccels                              # hardware accel surface
```

## Slideshow/preview render (image + audio → MP4), encoder fallback chain
```bash
# Preferred when QuickSync present (verified on Intel Arc):
ffmpeg -y -loop 1 -i plate.png -i voice.wav \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30" \
  -c:v h264_qsv -preset veryfast -c:a aac -shortest -movflags +faststart preview.mp4
# Guaranteed CPU fallback — identical args, swap encoder:
#   -c:v libx264 -preset veryfast
```
Log which encoder ran. Hardware-encoder failure → retry software, don't debug silently.

## Audio convert (for alignment/QC tools expecting WAV)
```bash
ffmpeg -y -v error -i input.mp3 -ar 16000 -ac 1 out.wav
```

## Subtitle burn-in (only when delivery requires burned captions)
```bash
ffmpeg -i video.mp4 -vf "subtitles=subs.srt" -c:a copy out_burned.mp4
# Bengali shaping/fonts: verify the rendered result visually (matras/conjuncts);
# a missing BN font renders boxes — that's a QC fail, fix fontsdir/fontconfig first.
```

## Loudness (normalize to platform target, verify after)
```bash
ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy out_norm.mp4  # example target; confirm current platform spec
```
