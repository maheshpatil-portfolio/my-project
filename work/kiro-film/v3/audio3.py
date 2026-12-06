# Original soundtrack + SFX for the KIRO ONE film, synthesised from scratch (no samples).
# 100 BPM (beat = 0.6 s) so the drop lands exactly on 6.0 s. Outputs 48 kHz stereo WAV stems.
import numpy as np, wave, os
CUT=os.environ.get('CUT')=='1'

SR = 48000
DUR = 94.2
DROP, MOM, LIFT, S15, S16 = 10.8, 53.4, 76.2, 81.6, 87.0
OLD=[0,3.1,6.0,10.3,13.2,16.2,19.2,23.1,26.1,27.5,29.1,33.0,37.0,41.0,45.0,49.0,54.0,60.0]
NEW=[0,4.8,10.8,16.8,22.2,27.6,33.0,39.0,44.4,48.6,53.4,58.8,64.2,70.2,76.2,81.6,87.0,94.2]
def R(t):
    for k in range(len(OLD)-1):
        if OLD[k] <= t < OLD[k+1]: return NEW[k] + (t-OLD[k])
    return t + NEW[-1]-OLD[-1]
N = int(SR * DUR)
t_all = np.arange(N) / SR
BEAT = 0.6
rng = np.random.default_rng(7)

def buf(): return np.zeros((N, 2))
def idx(t): return int(round(t * SR))

def add(dst, sig, t0, pan=0.0, gain=1.0):
    i = idx(t0)
    if i >= N: return
    sig = sig[: N - i] * gain
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    if sig.ndim == 1:
        dst[i:i + len(sig), 0] += sig * l * 1.414
        dst[i:i + len(sig), 1] += sig * r * 1.414
    else:
        dst[i:i + len(sig)] += sig

def env(n, a, d, s=0.0, r=0.0, sus=None):
    """ADSR-ish envelope in samples-based seconds."""
    a, d, r = int(a * SR), int(d * SR), int(r * SR)
    e = np.zeros(n)
    k = 0
    if a: e[:min(a, n)] = np.linspace(0, 1, a)[:min(a, n)]; k = a
    if k < n and d:
        m = min(d, n - k); e[k:k + m] = np.linspace(1, s, d)[:m]; k += m
    if k < n:
        e[k:] = s
    if r and n > r:
        e[-r:] *= np.linspace(1, 0, r)
    return e

def lowpass(x, fc):
    """One-pole lowpass; fc may be an array (sweep)."""
    fc = np.broadcast_to(np.asarray(fc, float), x.shape[:1]).astype(float)
    a = 1 - np.exp(-2 * np.pi * fc / SR)
    y = np.zeros_like(x); z = 0.0 if x.ndim == 1 else np.zeros(x.shape[1])
    for i in range(len(x)):
        z = z + a[i] * (x[i] - z); y[i] = z
    return y

def lp_fast(x, fc, passes=2):
    a = 1 - np.exp(-2 * np.pi * fc / SR)
    from scipy.signal import lfilter
    y = x
    for _ in range(passes):
        y = lfilter([a], [1, -(1 - a)], y, axis=0)
    return y

def hp_fast(x, fc):
    return x - lp_fast(x, fc, 1)

def saw(f, n, phase=0):
    ph = (np.cumsum(np.broadcast_to(f, (n,))) / SR + phase) % 1.0
    return 2 * ph - 1

def sine(f, n, phase=0):
    return np.sin(2 * np.pi * (np.cumsum(np.broadcast_to(np.asarray(f, float), (n,))) / SR) + phase)

def note(m): return 440.0 * 2 ** ((m - 69) / 12)

# ---------------- MUSIC ----------------
music = buf()
# Chord progression (A minor colour, premium/calm): Am9 – Fmaj7 – Cmaj7 – G6, 4 bars each (bar = 2.4 s)
BAR = 4 * BEAT
prog = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [48, 55, 59, 64, 67], [55, 59, 62, 64, 67]]

def pad_chord(notes, length, cutoff, gain):
    n = int(length * SR)
    s = np.zeros((n, 2))
    for k, m in enumerate(notes):
        for det, ch in ((-0.11, 0), (0.11, 1)):
            f = note(m) * 2 ** (det / 12)
            s[:, ch] += saw(f, n, rng.random()) * 0.18
    s = lp_fast(s, cutoff)
    e = env(n, min(0.9, length * 0.4), 0.0, 1.0, min(1.0, length * 0.4))[:, None]
    return s * e * gain

