"""The head of the fallen god, in its own frame: metres, chin near y = -19, crown near 21, nose along +z, its left is +x.
The bare face is head/face.npz: the CC0 base mesh of MakeHuman, blended toward an ideal head with shut eyes (see head/README).
Hair, cracks and what time broke off are made here. Result: a grid of distances to the surface."""
import os, pathlib
import numpy as np, numba as nb, trimesh
from scipy.ndimage import binary_fill_holes, distance_transform_edt, gaussian_filter, map_coordinates
from scipy.spatial import cKDTree
LO, HI, STEP = np.array([-27., -58, -26]), np.array([27., 27, 27]), float(os.environ.get('GRAIN', .2))
GRIN = 1.6  # distances are only kept this near to a strand
V = lambda *a: np.array(a, np.float32)

def bare():
    f = np.load(pathlib.Path(__file__).parent / 'head/face.npz'); q = f['f'].astype(int)
    t = np.concatenate([q[:, :3], q[:, [0, 2, 3]]]); t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    m = trimesh.Trimesh((f['v'] - V(0, 8.06, .85)) * 18, t, process=False).subdivide_loop(3); return m
def distance(m, ax):
    """Signed distance to a mesh on a grid: rough far off, exact near the skin."""
    at, face = trimesh.sample.sample_surface(m, 900000, seed=4)
    w = trimesh.triangles.points_to_barycentric(m.triangles[face], at); out = (m.vertex_normals[m.faces[face]] * w[..., None]).sum(1)
    out /= np.linalg.norm(out, axis=1, keepdims=True); tree = cKDTree(at)
    rough = [np.arange(a[0], a[-1] + 1.5, 1.5) for a in ax]; g = np.stack(np.meshgrid(*rough, indexing='ij'), -1); far, i = tree.query(g, workers=2)
    r = (far * np.sign(((g - at[i]) * out[i]).sum(-1))).astype(np.float32); d = np.empty([len(a) for a in ax], np.float32)
    for n, x in enumerate(ax[0]):
        q = np.stack(np.meshgrid([x], ax[1], ax[2], indexing='ij'), -1).reshape(-1, 3).astype(np.float32); e = map_coordinates(r, ((q - [a[0] for a in ax]) / 1.5).T, order=1, mode='nearest')
        near = np.abs(e) < 1.6; q = q[near]; far, i = tree.query(q, workers=2); side = ((q - at[i]) * out[i]).sum(-1); e[near] = np.where(far < .35, side, np.sign(side) * far); d[n] = e.reshape(d.shape[1:])
    return d, tree, at, out
def spline(c, n):
    c = np.asarray(c, float); c = np.vstack([2 * c[0] - c[1], c, 2 * c[-1] - c[-2]]); t = np.linspace(0, len(c) - 3 - 1e-6, n); i = t.astype(int); f = (t - i)[:, None]
    a, b, d, e = c[i], c[i + 1], c[i + 2], c[i + 3]; return .5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f ** 2 + (3 * b - a - 3 * d + e) * f ** 3)
@nb.njit(cache=True)
def splat(d, lo, step, a, b, ra, rb, k, grin):
    """Smooth union of tapered capsules into a grid."""
    n = d.shape
    for s in range(len(a)):
        r = max(ra[s], rb[s]) + grin; x0 = [max(int((min(a[s, j], b[s, j]) - r - lo[j]) / step), 0) for j in range(3)]; x1 = [min(int((max(a[s, j], b[s, j]) + r - lo[j]) / step) + 2, n[j]) for j in range(3)]
        e0, e1, e2 = b[s, 0] - a[s, 0], b[s, 1] - a[s, 1], b[s, 2] - a[s, 2]; ee = e0 * e0 + e1 * e1 + e2 * e2 + 1e-9
        for x in range(x0[0], x1[0]):
            p0 = lo[0] + x * step - a[s, 0]
            for y in range(x0[1], x1[1]):
                p1 = lo[1] + y * step - a[s, 1]
                for z in range(x0[2], x1[2]):
                    p2 = lo[2] + z * step - a[s, 2]; h = min(max((p0 * e0 + p1 * e1 + p2 * e2) / ee, 0.), 1.)
                    q = ((p0 - h * e0) ** 2 + (p1 - h * e1) ** 2 + (p2 - h * e2) ** 2) ** .5 - ra[s] - (rb[s] - ra[s]) * h
                    o = d[x, y, z]; m = max(k - abs(o - q), 0.) / k; d[x, y, z] = min(o, q) - m * m * k * .25
