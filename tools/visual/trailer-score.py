"""The sound of the trailer, made from nothing: python3 trailer-score.py hits.json out.wav (48 kHz, 24 bit stereo).
hits.json: {length, hits: [[seconds, take or 'black'], ...], cues?: [[seconds, kind, strength?], ...]}. Without cues they are read off the cuts.
Cue kinds: boom braam tick sword slash robot thunder heart title (a blow at that time; strength 1 is normal); riser (ENDS at that time);
silence (all cuts out until the next cue, only the hall rings; riser and stop do not end it); choir (swells until silence or title);
pulse (strength = bpm; drums and strings until stop, title or the next pulse); stop; wind (strength = storm level 0..1, held until the next)."""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, lfilter, fftconvolve
from scipy.ndimage import minimum_filter1d, uniform_filter1d

SR = 48000
info = json.load(open(sys.argv[1])); L = float(info['length']); hits = info['hits']; N = int(round(L * SR))
rng = np.random.default_rng(7)

# ---------- the cue list ----------
def derive():
    """Cues from the cut: dread, the drop, violence on the beat, one held light, the title."""
    ends = [hits[i + 1][0] if i + 1 < len(hits) else L for i in range(len(hits))]
    shots = [(a, b, w) for (a, w), b in zip(hits, ends)]
    blacks = [(a, b) for a, b, w in shots if w == 'black']
    title = next((a for a, b, w in shots if w == 'title'), shots[-1][0])
    hope = next((a for a, b, w in shots if w == 'hand'), max(title - 3, 0))
    long = [(a, b) for a, b in blacks if b - a >= .5 and b < hope]
    go = long[0][1] if long else L * .25
    stop = max([a for a, b in blacks if a < hope] or [hope])
    c = [[0, 'wind', .7], [0, 'thunder', .6], [stop, 'stop'], [title, 'title']]
    c += [[a, 'silence'] for a, b in blacks]
    at, gap = .8, 1.15
    while at < go - 1.2: c.append([at, 'heart', .8]); at += gap; gap = max(.55, gap * .9)
    if stop > go:
        c += [[go + k * (stop - go), 'pulse', bpm] for k, bpm in ((0, 112), (.45, 126), (.75, 140))]
        c += [[go - .75 if long else go, 'riser', .8], [stop, 'riser', 1.2], [go, 'braam', 1.1], [go, 'boom', 1.1]]
    for a, b, w in shots:
        if w in ('black', 'title') or a >= title: continue
        if a < go:
            if w in ('machines', 'god'): c.append([a, 'braam', .8])
            if w == 'eyes': c += [[a, 'robot', .8], [a, 'tick']]
        elif a < stop:
            if b - a < .3: c.append([a, 'slash', .7]); continue
            kind = {'sword': 'sword', 'machines': 'robot', 'army': 'robot', 'eyes': 'robot', 'god': 'braam', 'face': 'braam', 'fingers': 'braam'}.get(w, 'slash')
            c.append([a, kind, .85])
            if a > go: c.append([a, 'boom', .7])
    c += [[hope, 'choir'], [hope, 'wind', .35], [hope + .4, 'heart', .7], [hope + 1.7, 'heart', .6]]
    return c

cues = sorted(([float(q[0]), q[1], float(q[2]) if len(q) > 2 else None] for q in (info.get('cues') or derive())), key=lambda q: q[0])
sounding = [t for t, k, _ in cues if k not in ('silence', 'riser', 'stop')]
quiet = [(t, next((u for u in sounding if u > t + .002), L)) for t, k, _ in cues if k == 'silence']
silent = lambda t: any(a + .002 < t < b - .002 for a, b in quiet)
after_silence = lambda a, b: max([a] + [e for s, e in quiet if s < b - .002 and e > a])
titles = [t for t, k, _ in cues if k == 'title']

# ---------- tools ----------
T = lambda n: np.arange(n) / SR
noise = lambda n: rng.standard_normal(n)
def filt(x, hz, kind='low', order=2): return sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x, axis=0)
def env(n, a, d):
    k = T(n); return np.minimum(k / a, 1) * np.exp(-np.maximum(k - a, 0) / d)
