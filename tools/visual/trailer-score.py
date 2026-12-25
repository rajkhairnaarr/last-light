"""The sound of the trailer, made from nothing: python3 trailer-score.py hits.json out.wav. Drone, heartbeat, riser, a blow on every cut, and silence where the picture is black."""
import json, sys, wave
import numpy as np
SR = 48000; info = json.load(open(sys.argv[1])); L = info['length']; hits = info['hits']; N = int(L * SR); t = np.arange(N) / SR; rng = np.random.default_rng(7)
out = np.zeros((N, 2)); env = lambda n, a, d: np.minimum(np.arange(n) / SR / a, 1) * np.exp(-np.maximum(np.arange(n) / SR - a, 0) / d)
def put(x, at, gain=1.0, pan=0.0):
    i = int(at * SR); x = x[:max(0, N - i)]; out[i:i + len(x), 0] += x * gain * (1 - pan); out[i:i + len(x), 1] += x * gain * (1 + pan)
def low(x, hz):
    f = np.fft.rfft(x); w = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(f / (1 + (w / hz) ** 4), len(x))
def high(x, hz): return x - low(x, hz)
def boom(sec=2.6, f0=88, f1=31):
    n = int(sec * SR); k = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-k * 9); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .003, sec / 3.4)
    return np.tanh(2.2 * x) * .8 + low(rng.standard_normal(n), 260) * env(n, .002, .12) * 2.2
def slash(sec=.5):
    n = int(sec * SR); return high(rng.standard_normal(n), 2600) * np.sin(np.pi * np.minimum(np.arange(n) / SR / .16, 1)) ** 2 * env(n, .03, .07) * .5
def braam(sec=2.2, f=41.2):
    n = int(sec * SR); k = np.arange(n) / SR; x = sum(np.sign(np.sin(2 * np.pi * f * m * (1 + d) * k)) / m for m in (1, 2, 3) for d in (-.004, 0, .005)); return low(x, 420) * env(n, .03, sec / 3) * .22
def heart(gain=1.0):
    n = int(.5 * SR); k = np.arange(n) / SR; x = np.sin(2 * np.pi * (46 + 28 * np.exp(-k * 40)) * k) * np.exp(-k * 13); y = np.zeros(n); y += x; j = int(.17 * SR); y[j:] += .7 * x[:-j]; return y * gain
blacks = [h[0] for h in hits if h[1] == 'black']; ends = [hits[i + 1][0] for i, h in enumerate(hits) if h[1] == 'black']
go, stop, hope, title = ends[1], blacks[2], ends[2], ends[3]
# Dread: a low drone that tightens until the first silence.
d = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((36.7, 0), (36.95, 1), (55.1, 2), (73.6, .5))) * .11 + low(rng.standard_normal(N), 170) * .55
grow = np.clip(t / 1.5, 0, 1) * (0.5 + 0.5 * np.clip(t / blacks[1], 0, 1)) * (t < blacks[1]); out += (d * grow)[:, None] * .75
at, gap = .9, 1.05
while at < blacks[1] - .15: put(heart(.8), at); at += gap; gap = max(.42, gap * .90)
for x, w in hits:
    if w in ('machines', 'eyes', 'god') and x < blacks[1]: put(braam(), x, .75 if w != 'eyes' else 1.0)
def riser(a, b, gain):
    n = int((b - a) * SR); k = np.linspace(0, 1, n); x = high(rng.standard_normal(n), 700) * k ** 3 * .28 + np.sin(2 * np.pi * np.cumsum(140 * 2 ** (k * 2.6)) / SR) * k ** 2.5 * .16; put(x, a, gain)
riser(blacks[1] - 2.0, blacks[1], .9)
# Violence: everything lands on the cuts, over a pulse that doubles.
put(boom(3), go, 1.1); put(braam(2.6), go, 1.2)
beat = go; step = .30
while beat < stop: put(low(rng.standard_normal(int(.09 * SR)), 900) * env(int(.09 * SR), .002, .03) * 1.6 + np.pad(heart(.5)[:int(.09 * SR)], 0), beat, .55); beat += step if beat < stop - 1.9 else step / 2
n0 = int((stop - go) * SR); k = np.arange(n0) / SR; bass = low(np.sign(np.sin(2 * np.pi * 41.2 * k)) + np.sign(np.sin(2 * np.pi * 41.5 * k)), 190) * .20 * (.6 + .4 * np.sign(np.sin(2 * np.pi * k / .30))); put(bass, go)
for i, (x, w) in enumerate(hits):
    if go < x < stop:
        short = hits[i + 1][0] - x < .3; put(boom(.9 if short else 1.6), x, .55 if short else .85)
        if w in ('sword', 'deck', 'shore'): put(slash(), x + .12, .8, .3 * (-1) ** i)
riser(stop - 2.6, stop, 1.2)
# Hope: one held chord, breathing in, no beat but a heart.
n = int((title - hope + .1) * SR); k = np.arange(n) / SR; chord = sum(np.sin(2 * np.pi * f * k * (1 + v)) / (1 + .5 * j) for j, f in enumerate((146.8, 220, 293.7, 440)) for v in (-.0015, .0012)); put(chord * np.clip(k / 1.6, 0, 1) * np.clip((n / SR - k) / .25, 0, 1) * .085, hope)
put(heart(.7), hope + .3); put(heart(.7), hope + 1.6)
put(boom(4.2, 96, 27), title, 1.35); put(braam(4, 36.7), title, 1.5)
# A room around it, but black stays black.
wet = np.zeros_like(out)
for s, g in ((.031, .30), (.047, .26), (.071, .20), (.113, .15), (.181, .10)): j = int(s * SR); wet[j:] += out[:-j][:, ::-1] * g
out += wet
for a, b in zip(blacks, ends):
    if b - a > .5: i, j = int(a * SR), int(b * SR); f = int(.05 * SR); out[i:i + f] *= np.linspace(1, 0, f)[:, None]; out[i + f:j] = 0
out *= np.clip((L - t) / .9, 0, 1)[:, None]; out = np.tanh(out * 1.15); out *= .89 / np.abs(out).max()
with wave.open(sys.argv[2], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('score', round(L, 1), 's')
