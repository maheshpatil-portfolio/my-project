# Original soundtrack + SFX for the KIRO ONE film, synthesised from scratch (no samples).
# 100 BPM (beat = 0.6 s) so the drop lands exactly on 6.0 s. Outputs 48 kHz stereo WAV stems.
import numpy as np, wave, os
CUT=os.environ.get('CUT')=='1'

SR = 48000
DUR = 101.85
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


# ---------------- MUSIC (dark, warm, ~96 BPM, like the reference) ----------------
BEAT = 0.625; BAR = 4 * BEAT
DROP, B2, LIFT, END = 5.7, 52.8, 85.45, 94.65
music = buf()
prog = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [48, 55, 59, 64, 67], [55, 59, 62, 64, 67]]
def pad_chord(notes, length, cutoff, gain):
    n = int(length * SR); s = np.zeros((n, 2))
    for m in notes:
        for det, ch in ((-0.09, 0), (0.09, 1)):
            s[:, ch] += saw(note(m) * 2 ** (det / 12), n, rng.random()) * 0.18
    s = lp_fast(s, cutoff)
    e = env(n, min(1.2, length * 0.4), 0.0, 1.0, min(1.2, length * 0.4))[:, None]
    return s * e * gain
# intro pad 0..DROP: very dark, opening slowly
add(music, pad_chord(prog[0], DROP + 0.6, 800, 0.35), 0.0)
t = DROP
while t < END:
    ci = int((t - DROP) / BAR) % 4
    cut = 1500 if t < B2 else (1900 if t < LIFT else 2300)
    add(music, pad_chord(prog[ci], BAR + 0.5, cut, 0.8), t); t += BAR
add(music, pad_chord([45, 57, 64, 71, 76], DUR - END + 0.2, 1600, 0.6), END)
# sub bass: long notes, sidechain-like pumping on the beat
roots = [45, 41, 36, 43]
for b in range(int((END - DROP) / BEAT)):
    tb = DROP + b * BEAT; ci = int((tb - DROP) / BAR) % 4
    n = int(BEAT * 0.95 * SR); tt = np.arange(n) / SR
    f = note(roots[ci] - 12)
    x = np.tanh(1.6 * (sine(f, n) + 0.25 * sine(2 * f, n))) * env(n, 0.06, 0, 1, 0.08)
    add(music, x, tb, gain=0.14)
# deep kick (no click), half-time until B2, every beat after
def kick():
    n = int(0.55 * SR); tt = np.arange(n) / SR
    return sine(38 + 70 * np.exp(-tt * 28), n) * np.exp(-tt * 6.0)
K = kick()
for b in range(int((END - DROP) / BEAT) + 1):
    tb = DROP + b * BEAT
    if tb < B2 and b % 2: continue
    add(music, K, tb, gain=0.26)
# soft low percussion (muted tom) on 2 & 4 from B2, filtered shaker-ish texture very low
def tom():
    n = int(0.3 * SR); tt = np.arange(n) / SR
    return (sine(110 * np.exp(-tt * 3), n) * 0.7 + lp_fast(rng.normal(0, 1, n), 900, 1) * 0.3) * np.exp(-tt * 14)
for b in range(int((END - B2) / BEAT)):
    tb = B2 + b * BEAT
    if b % 2: add(music, tom(), tb, gain=0.22)
    tk = tb + BEAT / 2
    n = int(0.06 * SR); x = lp_fast(rng.normal(0, 1, n), 2200, 2) * np.exp(-np.arange(n) / SR * 70)
    add(music, x, tk, pan=0.3 if b % 2 else -0.3, gain=0.06)
# warm pluck arpeggio from B2 (low-passed)
def pluck(m, g):
    n = int(0.45 * SR); tt = np.arange(n) / SR
    s_ = lp_fast(saw(note(m), n) * 0.5 + sine(note(m), n) * 0.5, 1400, 2)
    return s_ * np.exp(-tt * 7) * g
for b in range(int((END - B2) / (BEAT / 2))):
    tb = B2 + b * BEAT / 2; ci = int((tb - DROP) / BAR) % 4
    add(music, pluck(prog[ci][[0, 2, 4, 2, 1, 3, 4, 3][b % 8]], 0.22 if tb < LIFT else 0.28), tb, pan=0.35 * np.sin(b * 0.7))
# low riser into the drop + impact
n = idx(3.0); x = lowpass(rng.normal(0, 1, (n, 2)), np.linspace(120, 700, n)) * np.linspace(0, 1, n)[:, None] ** 2
add(music, x, DROP - 3.0, gain=0.10)
def impact():
    n = int(3.0 * SR); tt = np.arange(n) / SR
    return sine(34 + 50 * np.exp(-tt * 7), n) * np.exp(-tt * 1.8) + lp_fast(rng.normal(0, 1, n), 300) * np.exp(-tt * 5) * 0.4
add(music, impact(), DROP, gain=0.45)
add(music, impact() * 0.6, B2, gain=0.5)
add(music, impact() * 0.6, END, gain=0.55)
# sonic signature: three soft, low-passed bell tones on the logo
def bell(m, length=3.0):
    n = int(length * SR); tt = np.arange(n) / SR; f = note(m)
    s_ = sine(f, n) + 0.4 * sine(f * 2.01, n) * np.exp(-tt * 3)
    return lp_fast(s_, 2500, 1) * np.exp(-tt * 1.3) * env(n, 0.01, 0, 1, 0.5)