class Locks:
    """Carved locks: each a bundle of strands that turn slowly round one another and draw together at the tip."""
    def __init__(s): s.a, s.b, s.ra, s.rb = [], [], [], []
    def add(s, line, wide, strands=6, twist=1.2, fine=.44, tip=.22, turn=0., flat=.62, out=None):
        n = len(line); t = np.linspace(0, 1, n); tan = np.gradient(line, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True)
        up = out if out is not None else line * [1, .2, 1]; up = up - (up * tan).sum(1, keepdims=True) * tan; up /= np.linalg.norm(up, axis=1, keepdims=True); side = np.cross(tan, up)
        body = wide * np.minimum(1, .35 + 2.6 * t) * np.clip((1 - t) / .42, 0, 1) ** .62 + .05
        def tube(p, r): s.a.append(p[:-1]); s.b.append(p[1:]); s.ra.append(r[:-1]); s.rb.append(r[1:])
        tube(line - up * (body * .35)[:, None], np.maximum(body * .62, tip))
        for i in range(strands):
            a = turn + 2 * np.pi * i / strands + twist * t * 2
            tube(line + side * (np.cos(a) * body)[:, None] + up * (np.sin(a) * body * flat)[:, None], np.maximum(fine * wide * (1 - .45 * t) * np.clip((1.02 - t) / .3, .3, 1), tip * .8))
    def into(s, d, k):
        c = lambda v: np.concatenate(v).astype(np.float64); splat(d, LO, STEP, c(s.a), c(s.b), c(s.ra), c(s.rb), k, GRIN)
def wave(line, amp, turns, phase, rng, grow=1.):
    """An S-wave along a lock, stronger toward the tip."""
    t = np.linspace(0, 1, len(line)); tan = np.gradient(line, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True); up = line * [1, .1, 1]; side = np.cross(tan, up); side /= np.linalg.norm(side, axis=1, keepdims=True); up = np.cross(side, tan)
    a = 2 * np.pi * turns * t + phase; k = (amp * np.clip(t * 3, 0, 1) * (1 + grow * t))[:, None]
    return line + side * np.sin(a)[:, None] * k + up * np.cos(a)[:, None] * k * .45
def hug(line, tree, at, out, lift, until=1.):
    """Keeps a line at `lift` metres above the skin wherever it would sink below that."""
    for _ in range(3):
        far, i = tree.query(line); h = ((line - at[i]) * out[i]).sum(1); t = np.linspace(0, 1, len(line)); push = np.maximum(lift - h, 0) * (far < 6) * (t <= until); line = line + out[i] * push[:, None]
        line[1:-1] = (line[:-2] + 2 * line[1:-1] + line[2:]) / 4
    return line