# Pads: 0–6 s atmospheric (dark, slow filter opening), then through the whole film
t = 0.0
while t < S16:
    ci = int(t / BAR) % 4
    cutoff = 400 + 1600 * min(1, t / DROP) if t < DROP else (1400 if t < MOM else (2000 if t < LIFT else 2600))
    g = 0.16 if t < DROP else 0.32
    add(music, pad_chord(prog[ci], BAR + 0.4, cutoff, g), t)
    t += BAR
# Final resolution chord 54–60 (Am add9 voiced wide), long tail
add(music, pad_chord([45, 57, 64, 71, 76], DUR - S16, 1800, 0.42), S16)

# Sub bass from the drop
def bass_note(m, length):
    n = int(length * SR)
    s = sine(note(m - 12), n) * 0.9 + sine(note(m - 12) * 2, n) * 0.15
    return s * env(n, 0.01, 0.0, 1.0, 0.06)
roots = [45, 41, 36, 43]
for b in range(int((S16 - DROP) / BEAT)):
    tb = DROP + b * BEAT
    ci = int(tb / BAR) % 4
    # sidechain-ish: eighth notes with gap
    add(music, bass_note(roots[ci], BEAT * 0.92), tb, gain=0.34)

# Kick
def kick():
    n = int(0.45 * SR); tt = np.arange(n) / SR
    f = 42 + 120 * np.exp(-tt * 35)
    return sine(f, n) * np.exp(-tt * 7.5) * 1.0 + rng.normal(0, 1, n) * np.exp(-tt * 300) * 0.15
K = kick()
def kick_on(tb):
    if DROP <= tb < MOM: return int(round((tb - DROP) / BEAT)) % 2 == 0
    if MOM <= tb < S16: return True                                       # four-on-the-floor
    return False
for b in range(int(DUR / BEAT) + 1):
    tb = b * BEAT
    if kick_on(tb): add(music, K, tb, gain=0.55)

# Hats (filtered noise ticks) from 13 s, 16ths from 29 s
def hat(len_s=0.05, g=1.0):
    n = int(len_s * SR); x = rng.normal(0, 1, n)
    x = hp_fast(x, 7000)
    return x * np.exp(-np.arange(n) / SR * 90) * g
for b in range(int(DUR / (BEAT / 4))):
    tb = b * BEAT / 4
    if 22.2 <= tb < MOM and b % 4 == 2: add(music, hat(), tb, pan=0.3, gain=0.12)
    if MOM <= tb < S16: add(music, hat(0.04), tb, pan=(0.35 if b % 2 else -0.35), gain=0.09 if b % 4 else 0.14)

# Clap/snare on 2 & 4 from 29 s
def clap():
    n = int(0.25 * SR); x = rng.normal(0, 1, n); x = lp_fast(hp_fast(x, 900), 5000, 1)
    e = np.exp(-np.arange(n) / SR * 22); return x * e
for b in range(int(DUR / BEAT)):
    tb = b * BEAT
    if MOM <= tb < S16 and b % 2 == 1: add(music, clap(), tb, gain=0.16)

# Pluck arpeggio 29–54 s (momentum) — 16th notes over chord tones
def pluck(m, g=1.0):
    n = int(0.35 * SR); tt = np.arange(n) / SR
    s = saw(note(m), n) * 0.6 + sine(note(m) * 2, n) * 0.25
    s = lp_fast(s, 3200, 1)
    return s * np.exp(-tt * 11) * g
for b in range(int((S16 - MOM) / (BEAT / 2))):
    tb = MOM + b * BEAT / 2
    ci = int(tb / BAR) % 4
    chord = prog[ci]
    m = chord[[0, 2, 4, 2, 1, 3, 4, 3][b % 8]] + 12
    add(music, pluck(m, 0.13 if tb < LIFT else 0.17), tb, pan=0.4 * np.sin(b * 0.7))

# Riser 3.0 → 6.0 and impact at 6.0
n = idx(3.0); x = rng.normal(0, 1, (n, 2))
sweep = np.linspace(200, 1500, n) ** 1.0
x = lowpass(x, sweep) * np.linspace(0, 1, n)[:, None] ** 2
add(music, x, DROP - 3.0, gain=0.08)
def impact():
    n = int(2.5 * SR); tt = np.arange(n) / SR
    boom = sine(38 + 60 * np.exp(-tt * 8), n) * np.exp(-tt * 2.2)
    air = lp_fast(rng.normal(0, 1, n), 500) * np.exp(-tt * 5)
    return boom * 1.0 + air * 0.6