def fade(x, a=.002, r=.02):
    i, j = min(len(x), int(a * SR)), min(len(x), int(r * SR)); g = np.ones(len(x)); g[:i] *= np.linspace(0, 1, i); g[len(x) - j:] *= np.linspace(1, 0, j)
    return x * (g if x.ndim == 1 else g[:, None])
def saw(f, n, ph=None):
    """A saw without the harsh aliasing (polyBLEP)."""
    dt = np.broadcast_to(f, n) / SR; p = (np.cumsum(dt) + (rng.random() if ph is None else ph)) % 1; x = 2 * p - 1
    m = p < dt; u = p[m] / dt[m]; x[m] -= u + u - u * u - 1
    m = p > 1 - dt; u = (p[m] - 1) / dt[m]; x[m] -= u * u + u + u + 1
    return x
def sine(f, n): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, n)) / SR)
def wob(n, rate):
    """Slow random movement, about -1..1."""
    m = int(n / SR * rate) + 3; return np.interp(T(n) * rate, np.arange(m), rng.uniform(-1, 1, m))
def band(x, lo, hi, order=2): return filt(x, [lo, hi], 'bandpass', order)
def sweep(x, hz):
    """A moving band: crossfade between fixed bands, so it stays fast."""
    mids = 180 * 2.0 ** np.arange(6); pos = np.clip(np.log2(hz / 180), 0, 5)
    return sum(band(x, m / 1.5, m * 1.5) * np.clip(1 - np.abs(pos - i), 0, 1) for i, m in enumerate(mids))
def stereo(make): return np.stack([make(0), make(1)], 1)

dry = np.zeros((N, 2)); send = np.zeros((N, 2))
def put(x, at, gain=1.0, pan=0.0, wet=.2):
    """Lay a sound in; a silence that starts after it cuts it off."""
    if at >= L or silent(at): return
    end = min([s for s, _ in quiet if s > at + .002] + [L])
    i = int(round(at * SR)); skip = max(0, -i); i = max(i, 0); x = x[skip:]; n = min(len(x), int(round(end * SR)) - i)
    if n <= 0: return
    x = fade(x[:n], .001, .006 if n < len(x) else .02)
    if x.ndim == 1: x = np.stack([x, x], 1)
    y = x * gain * np.array([min(1, 1 - pan), min(1, 1 + pan)])
    dry[i:i + n] += y; send[i:i + n] += y * wet

# ---------- instruments ----------
def membrane(f, sec=1.4):
    n = int(sec * SR); k = T(n); bend = 1 + .55 * np.exp(-k * 28)
    x = sum(a * sine(f * r * bend, n) * np.exp(-k / (sec * d)) for r, a, d in ((1, 1, .26), (1.59, .6, .16), (2.14, .42, .11), (2.65, .3, .08), (3.6, .2, .05)))
    skin = band(noise(n), 180, 2600) * np.exp(-k / .028) * 1.5 + band(noise(n), 1500, 5000) * np.exp(-k / .006) * .8
    return np.tanh(1.5 * (x * .7 + skin)) * fade(np.ones(n), .001, .1)
def taiko():
    """Four drummers, never quite together."""
    n = int(1.5 * SR); y = np.zeros((n, 2))
    for j, f in enumerate((58, 71, 83, 97)):
        x = membrane(f * rng.uniform(.97, 1.03)); i = 0 if j == 0 else int(rng.uniform(.001, .009) * SR); p = (j - 1.5) * .3
        x = x[:n - i]; y[i:i + len(x)] += x[:, None] * np.array([1 - p, 1 + p]) * .33
    return y
DRUMS = [taiko() for _ in range(4)]
SMALL = [membrane(f, .45) for f in (128, 151, 137)]
def anvil(f=587):
    n = int(1.1 * SR); k = T(n)
    x = sum(np.sin(2 * np.pi * f * r * k + r) * np.exp(-k / d) / (1 + .25 * i) for i, (r, d) in enumerate(((1, .35), (1.47, .28), (2.76, .22), (3.93, .12), (5.4, .09), (8.9, .04))))
    return fade(x * .25 + band(noise(n), 2000, 9000) * np.exp(-k / .008) * .8, .0005, .05)