def hair(skin):
    rng = np.random.default_rng(11); L = Locks(); _, tree, at, out = skin
    def lay(c, lift, wide, sx, amp, turns, phase, n=100, strands=5, until=.6):
        line = hug(spline(c * V(sx, 1, 1), n), tree, at, out, lift, until); L.add(wave(line, amp, turns, phase, rng, .8), wide, strands, rng.uniform(.7, 1.6) * sx, turn=rng.uniform(0, 6), out=line * [1, .3, 1])
    # Under layer: from the crown back over the skull and down behind the neck.
    front = V((.5, 20, 5), (8, 18.6, 3), (14, 10, 0), (16.2, -1, -3), (16.6, -13, -4), (17.4, -25, -3), (18.4, -35, 0)); back = V((.4, 21, -7), (7, 19.5, -11), (12.5, 11, -14), (14, 0, -16), (13.5, -12, -16), (14, -25, -14), (15, -36, -11))
    for sx in (1, -1):
        for i in range(9):
            c = front + (back - front) * np.clip((i + rng.uniform(-.2, .2)) / 8, 0, 1); c = c + rng.normal(0, .5, c.shape) * V(0, 1, 1); c[-1, 1] += rng.uniform(-3, 5); lay(c, .9, 2.4 * rng.uniform(.9, 1.1), sx, 1.0, 2.8, i * .5 + rng.uniform(-.4, .4))
    # The mass that springs up from the brow, sweeps back over the temples and falls behind the jaw in long waves.
    mid = V((.7, 13.2, 13.4), (1.9, 17.6, 14.6), (6.6, 20.2, 10.4), (13.6, 14.6, 5.0), (17.4, 3, 1.4), (18.4, -11, .6), (18.6, -24, 3.6), (17.2, -35, 7))
    side = V((12.3, 4.6, 7.8), (14.0, 6.4, 8.4), (16.2, 3.4, 6.6), (17.0, -3.0, 4.2), (16.4, -10, 3.2), (17.2, -18, 4.6), (16.0, -26, 7.6), (16.6, -33, 9.4))
    for layer, (count, lift, wide) in enumerate(((8, .8, 2.3), (7, 1.9, 2.1))):
        for sx in (1, -1):
            for i in range(count):
                u = np.clip((i + .5 * layer + rng.uniform(-.18, .18)) / (count - 1), 0, 1); c = mid + (side - mid) * u; c[0, 1] += 2.2 * np.sin(np.pi * u); c[0, 0] += 1.6 * np.sin(np.pi * u)
                c[1:] += rng.normal(0, .5, c[1:].shape) * np.linspace(.2, 1, len(c) - 1)[:, None]; c[2:, 0] += layer * .8; c[-1, 1] += rng.uniform(-3, 7); lay(c, lift, wide * rng.uniform(.85, 1.12), sx, 1.25, 3.0, layer * 1.6 + u * 3.2 * sx + rng.uniform(-.35, .35))
    # A few short locks that came loose over the brow and temples.
    for c, w in (((2.6, 14.6, 13.8), (3.4, 13.4, 15.2), (5.4, 11.4, 14.2), (6.0, 9.6, 14.0), (7.6, 9.0, 13.2)), .8), (((-1.0, 14.4, 14.2), (-1.9, 12.8, 15.6), (-3.2, 11.6, 14.9), (-3.0, 9.9, 15.2)), .7), (((12.4, 5, 7.8), (13.2, 1.8, 9.2), (12.4, -1.8, 8.8), (13.2, -5, 8.0), (12.4, -7.4, 8.8)), 1.0), (((-12.4, 5, 7.8), (-13.2, 1.8, 9.2), (-12.4, -2, 8.8)), .9):
        L.add(hug(spline(V(*c), 50), tree, at, out, .5), w, 4, 2.0, fine=.5)
    return L
@nb.njit(cache=True, fastmath=True)
def noise3(p, s, seed):
    r = np.empty(len(p), np.float32)
    for k in range(len(p)):
        x, y, z = p[k, 0] / s, p[k, 1] / s, p[k, 2] / s; i, j, l = np.floor(x), np.floor(y), np.floor(z); u, v, w = x - i, y - j, z - l
        u, v, w = u * u * (3 - 2 * u), v * v * (3 - 2 * v), w * w * (3 - 2 * w); t = 0.
        for c in range(8):
            a, b, e = c & 1, c >> 1 & 1, c >> 2; h = np.sin((i + a) * 127.1 + (j + b) * 311.7 + (l + e) * 74.7 + seed * 19.19) * 43758.5453; t += (h - np.floor(h)) * (u if a else 1 - u) * (v if b else 1 - v) * (w if e else 1 - w)
        r[k] = t - .5
    return r