add(music, impact(), DROP, gain=0.6)
# lift into summary at 45 and 49
for tt0 in (LIFT - 0.6, S15 - 0.6):
    n = idx(0.6); x = rng.normal(0, 1, n); x = hp_fast(x, 2000) * np.linspace(0, 1, n) ** 3
    add(music, x, tt0, gain=0.18)

# Sonic brand signature at 55.2: three rising bell tones (A – E – A) + soft wheel "ring" shimmer
def bell(m, length=2.8):
    n = int(length * SR); tt = np.arange(n) / SR; f = note(m)
    s = sine(f, n) + 0.5 * sine(f * 2.01, n) * np.exp(-tt * 3) + 0.25 * sine(f * 3.98, n) * np.exp(-tt * 6)
    return s * np.exp(-tt * 1.6) * env(n, 0.005, 0, 1, 0.4)
add(music, bell(69), S16+1.2, pan=-0.2, gain=0.22)
add(music, bell(76), S16+1.5, pan=0.2, gain=0.20)
add(music, bell(81, 4.0), S16+1.9, gain=0.24)

# Music master fade at the very end
fade = np.ones(N); fade[idx(DUR-1.4):] = np.linspace(1, 0, N - idx(DUR-1.4)) ** 1.5
if CUT: fade[idx(12.6):] = 0; fade[idx(12.6)-1:idx(13.4)] = np.linspace(1,0,idx(13.4)-idx(12.6)+1)
music *= fade[:, None]

# ---------------- SFX ----------------
def addS(dst, sig, t0, **kw): add(dst, sig, R(t0), **kw)
sfx = buf()
def whoosh(length, f0, f1, g=1.0):
    n = int(length * SR); x = rng.normal(0, 1, n)
    fc = np.geomspace(min(f0, 300), min(f1, 900), n)
    y = lowpass(lowpass(x, fc), fc)
    e = np.sin(np.linspace(0, np.pi, n)) ** 3
    return y * e * g * 0.25
def blip(f, length=0.06, g=1.0):
    n = int(length * SR); tt = np.arange(n) / SR
    return (sine(f, n) * 0.8 + sine(f * 2, n) * 0.2) * np.exp(-tt * 60) * env(n, 0.002, 0, 1, 0.01) * g
def click(g=1.0):
    n = int(0.03 * SR); x = rng.normal(0, 1, n); x = hp_fast(x, 2500)
    return x * np.exp(-np.arange(n) / SR * 250) * g
def hum(length, f0, f1, g=1.0):
    n = int(length * SR); f = np.linspace(f0, f1, n)
    s = sine(f, n) * 0.6 + sine(f * 2, n) * 0.25 + sine(f * 3, n) * 0.1
    return s * env(n, 0.25, 0, 1, 0.35) * g

