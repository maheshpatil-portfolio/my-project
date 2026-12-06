# Kiro One 60 s film – source

- `film2.html`: the whole film as code (scenes, overlays, timings). `MAP` at the bottom sets each scene's window.
- `rfilm.js`: renders it. Preview stills: `node rfilm.js 3.0,12.5`. Full render: `O=out.mp4 node rfilm.js` (1,800 frames, ~10 min).
- `audio.py`: original music + SFX (needs numpy, scipy). Writes `kiro-music.wav`, `kiro-sfx.wav`, `kiro-mix-raw.wav`.
  Master: `ffmpeg -i kiro-mix-raw.wav -af "acompressor=threshold=-20dB:ratio=2:attack=20:release=250:makeup=1,volume=10.2dB,alimiter=limit=0.78:attack=2:release=60:level=false" kiro-mix.wav` (≈ -14 LUFS, -1.4 dBTP).
- Mux: `ffmpeg -i out.mp4 -i kiro-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest KIRO-ONE.mp4`
- `frames/`: the owner's ChatGPT storyboard frames (AI-generated) and cleaned versions (`*c.jpg`, `f09clean.jpg`, `f12d.jpg`, `f14bg.jpg`).
- `Build-KIRO-ONE-Project.jsx`: builds the editable After Effects project (needs `frames/` + `audio/` next to it, see PRODUCTION-NOTES).