ANVILS = [anvil(587), anvil(622), anvil(440)]
def subdrop(sec=2.2, f0=78, f1=27):
    n = int(sec * SR); k = T(n); return np.tanh(1.6 * sine(f1 + (f0 - f1) * np.exp(-k * 2.4), n)) * env(n, .006, sec / 3) * fade(np.ones(n), .001, .3)
def boom():
    n = int(2.8 * SR); k = T(n)
    low = np.tanh(2.4 * sine(34 + 62 * np.exp(-k * 9), n)) * env(n, .002, .7)
    body = np.tanh(3 * sine(95 + 130 * np.exp(-k * 30), n)) * env(n, .001, .16)
    crash = stereo(lambda c: band(noise(n), 160, 2800) * env(n, .001, .09) * 1.3 + band(noise(n), 150, 900) * env(n, .01, .55) * .35)
    return (low * .8 + body * .5)[:, None] + crash
def braam(sec=2.6, root=36.71):
    """Brass from hell: detuned saws, bent, shaped, through a throat."""
    n = int(sec * SR); k = T(n); bend = (1 + .035 * np.exp(-k * 9)) * 2 ** (-np.clip(k / sec - .45, 0, 1) / 7)
    shape = np.minimum(k / .012, 1) * (1 - .35 * np.clip(k / .5, 0, 1)) * np.clip((sec - k) / (sec * .45), 0, 1)
    def side(c):
        x = sum(a * saw(root * m * (1 + d + .0013 * c) * bend, n) for m, a in ((1, 1), (2, .9), (3, .6), (4, .45)) for d in (-.008, -.002, .006))
        x = np.tanh(x * (.9 + 1.3 * np.exp(-k * 2.5)) * (1 + .25 * wob(n, 45)))
        throat = band(x, 220, 420) * .7 + band(x, 550, 850) * 1.0 + band(x, 1100, 1600) * .9 + band(x, 2300, 3100) * .45
        return (filt(x, 210) * .75 + throat * (.6 + .5 * np.exp(-k * 2)) + filt(x, 1200) * .2) * shape
    return stereo(side) * .62
def heart():
    n = int(.6 * SR); k = T(n); x = np.tanh(2.5 * sine(48 + 70 * np.exp(-k * 35), n)) * env(n, .003, .085) + band(noise(n), 90, 320) * env(n, .002, .025) * .9
    y = x.copy(); j = int(.19 * SR); y[j:] += .65 * x[:-j]; return y
def tick():
    n = int(.12 * SR); k = T(n); return (np.sin(2 * np.pi * 2350 * k) + .5 * np.sin(2 * np.pi * 3710 * k)) * np.exp(-k / .012) * .6 + band(noise(n), 1500, 6000) * np.exp(-k / .004)
def sword():
    """Steel catches, then the fire roars up it."""
    n = int(2.0 * SR); k = T(n)
    ring = sum(sine(f * (1 + .06 * (1 - np.exp(-k * 7))), n) * np.exp(-k / d) for f, d in ((1244, .5), (1870, .35), (2930, .25), (4410, .12))) * .14
    strike = band(noise(n), 900, 8000) * env(n, .001, .03) * 1.1 + membrane(92, 2.0) * .55
    def fire(c):
        x = noise(n); roar = sweep(x, 260 * 2 ** (3.4 * np.sin(np.pi * np.clip(k / 1.1, 0, 1)))) * env(n, .06, .5) * 2.2
        crack = band((rng.random(n) < .002) * noise(n) * 9, 1200, 7000) * np.clip(k / .1, 0, 1) * np.exp(-k / .8)
        return roar + crack + strike + ring
    return stereo(fire) * fade(np.ones(n), .001, .3)[:, None]
def slash():
    n = int(.9 * SR); k = T(n)
    air = sweep(noise(n), 3600 * 2 ** (-3.6 * np.clip(k / .35, 0, 1))) * env(n, .03, .1) * 3
    steel = sum(np.sin(2 * np.pi * f * k) * np.exp(-k / .16) for f in (2093, 3322, 4978)) * .12 + band(noise(n), 1800, 9000) * env(n, .001, .018)
    return fade(air + steel + membrane(76, .9) * .8, .0005, .1)
