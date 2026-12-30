# Extract frames from a video for Claude/Gemini chat analysis.
# Usage: .\extract-frames.ps1 -Video "C:\path\apnar-video.mp4" [-OutDir ".\frames"] [-Fps 1] [-Width 540] [-Readme]
param(
    [Parameter(Mandatory = $true)][string]$Video,
    [string]$OutDir = ".\frames",
    [int]$Fps = 1,
    [int]$Width = 540
)

if (-not (Test-Path $Video)) {
    Write-Error "Video file not found: $Video"
    exit 1
}

$ffmpegCandidates = @(
    "D:\tools\ffmpeg\bin\ffmpeg.exe",
    "ffmpeg"
)
$ffmpeg = $ffmpegCandidates | Where-Object {
    if ($_ -match '\\') { Test-Path $_ } else { $null -ne (Get-Command $_ -ErrorAction SilentlyContinue) }
} | Select-Object -First 1

if (-not $ffmpeg) {
    Write-Error "ffmpeg not found. Install ffmpeg or edit this script's candidate list."
    exit 1
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$pattern = Join-Path $OutDir "frame-%02d.jpg"
Write-Host "Extracting frames with $ffmpeg ..."
& $ffmpeg -y -i $Video -vf "fps=$Fps,scale=${Width}:-1" $pattern
if ($LASTEXITCODE -ne 0) {
    Write-Error "ffmpeg failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}

$count = (Get-ChildItem $OutDir -Filter "frame-*.jpg").Count
Write-Host "Done: $count frame(s) in $OutDir"
Write-Host "Upload 6-10 key frames to Claude chat (overview, close-ups, motion, caption, last frame)."
