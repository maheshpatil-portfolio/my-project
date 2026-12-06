# Kiro One film v3 (real video clips)
Owner generates image-to-video clips (Gemini/Veo) from `../start-images/`; Claude edits them here.
- Source clip for scenes 1–4: owner's upload (65 s). Segments cut with ffmpeg, watermark removed with `removelogo` (star mask at ~1740,902), `-g 1` for frame-accurate seeking:
  a 0.2–3.3 (ring), b 15.1–18.1 (headlight, letterboxed → scaled 1.4), c 30.1–34.6 (reveal), d 44.0–50.0 (side track, used from +1.2 s).
- `cut.html` composes clips + typography + flash/light-line transitions + grain; `rcut.js` renders it (30 fps).
- Audio: `CUT=1 python3 audio2.py` (in ../ with audio functions) → cut-mix-raw.wav → same master chain as v2.
Clips are not committed (too large); ask the owner to re-send if needed.

## Full film (v3, 60 s)
- Source: owner's Drive video "Final Scoother Vids.mp4" (240 s, 16 x 15 s Veo clips, scene order 1–14 + 16; no scene 15 clip).
- Segments cut to `seg/sNN.mp4` with `removelogo=wmask.png` and `-g 1` (times listed in full.html header comments / STATUS).
- `full.html` + `rfull.js` render the 60 s edit; scene 13 app UI is tracked onto the phone with `track13.json` (per-frame screen box from dark-pixel detection, 7-frame smoothing; clip scaled 1.12 to remove letterbox).
- Scene 15 uses the still card frame with drifting camera + animated cards/counters.