def robot():
    """A servo whines and something very heavy puts its foot down."""
    n = int(1.3 * SR); k = T(n); f = 190 + 430 * np.clip(k / .28, 0, 1) - 250 * np.clip((k - .3) / .2, 0, 1)
    servo = np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR + 2.5 * sine(f * 2.02, n))) * np.clip((k - .02) / .05, 0, 1) * np.clip((.55 - k) / .08, 0, 1)
    clank = sum(np.sin(2 * np.pi * h * k + h) * np.exp(-k / d) for h, d in ((211, .22), (389, .17), (663, .12), (1087, .08), (1741, .05))) * .28
    return fade(band(servo, 300, 3000) * .22 + clank + membrane(54, 1.3) * .9 + band(noise(n), 300, 2200) * env(n, .001, .035), .0005, .2)
def thunder():
    n = int(4 * SR); k = T(n)
    def side(c):
        crack = band(noise(n), 350, 5000) * env(n, .001, .09) * (1 + .8 * wob(n, 30))
        roll = filt(noise(n), 190) * env(n, .12, 1.3) * np.clip(1 + .9 * wob(n, 7), 0, 2) * 3.2 + band(noise(n), 160, 700) * env(n, .05, .8) * np.clip(wob(n, 11) + .5, 0, 2)
        return crack + roll
    return stereo(side) * fade(np.ones(n), .001, .8)[:, None]
def riser(sec):
    n = int(sec * SR); k = np.linspace(0, 1, n)
    def side(c):
        air = sweep(noise(n), 300 * 2 ** (4.3 * k ** 1.6)) * k ** 2.6 * 1.9
        tone = sum(saw(73.42 * (1 + d + .002 * c) * 2 ** (2.5 * k ** 2), n) for d in (0, .007, .502)) * k ** 2.4 * .14
        return (air + filt(tone, 3500)) * (1 - .45 * k * (.5 + .5 * sine(3 + 17 * k ** 2, n)))
    return fade(stereo(side), .02, .008)
def swell(sec):
    """A hit played backwards into the cut."""
    n = int(sec * SR); k = T(n); ring = sum(np.sin(2 * np.pi * f * k) for f in (146.8, 220, 349.2)) * .12
    return fade(stereo(lambda c: ((band(noise(n), 300, 5000) * .7 + ring) * np.exp(-k / (sec * .28)))[::-1]), .03, .006)

# ---------- strings and choir ----------
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
bowed = {}
def bow(note):
    if note not in bowed:
        n = int(.2 * SR); f = midi(note)
        def side(c):
            x = sum(saw(f * (1 + d + .0017 * c), n) for d in (-.006, .001, .007)) / 3
            return (filt(x, min(f * 11, 4200)) + band(noise(n), 1800, 5200) * .16 * env(n, .004, .03)) * env(n, .007, .085)
        bowed[note] = fade(stereo(side), .001, .03)
    return bowed[note]
def choir(sec, notes, attack=2.5, open_at=.6):
    """Many detuned voices; the mouth opens from 'oo' to 'ah' as the light comes."""
    n = int(sec * SR); k = T(n)
    mouth = np.clip(k / max(sec * open_at, .1), 0, 1) * (.85 + .15 * np.sin(2 * np.pi * .23 * k))
    def side(c):
        x = 0
        for note in notes:
            for d in (-.007, -.002, .003, .008):
                vib = 1 + .006 * np.sin(2 * np.pi * rng.uniform(4.6, 5.8) * k + rng.random() * 6) + .002 * wob(n, 3)
                x = x + saw(midi(note) * (1 + d * (1 if c == 0 else -1.2)) * vib, n)
        x = x / (4 * len(notes)) ** .5 + noise(n) * .09
        vowel = lambda F: sum(band(x, f * .88, f * 1.12, 1) * a for f, a in F)
        oo = vowel(((340, 1.5), (780, .8), (2500, .18))); ah = vowel(((690, 1.5), (1120, 1.2), (2650, .55), (3400, .3)))
        return filt(oo * (1 - mouth) + ah * mouth, 130, 'high')
    return fade(stereo(side) * np.minimum(k / attack, 1)[:, None] ** 1.5, .05, .4)