add(music, bell(69), END + 1.2, pan=-0.2, gain=0.20)
add(music, bell(76), END + 1.55, pan=0.2, gain=0.18)
add(music, bell(81, 4.5), END + 1.95, gain=0.22)
fade = np.ones(N); fade[idx(DUR - 1.6):] = np.linspace(1, 0, N - idx(DUR - 1.6)) ** 1.5
music *= fade[:, None]

# ---------------- SFX (soft, low, sparse) ----------------
sfx = buf()
def swell(length, f0, f1, g=1.0):
    n = int(length * SR); y = lowpass(lowpass(rng.normal(0, 1, n), np.geomspace(f0, f1, n)), np.geomspace(f0, f1, n))
    return y * np.sin(np.linspace(0, np.pi, n)) ** 2 * g
def blip(f, length=0.08, g=1.0):
    n = int(length * SR); tt = np.arange(n) / SR
    return lp_fast(sine(f, n), 3000, 1) * np.exp(-tt * 40) * env(n, 0.004, 0, 1, 0.02) * g
def hum(length, f0, f1, g=1.0):
    n = int(length * SR); f = np.linspace(f0, f1, n)
    return (sine(f, n) * 0.7 + sine(2 * f, n) * 0.2) * env(n, 0.3, 0, 1, 0.4) * g
def click(g=1.0):
    n = int(0.04 * SR); return lp_fast(rng.normal(0, 1, n), 2500, 1) * np.exp(-np.arange(n) / SR * 120) * g
add(sfx, swell(1.6, 150, 600, 0.5), 0.1, pan=-0.5)          # ring sparks
add(sfx, swell(1.8, 120, 500, 0.5), 2.2)                     # swirl
add(sfx, hum(2.0, 120, 128, 0.18), 3.6); add(sfx, blip(880, 0.6, 0.15), 3.7)  # headlight on
add(sfx, swell(1.4, 150, 600, 0.35), 11.8, pan=0.3)          # arcs
add(sfx, swell(2.0, 200, 700, 0.35), 16.3)                   # beam
for k in range(10): add(sfx, blip(700 + 30 * k, 0.05, 0.10), 19.6 + k * 0.12, pan=0.2)   # dashboard ticks
add(sfx, blip(1046, 0.4, 0.12), 24.8)
add(sfx, hum(3.0, 55, 60, 0.25), 26.8)                       # battery hum
for k in range(6): add(sfx, blip(note(57 + [0, 3, 5, 7, 10, 12][k]), 0.14, 0.16), 31.0 + k * 0.18, pan=-0.4 + k * 0.16)
add(sfx, hum(2.8, 160, 260, 0.12), 33.8)                     # motor
add(sfx, hum(3.0, 200, 320, 0.12), 36.8)
add(sfx, hum(1.6, 300, 110, 0.12), 40.6)                     # braking decel
for k in range(8): add(sfx, blip(900 + 60 * k, 0.06, 0.07), 44.6 + k * 0.14, pan=0.5 - k * 0.12)  # regen
add(sfx, hum(1.4, 300, 420, 0.07), 48.0)
add(sfx, hum(2.2, 400, 520, 0.06), 50.3); add(sfx, swell(2.2, 300, 900, 0.18), 50.3)       # x-ray scan
add(sfx, hum(4.0, 120, 420, 0.14), 58.6); add(sfx, swell(3.0, 200, 900, 0.25), 59.0, pan=0.5)  # acceleration
for k in range(8): add(sfx, blip(800 + 40 * k, 0.04, 0.07), 63.8 + k * 0.12)
add(sfx, click(0.5), 70.35); add(sfx, blip(160, 0.14, 0.35), 70.36)                        # plug
for k in range(5): add(sfx, blip(note(64 + 2 * k), 0.10, 0.10), 71.0 + k * 0.45)
add(sfx, blip(1200, 0.08, 0.12), 74.4)                                                     # phone on
add(sfx, click(0.35), 76.6); add(sfx, blip(900, 0.07, 0.14), 76.62)                        # lock
add(sfx, blip(660, 0.2, 0.16), 78.15); add(sfx, blip(990, 0.2, 0.12), 78.25)               # pin
add(sfx, swell(2.0, 400, 1500, 0.10), 80.3)                                                # leaves
for k in range(4): add(sfx, K[:idx(0.25)] * 0.4, 89.9 + k * 0.25); add(sfx, blip(note(69 + 2 * k), 0.1, 0.10), 89.92 + k * 0.25)
add(sfx, swell(1.0, 150, 700, 0.3), 95.6)                                                  # logo

# ---------------- MIX ----------------
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(name, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
mus = lp_fast(music, 6500, 1); sf = lp_fast(sfx, 7000, 1)
mus = mus / np.abs(mus).max() * 0.5; sf = sf / np.abs(sf).max() * 0.42
write('k4-music.wav', mus); write('k4-sfx.wav', sf); write('k4-mix-raw.wav', mus * 0.95 + sf * 0.7)
print('ok')