def lump(p, s, seed): return noise3(np.ascontiguousarray(p.reshape(-1, 3).astype(np.float64)), float(s), float(seed)).reshape(p.shape[:-1])
def facets(p, s, seed):
    """Broken stone: every cell is its own tilted plane."""
    rng = np.random.default_rng(seed); size = HI - LO; n = int(np.prod(size / s)); c = LO + rng.random((n, 3)) * size; tilt = rng.normal(0, 1, (n, 3)); i = cKDTree(c).query(p, workers=2)[1]
    return (((p - c[i]) * tilt[i]).sum(-1) * .15 + (rng.random(n)[i] - .5) * s * .22).astype(np.float32)
# Cracks on the face: x, y, half width. The first runs from the hair across the shut eye and down the cheek, where a tear would.
CRACKS = [[(-9.5, 19, .5), (-8.2, 14.5, .42), (-8.9, 11, .5), (-6.6, 7.5, .42), (-7.2, 4.4, .34), (-5.9, 1.2, .3), (-6.7, -1.8, .55), (-6.1, -5.2, .75), (-7.3, -8.2, .62), (-6.9, -11.5, .5), (-8.4, -15, .4), (-8.0, -20, .3)],
          [(-6.6, 7.5, .3), (-3.6, 9.4, .26), (-1.2, 8.8, .2), (1.4, 11.2, .16), (2.4, 11.4, .02)], [(-6.1, -5.2, .3), (-4.0, -7.0, .2), (-3.4, -8.4, .04)], [(-7.3, -8.2, .35), (-10, -9.6, .3), (-11.6, -8.4, .22), (-14, -9.4, .2)],
          [(-8.9, 11, .34), (-11.5, 9.8, .3), (-13.4, 11, .2)], [(8.2, 15, .2), (7.4, 11.8, .22), (8.8, 9.2, .16), (8.3, 7.2, .02)], [(10.4, -12, .02), (8.6, -14.6, .2), (9.4, -17, .26), (8.0, -20, .2), (8.6, -24, .24), (7.4, -28, .1)]]
def crack(p):
    """How near a point is to the cracks, less their width; and how near to the lit part of the first."""
    x, y = p[..., 0] + .5 * lump(p, 1.5, 31) + .22 * lump(p, .55, 32), p[..., 1] + .5 * lump(p, 1.5, 33); best = np.full(x.shape, 9., np.float32); lit = np.zeros_like(best)
    for n, c in enumerate(CRACKS):
        for (ax, ay, aw), (bx, by, bw) in zip(c, c[1:]):
            ex, ey = bx - ax, by - ay; h = np.clip(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1); d = np.hypot(x - ax - ex * h, y - ay - ey * h) - aw - (bw - aw) * h; best = np.minimum(best, d)
    lit = np.clip((1.5 - p[..., 1]) / 2.5, 0, 1) * np.clip((p[..., 1] + 12) / 7, 0, 1) * (np.abs(p[..., 0] + 6.7) < 2.4); return best, lit * np.clip((-best - .12) / .3, 0, 1)