# ---------- the pulse ----------
def pulse(a, b, bpm, rise0, rise1):
    beat = 60 / bpm; six = beat / 4; steps = int(np.ceil((b - a) / six - .05))
    roots = (38, 38, 34, 36)  # D D Bb C
    riff = (0, 0, 12, 0, 3, 0, 7, 0, 0, 12, 0, 3, 8, 7, 3, 2)
    for i in range(steps):
        at = a + i * six; bar, s = divmod(i, 16); rise = rise0 + (rise1 - rise0) * i / steps; left = b - at
        note = roots[bar % 4] + 12 + riff[s]; accent = 1.0 if s % 4 == 0 else .7
        put(bow(note), at, (.2 + .2 * rise) * accent, 0, .18)
        if rise > .45: put(bow(note + 12), at, .17 * rise * accent, .25 if s % 2 else -.25, .25)
        if s in (0, 10): put(DRUMS[bar % 4], at, (.6 if s == 0 else .42) * (.7 + .5 * rise), 0, .28)
        elif s % 4 == 0: put(DRUMS[(bar + s // 4) % 4], at, .24 * (.6 + .7 * rise), 0, .22)
        elif s % 2 == 0 and rise > .35: put(SMALL[s % 3], at, .2 * rise, .35 if s % 4 == 2 else -.35, .2)
        if left < min(2.2, (b - a) * .4): put(SMALL[i % 3], at, .1 + .32 * (1 - left / 2.2), .4 if i % 2 else -.4, .2)
        if rise > .3 and s in (4, 12): put(ANVILS[bar % 2], at, .17 * rise, .3, .35)

marks = sorted([(t, k, s) for t, k, s in cues if k in ('pulse', 'stop', 'title')], key=lambda m: (m[0], m[1] == 'pulse'))
runs = [(t, next((u for u, _, _ in marks if u > t + .002), L), s or 110) for t, k, s in marks if k == 'pulse']
if runs:
    first, last = runs[0][0], max(r[1] for r in runs)
    for a, b, bpm in runs: pulse(a, b, bpm, (a - first) / (last - first), (b - first) / (last - first))

# ---------- the blows ----------
for at, kind, s in cues:
    g = 1.0 if s is None else s
    if kind in ('boom', 'braam', 'title', 'sword'):  # a breath drawn in before it
        start = after_silence(at - .75, at)
        if at - start > .15: put(swell(at - start), start, .2 * min(g, 1.2), 0, .15)
    if kind == 'boom': put(boom(), at, .7 * g, 0, .3); put(DRUMS[int(at * 7) % 4], at, .6 * g, 0, .3); put(subdrop(), at, .35 * g, 0, 0)
    elif kind == 'braam': put(braam(), at, .8 * g, 0, .35); put(DRUMS[1], at, .4 * g, 0, .3); put(subdrop(1.6), at, .25 * g, 0, 0)
    elif kind == 'tick': put(tick(), at, .34 * g, .2, .45)
    elif kind == 'heart': put(heart(), at, .5 * g, 0, .12)
    elif kind == 'sword': put(sword(), at, .52 * g, 0, .28)
    elif kind == 'slash': put(slash(), at, .55 * g, .25 if int(at * 10) % 2 else -.25, .25)
    elif kind == 'robot': put(robot(), at, .55 * g, -.15, .3)
    elif kind == 'thunder': put(thunder(), at, .42 * g, 0, .35)
    elif kind == 'riser':
        start = after_silence(at - 2.8, at)
        if at - start > .2: put(riser(at - start), start, .5 * g, 0, .2)
    elif kind == 'choir':
        end = min([t for t in titles if t > at] + [s0 for s0, _ in quiet if s0 > at] + [L])
        put(choir(end - at + .05, (50, 57, 62, 65, 69), min(2.5, (end - at) * .7), .9), at, .21 * g, 0, .5)
    elif kind == 'title':
        put(boom(), at, 1.0 * g, 0, .35); put(braam(min(3.4, L - at), 36.71), at, 1.0 * g, 0, .35); put(DRUMS[0], at, .9 * g, 0, .4)
        put(subdrop(3.5, 85, 26), at, .5 * g, 0, 0); put(ANVILS[2], at, .3 * g, 0, .5); put(boom(), at + .012, .25 * g, 0, .5)
        # D minor, held breath, then D major opens with light on top.
        R = L - at; t1, t2 = R * .3, R * .5
        put(choir(t1 + .25, (50, 57, 62, 65, 69), .12, .2), at, .34 * g, 0, .5)
        put(choir(t2 - t1 + .3, (50, 57, 62, 67, 69), .3, .2), at + t1, .32 * g, 0, .5)
        put(choir(R - t2, (38, 50, 57, 62, 66, 69, 74), .45, .3), at + t2, .46 * g, 0, .55)
        n = int((R - t2) * SR); k = T(n)
        light = stereo(lambda c: sum(sine(midi(m) * (1 + .0012 * (c * 2 - 1) * (j % 3)), n) * (.6 + .4 * np.sin(2 * np.pi * (.7 + .31 * j) * k + j + c)) for j, m in enumerate((78, 81, 86, 90, 93))))
        put(light * np.minimum(k / .7, 1)[:, None], at + t2, .022 * g, 0, .9)
        put(subdrop(1.8, 55, 36.7), at + t2, .22 * g, 0, 0); put(DRUMS[2], at + t2, .28 * g, 0, .5)

# ---------- beds: the drone and the storm ----------
def follow(points, glide):
    """A level that steps at the given times and glides there."""
    x = np.zeros(N); v = points[0][1]; prev = 0
    for t, nv in points + [(L, 0)]:
        i = max(prev, min(N, int(t * SR))); x[prev:i] = v; prev = i; v = nv
    x[prev:] = v; a = np.exp(-1 / (glide * SR)); return lfilter([1 - a], [1, -a], x, zi=[points[0][1] * a])[0]
k = T(N)
level = follow([(0, .7)] + sorted([(t, {'pulse': .55, 'stop': .8, 'choir': .35, 'title': .7}[c]) for t, c, _ in cues if c in ('pulse', 'stop', 'choir', 'title')]), .6)
level *= np.clip(k / 1.8, 0, 1)
grit = filt(saw(73.42, N, 0) + saw(73.71, N, .3) + saw(110.2, N, .6), 520)
def bed(c):
    low = sine(36.71, N) + .9 * sine(36.98, N) + .5 * sine(55.0 + .11 * c, N) + .55 * sine(73.42 + .29 * c, N) + .3 * sine(146.83 + .4 * c, N) * (.6 + .4 * np.sin(2 * np.pi * .13 * k + c * 2))
    buzz = filt(saw(146.83 * (1.003 if c else .997), N) + saw(220 * (.996 if c else 1.004), N), 900)
    return low * .075 + grit * .05 + buzz * .03 * (.55 + .45 * wob(N, .5))
dr = stereo(bed) * level[:, None]
wl = follow([(0, .4)] + [(t, .4 if s is None else s) for t, c, s in cues if c == 'wind'], .35)
def storm(c):
    x = noise(N); gust = np.clip(.65 + .5 * wob(N, .45) + .15 * wob(N, 2.3), .1, 1.4)
    return (band(x, 120, 500, 1) * .12 + band(x, 500, 1100, 1) * .09 * np.clip(.5 + wob(N, .8), 0, 1.5) + band(x, 2200, 6000, 1) * .018 * np.clip(wob(N, 1.4), 0, 1)) * gust
bedmix = (dr + stereo(storm) * wl[:, None] * np.clip(k / .4, 0, 1)[:, None]) * .9
# The silences: sources stop dead (4 ms), the hall is left ringing and dies fast.
gate = np.ones(N); hall = np.ones(N)
for a, b in quiet:
    i, j = int(round(a * SR)), int(round(b * SR)); f = min(int(.004 * SR), j - i)
    if f <= 0: continue
    gate[i:i + f] *= np.linspace(1, 0, f); gate[i + f:j] = 0; gate[j:j + f] *= np.linspace(0, 1, len(gate[j:j + f]))
    hall[i:j] *= np.minimum(1, .16 * np.exp(-T(j - i) / .2) + np.clip(1 - T(j - i) / .03, 0, 1)); hall[j - f:j] = np.linspace(hall[j - f], 1, f)
bedmix *= gate[:, None]; dry += bedmix; send += bedmix * .12

# ---------- the hall ----------
def impulse(c):
    n = int(3.4 * SR); k = T(n); x = noise(n)
    tail = filt(x, 350) * np.exp(-k * 1.9) + band(x, 350, 2500) * np.exp(-k * 2.3) + filt(x, 2500, 'high') * np.exp(-k * 4.5) * .6
    tail *= np.clip((k - .025) / .05, 0, 1) * fade(np.ones(n), .001, .4)
    for _ in range(9): tail[int(rng.uniform(.018, .085) * SR)] += rng.uniform(-6, 6)
    return tail / np.sqrt((tail ** 2).sum())
send = filt(send, 130, 'high')
wet = stereo(lambda c: fftconvolve(send[:, c], impulse(c))[:N])
mix = dry + wet * .8 * hall[:, None]

# ---------- the master ----------
mix = sosfiltfilt(butter(2, 25, 'high', fs=SR, output='sos'), mix, axis=0)
mid, side = mix.mean(1), (mix[:, 0] - mix[:, 1]) / 2
side = sosfiltfilt(butter(4, 130, 'high', fs=SR, output='sos'), side)  # bass stays in the middle
mix = np.stack([mid + side, mid - side], 1)
mix -= .2 * sosfiltfilt(butter(2, 100, fs=SR, output='sos'), mix, axis=0)  # a little less sub, so small speakers get their share
# Glue: a slow, gentle compressor on 1 ms blocks, the same gain on both sides.
B = 48; power = np.add.reduceat((mix ** 2).mean(1), np.arange(0, N, B)) / B
mix /= np.sqrt(np.percentile(power, 95)) / .25; power = np.add.reduceat((mix ** 2).mean(1), np.arange(0, N, B)) / B
e = 0; followed = np.empty(len(power)); up, down = 1 - np.exp(-1 / 15), 1 - np.exp(-1 / 220)
for i, p in enumerate(power.tolist()):
    e += (p - e) * (up if p > e else down); followed[i] = e
comp = np.minimum(1, (np.maximum(followed, 1e-12) / .16 ** 2) ** (-.25))
mix *= np.interp(np.arange(N), np.arange(len(comp)) * B + B / 2, comp)[:, None]

def loudness(x):
    """Integrated LUFS (BS.1770)."""
    y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], x, axis=0)
    y = lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], y, axis=0)
    c = np.concatenate([[0], np.cumsum((y ** 2).sum(1))]); size, hop = int(.4 * SR), int(.1 * SR)
    z = (c[size::hop] - c[:-size:hop][:len(c[size::hop])]) / size; z = z[z > 10 ** ((-70 + .691) / 10)]
    z = z[z > z.mean() * .1]; return -.691 + 10 * np.log10(z.mean())
CEIL = 10 ** (-1.05 / 20); KNEE = CEIL * .7
def limit(x):
    need = np.minimum(1, CEIL * 1.2 / np.maximum(np.abs(x).max(1), 1e-9)); look = int(.012 * SR)
    g = uniform_filter1d(minimum_filter1d(need, 2 * look + 1), look); x = x * g[:, None]; a = np.abs(x)
    return np.where(a > KNEE, np.sign(x) * (KNEE + (CEIL - KNEE) * np.tanh((a - KNEE) / (CEIL - KNEE))), x)
end = fade(np.ones(N), .005, min(.7, L * .05))[:, None]
gain = 1.0
for _ in range(4):
    out = limit(mix * gain) * end; got = loudness(out); gain *= 10 ** ((-14 - got) / 20)
data = np.round(out * 8388607).astype('<i4').reshape(-1, 1).view(np.uint8)[:, :3]
with wave.open(sys.argv[2], 'wb') as w: w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); w.writeframes(data.tobytes())
print('score %.1f s, %d cues, %.1f LUFS, peak %.1f dBFS' % (L, len(cues), loudness(out), 20 * np.log10(np.abs(out).max())))