# 0–1.3 ring roll: panned whoosh L→C, plus tonal ring
w = whoosh(1.4, 200, 2500, 1.0)
for k in range(len(w) // 2400):
    pass
addS(sfx, w, 0.0, pan=-0.6, gain=0.3)
addS(sfx, hum(1.6, 180, 240, 0.25), 0.1, pan=-0.3)
# 1.3 settle "tink"
addS(sfx, blip(1760, 0.6, 0.25), 1.3)
# 3.0 zoom into ring: reverse whoosh
addS(sfx, whoosh(0.45, 400, 6000, 0.6), 2.7)
# 3.1 match cut flash + headlight flicker zaps 3.25–3.5, power-on 3.6
addS(sfx, click(0.6), 3.1)
for k in range(4): addS(sfx, click(0.35), 3.7 + k * 0.07, pan=0.1 * k)
addS(sfx, hum(2.4, 110, 118, 0.18), 4.0)
addS(sfx, blip(2200, 0.8, 0.12), 4.05)
# 6.0 reveal: light sweep whoosh 7.6
addS(sfx, whoosh(1.2, 500, 5000, 0.35), 7.5, pan=-0.4)
# scene-change whooshes (soft)
for tt0, p in [(10.15, 0.4), (13.15, -0.4), (16.15, 0.3), (23.05, -0.3), (26.05, 0.3), (27.45, -0.2), (29.05, 0.3), (41.0, 0.2), (45.0, -0.3)]:
    addS(sfx, whoosh(0.5, 600, 4000, 0.22), tt0 - 0.2, pan=p)
# 13.4 headlight beam: airy swell
addS(sfx, whoosh(1.5, 800, 2500, 0.22), 13.4)
# 16.5–18.0 dashboard: UI ticks following the speed count-up
for k in range(18): addS(sfx, blip(1800 + k * 40, 0.04, 0.12), 16.55 + k * 0.08, pan=0.2)
addS(sfx, blip(2600, 0.25, 0.15), 18.05)
# 18.95 orange wipe
# battery cells: 7 rising blips (cells light one by one) — mapped from old 20.0+k*0.22 → new ~19.75+k*0.21
for k in range(7): addS(sfx, blip(note(69 + [0, 3, 5, 7, 10, 12, 15][k]), 0.12, 0.18), 19.75 + k * 0.21, pan=-0.5 + k * 0.15)
addS(sfx, hum(1.8, 55, 60, 0.2), 21.2)
# 23.2 hub motor: electric whine (quiet, rising)
addS(sfx, hum(2.8, 220, 420, 0.12), 23.3)
addS(sfx, hum(2.8, 440, 840, 0.04), 23.3)
# 26.2 brake: soft squeeze + descending whine (deceleration)
addS(sfx, whoosh(0.35, 3000, 800, 0.25), 26.6)
addS(sfx, hum(1.4, 520, 180, 0.12), 26.7)
# 27.6 regen: energy flowing back — rising sparkle
for k in range(10): addS(sfx, blip(2400 + 120 * k, 0.05, 0.08), 27.7 + k * 0.12, pan=0.6 - k * 0.12)
# 29.3 X-ray scan sweep (helmet)
addS(sfx, hum(1.6, 900, 1300, 0.07), 29.4)
addS(sfx, whoosh(1.4, 1500, 6000, 0.15), 29.4)
# 33.0 light-streak whip, acceleration whine + counter ticks
addS(sfx, hum(2.6, 180, 900, 0.16), 33.3)
addS(sfx, whoosh(2.4, 300, 3000, 0.22), 33.4, pan=0.5)
for k in range(12): addS(sfx, blip(1500 + 60 * k, 0.03, 0.09), 33.6 + k * 0.11)
# 37.0 whip into charging; 37.4 plug connect clunk; charging rise; 39.4 full "ding"
addS(sfx, click(0.7), 37.35); addS(sfx, blip(180, 0.12, 0.4), 37.36)
addS(sfx, hum(1.9, 300, 600, 0.10), 37.8)
for k in range(5): addS(sfx, blip(note(72 + 2 * k), 0.08, 0.12), 37.9 + k * 0.36)
addS(sfx, bell(84, 1.2) * 0.5, 39.6)
# 41.0 phone: screen on, taps, lock, pin drop
addS(sfx, blip(2000, 0.08, 0.15), 41.35)
addS(sfx, click(0.35), 42.9); addS(sfx, blip(1300, 0.06, 0.15), 42.92)   # lock toggle
addS(sfx, blip(900, 0.18, 0.2), 43.55); addS(sfx, blip(1350, 0.18, 0.15), 43.65)  # pin drop
# 45.3 leaf badge draws: airy shimmer + leaves rustle
addS(sfx, whoosh(1.3, 2500, 9000, 0.12), 45.3)
n = idx(3.5); x = hp_fast(rng.normal(0, 1, (n, 2)), 3000) * (0.5 + 0.5 * np.sin(np.linspace(0, 20, n)))[:, None] ** 2
addS(sfx, x * env(n, 0.8, 0, 1, 1.0)[:, None], 45.2, gain=0.035)
# 49.0 cards: four soft thumps on the beat + number ticks
for k in range(4):
    tk = 49.5 + k * 0.3
    addS(sfx, kick()[:idx(0.2)] * 0.5, tk); addS(sfx, blip(note(76 + k * 2), 0.1, 0.12), tk + 0.02, pan=-0.45 + 0.3 * k)
for k in range(14): addS(sfx, blip(2200, 0.025, 0.07), 49.9 + k * 0.1)
# 54.0 end card: logo rise whoosh
addS(sfx, whoosh(0.9, 300, 3000, 0.3), 54.9)

# ---------------- MIX / WRITE ----------------
if CUT: sfx *= fade[:, None]
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
# headroom before loudness normalisation
mpk = np.abs(music).max(); spk = np.abs(sfx).max()
music_n = music / mpk * 0.5
sfx_n = sfx / max(spk, 1e-9) * 0.45
pre='cut-' if CUT else 'kiro-'
write(pre+'music.wav', music_n)
write(pre+'sfx.wav', sfx_n)
write(pre+'mix-raw.wav', music_n * 0.9 + sfx_n * 0.8)
print('ok', mpk, spk)