def lids(d, ax):
    """The shut eyes, cut afresh over the model's own: a full lid drawn down over the ball, a crease above it, the lower lid tucked under."""
    x, y, z = np.meshgrid(*ax, indexing='ij', sparse=True); x = np.abs(x) - EYE[0]; y = y - EYE[1]; z = z - EYE[2]; far = np.sqrt((x / 1.35) ** 2 + y ** 2 + (z * .6) ** 2)
    ball = (np.sqrt((x / 3.35) ** 2 + (y / 2.0) ** 2 + (z / 2.2) ** 2) - 1) * 2; plug = (np.sqrt(((x - 1.0) / 2.5) ** 2 + ((y + 1.0) / 1.8) ** 2 + ((z + 1.1) / 2.0) ** 2) - 1) * 2
    d = smin(smin(d, plug.astype(np.float32), .7), ball.astype(np.float32), .5); e = np.clip((3.6 - far) / 1.4, 0, 1).astype(np.float32); d = d + (gaussian_filter(np.clip(d, -2, 2), .4 / STEP) - d) * e
    line = -.95 + .075 * x * x + .03 * x; h = y - line; on = np.clip((3.2 - np.abs(x)) / 1.1, 0, 1) * (z > 0) * np.clip((1.6 - np.abs(h)) / .8, 0, 1)
    d = d - .16 * on * np.clip(h / .4 + .5, 0, 1) * np.clip(1.5 - h, 0, 1) + .24 * on * np.exp(-((h + .16) / .2) ** 2)
    fold = y - (1.5 - .10 * x * x + .05 * x); return (d + .16 * np.clip((3.2 - np.abs(x)) / 1.4, 0, 1) * (z > -1) * np.exp(-(fold / .3) ** 2)).astype(np.float32)
EYE = (5.35, 1.25, 9.15)
def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def build():
    ax = [np.arange(a, b + STEP, STEP, np.float32) for a, b in zip(LO, HI)]; skin = distance(bare(), ax); d = skin[0].copy()
    d = lids(d, ax)
    d = np.maximum(d, (-38 - ax[1])[None, :, None])
    h = np.full(d.shape, GRIN, np.float32); hair(skin).into(h, .1); d = smin(d, h, .35)
    # Solid stone: no hollows behind the lids and the lips.
    solid = binary_fill_holes(d < .3); return np.minimum(d, .75 - distance_transform_edt(solid) * STEP).astype(np.float32)
def make(): return weather(build())
class Head:
    def __init__(s, d): s.d = d
    def __call__(s, p):
        """Distance at points of the head's frame; far outside the grid it is only roughly right."""
        q = np.clip(p, LO, HI); away = np.linalg.norm(p - q, axis=-1); return map_coordinates(s.d, ((q - LO) / STEP).reshape(-1, 3).T, order=1, mode='nearest').reshape(p.shape[:-1]) + away
def weather(d):
    near = (d.ravel() < 1.2) & (d.ravel() > -9); q = (np.stack(np.unravel_index(np.nonzero(near)[0], d.shape), -1) * STEP + LO).astype(np.float32); f = d.ravel()[near]
    # Wind and rain have worn the right side of the head: the carving grows soft there.
    soft = gaussian_filter(np.clip(d, -3, 3), .64 / STEP).ravel()[near]; worn = np.clip((-q[:, 0] - 6 + 7 * lump(q, 9, 41) - .12 * q[:, 1]) / 9, 0, .85); f = np.where(np.abs(f) < 2.5, f + (soft + .12 - f) * worn, f)
    # What broke away: the hair and temple on that side, sheared flat.
    n1 = V(-.93, .10, .35); n1 /= np.linalg.norm(n1); shear = q @ n1 - 14.6 + .8 * facets(q, 6, 1) + .35 * facets(q, 2.4, 2); shear = np.minimum(shear, q[:, 1] + 30 + 3 * lump(q, 5, 9))
    f = np.maximum(f, shear)
    # Chips along edges, pits, and the cracks.
    f = f + .10 * lump(q, 2.2, 51) + .05 * lump(q, .7, 52); pit = lump(q, 1.3, 53); f = f + np.clip(pit - .36, 0, 1) * 1.6
    c, _ = crack(q); front = q[:, 2] > -6; deep = np.clip(-f, 0, 9); f = np.where(front, np.maximum(f, np.minimum(-(c + deep * .16), 9)), f)
    d = d.copy(); d.ravel()[near] = f; return d
