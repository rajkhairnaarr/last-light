"""Sculpts the fallen god: python3 tools/assets/giant.py [hand]. Needs numpy, scipy, trimesh, scikit-image, fast-simplification, numba, xatlas, pillow.
The body and head are remade each time, the open hand only when asked. Takes some minutes. Head: godhead.py. Triangles and picture: skin.py.
One solid shape, blended from simple ones, cut into triangles here so the phone only loads the result: src/level/giantData.ts
Metres. y = 0 is the sea. Looks along +z, its left is +x."""
import base64, os, pathlib, sys
import numpy as np
import fast_simplification, trimesh
from PIL import Image
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
import godhead, hands, skin
from skimage.measure import marching_cubes
V = lambda *a: np.array(a, np.float32)
ln = lambda v: np.sqrt((v * v).sum(-1))
def cone(p, a, b, ra, rb):
    a, b = V(*a), V(*b); d = b - a; h = np.clip(((p - a) @ d) / (d @ d), 0, 1)
    return ln(p - a - h[..., None] * d) - (ra + (rb - ra) * h)
def turn(p, c, rx=0, ry=0, rz=0):
    q = p - V(*c)
    for ang, i, j in ((ry, 2, 0), (rx, 1, 2), (rz, 0, 1)):
        c_, s_ = np.cos(-ang), np.sin(-ang); u, v = q[..., i] * c_ - q[..., j] * s_, q[..., i] * s_ + q[..., j] * c_
        q = q.copy(); q[..., i], q[..., j] = u, v
    return q
def egg(p, c, r, **k):
    q, r = turn(p, c, **k), V(*r); n = ln(q / r); return n * (n - 1) / np.maximum(ln(q / (r * r)), 1e-5)
def box(p, c, r, round=1.0, **k):
    q = np.abs(turn(p, c, **k)) - V(*r) + round; return ln(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - round
def add(a, b, k):
    h = np.clip(k - np.abs(a - b), 0, None) / k; return np.minimum(a, b) - h * h * k * .25
def cut(a, b, k): return -add(-a, b, k)
def noise(p, s, seed=0):
    q = p / s; i = np.floor(q).astype(np.int64); f = q - i; f = f * f * (3 - 2 * f); out = 0
    for c in range(8):
        o = np.array([c & 1, c >> 1 & 1, c >> 2]); n = i + o
        h = np.sin(n[..., 0] * 127.1 + n[..., 1] * 311.7 + n[..., 2] * 74.7 + seed * 19.19) * 43758.5453
        out = out + (h - np.floor(h)) * np.prod(np.where(o, f, 1 - f), -1)
    return out - .5
HEAD = (3, 170, 20)
def face(p):
    """Bowed toward the ship. The head itself is made in godhead.py."""
    global STONE
    if STONE is None: STONE = godhead.Head(kept('head', godhead.make))
    return STONE(turn(p, HEAD, rx=.36, ry=-.05))
STONE = None
RING = (3, 172, -8)
def halo():
    """The broken ring behind the head, and its rays: cut like metal, every bevel its own flat face. Corners, directions, triangles, shade."""
    rng = np.random.default_rng(3); at, out, tri, shade = [], [], [], []
    def face_(q, dark=1.):
        """A flat patch, corners in order round it."""
        q = np.asarray(q, float); n = np.cross(q[1] - q[0], q[2] - q[0]); n /= np.linalg.norm(n) + 1e-9; k = sum(len(a) for a in at); at.append(q); out.append(np.repeat(n[None], len(q), 0)); shade.append(np.full(len(q), dark)); tri.extend([k, k + i, k + i + 1] for i in range(1, len(q) - 1))
    # Section: radius, depth, brightness of the bevel that starts there. A sunk channel runs along the front.
    P = [(38.5, -.7, 1), (38.5, .7, 1), (39.2, 1.6, .9), (40.1, 1.6, .55), (40.5, 1.0, .5), (41.5, 1.0, .55), (41.9, 1.6, .9), (42.9, 1.6, 1), (43.8, .5, 1), (43.8, -.5, .9), (42.9, -1.5, .7), (39.2, -1.5, .8)]; N = len(P); mid = np.array([[41.1, 0]])
    spot = lambda r, z, a: np.stack([r * np.sin(a), r * np.cos(a), np.broadcast_to(z, np.shape(a))], -1)
    def arc(a0, a1, move=lambda q: q, rough=1.):
        """A length of ring with broken ends."""
        n = max(int(np.ceil((a1 - a0) / .066)), 1); a = np.linspace(a0, a1, n + 1); r, z = np.array([c[0] for c in P]), np.array([c[1] for c in P]); g = np.empty((n + 1, N, 3))
        for i, x in enumerate(a):
            e = np.full(N, x)
            if i == 0: e = x + rough * (rng.uniform(-.012, .03, N) + .035 * np.sin(r * 1.9 + z))
            if i == n: e = x - rough * (rng.uniform(-.012, .03, N) + .035 * np.sin(r * 1.7 - z))
            g[i] = spot(r, z, e)
        g = move(g); aa = a
        for k in range(N):
            l = (k + 1) % N; base = sum(len(q) for q in at); x = np.stack([g[:, k], g[:, l]], 1).reshape(-1, 3); m = np.empty_like(x)
            for i in range(n + 1): j = min(i, n - 1); c = np.cross(g[j + 1, k] - g[j, k], g[j, l] - g[j, k]); m[2 * i] = m[2 * i + 1] = -c / (np.linalg.norm(c) + 1e-9)
            at.append(x); out.append(m); shade.append(np.full(len(x), P[k][2])); tri.extend(t for i in range(n) for t in ([base + 2 * i, base + 2 * i + 1, base + 2 * i + 2], [base + 2 * i + 1, base + 2 * i + 3, base + 2 * i + 2]))
        for end, flip in ((g[0], 0), (g[-1], 1)):
            c = end.mean(0) + (g[1] - g[0] if not flip else g[-2] - g[-1]).mean(0) * .25 / max(1, 1)
            for k in range(N): q = [c, end[k], end[(k + 1) % N]]; face_(q if flip else q[::-1], .6)
    def ray(a, long, snap=0.):
        """A blade: broad at the ring, a ridge down its middle, drawn in to a point."""
        w = [(42.9, 2.4, 1.0), (47, 1.55, 1.0), (43.8 + (long - 43.8) * .62, .85, .6), (long, .0, .0)]
        if snap: w = [c for c in w if c[0] < snap] + [(snap, 1.0, .7)]
        def row(r, h, z, jag=0): return [spot(r + jag * rng.uniform(-1, 1), 0, a) + np.array([np.cos(a), -np.sin(a), 0]) * x + np.array([0, 0, y]) for x, y in ((-h, 0), (0, z), (h, 0), (0, -z))]
        q = [row(*c, .7 if snap and i == len(w) - 1 else 0) for i, c in enumerate(w)]
        for c, d in zip(q, q[1:]):
            for k in range(4):
                l = (k + 1) % 4; p4 = [c[k], c[l], d[l], d[k]]
                if np.linalg.norm(np.subtract(d[l], d[k])) < 1e-3: p4 = p4[:3]
                face_(p4[::-1], .75 if k in (2, 3) else 1)
        if snap: face_(q[-1][::-1], .6)
    gap0, gap1 = .60, 1.26; arc(gap1, gap0 + 2 * np.pi, rough=1.6)
    def drift(a, out_, up, z, turn_):
        c = spot(41.1, 0, a); d = c / 41.1; s_, k_ = np.sin(turn_), np.cos(turn_)
        def go(g): e = g - c; e = np.stack([e[..., 0] * k_ - e[..., 1] * s_, e[..., 0] * s_ + e[..., 1] * k_, e[..., 2]], -1); e = np.stack([e[..., 0], e[..., 1] * k_ - e[..., 2] * s_, e[..., 1] * s_ + e[..., 2] * k_], -1); return c + e + d * out_ + np.array([0, up, z])
        return go
    arc(.74, .86, drift(.80, 3.2, 1.5, 1, .35)); arc(.97, 1.02, drift(1.0, 6.5, -1, 3, -.7)); arc(1.12, 1.17, drift(1.14, 2.2, -2.5, -1, .5))
    step = 2 * np.pi / 24
    for i in range(24):
        a = i * step
        if gap0 - .06 < a < gap1 + .06: continue
        ray(a, 63 if i % 2 == 0 else 54.5, {8: 49, 17: 50.5, 22: 47.5}.get(i, 0))
    q = np.concatenate(at); m = np.concatenate(out); c, s_ = np.cos(.12), np.sin(.12); lay = lambda e: np.stack([e[:, 0], e[:, 1] * c - e[:, 2] * s_, e[:, 1] * s_ + e[:, 2] * c], -1)
    t = np.array(tri); side = (np.cross(q[t[:, 1]] - q[t[:, 0]], q[t[:, 2]] - q[t[:, 0]]) * m[t[:, 0]]).sum(1); t[side < 0] = t[side < 0][:, ::-1]
    print('halo', len(q), 'corners', len(t), 'triangles', 'turned', (side < 0).sum()); return (lay(q) + V(*RING)).astype(np.float32), lay(m).astype(np.float32), t, np.concatenate(shade).astype(np.float32)
def body(p):
    s = p.copy(); s[..., 0] = np.abs(p[..., 0])
    d = cone(p, (0, -30, -4), (0, 45, -2), 42, 36); d = add(d, egg(p, (0, 98, -2), (47, 48, 31)), 22)
    d = add(d, cone(s, (0, 138, -8), (44, 133, -6), 17, 17), 14)                # shoulders
    d = add(d, egg(s, (20, 113, 20), (23, 17, 13)), 9)                          # chest
    d = add(d, egg(s, (9, 72, 27), (9, 9, 7)), 6); d = add(d, egg(s, (9, 52, 29), (9, 9, 7)), 6); d = add(d, egg(s, (9, 32, 32), (9, 10, 7)), 6)
    d = cut(d, cone(p, (0, 122, 36), (0, 30, 43), 2.4, 2), 5)
    d = add(d, cone(p, (0, 134, -4), (1.5, 150, 6), 17, 9.5), 9)
    arm = cone(p, (52, 133, -4), (74, 72, 34), 20, 16.5); arm = add(arm, cone(p, (74, 72, 34), (98, -4, 82), 16.5, 13.5), 7); arm = add(arm, cone(p, (98, -4, 82), (108, -40, 100), 13.5, 11), 4)
    d = add(d, arm, 9)
    # The sword arm is gone. It was raised when they tore it off: a short stump held out and up, ending in one clean jagged break.
    out = V(-.90, .36, .22); along = (p - V(-52, 133, -4)) @ out
    stump = cone(p, (-46, 131, -5), (-90, 148, 5), 19, 16.5); stump = np.maximum(stump, along - 25 + 6 * noise(p, 11, 3) + 5 * np.abs(noise(p, 6, 4)))
    d = add(d, stump, 9)
    # Cloth over the right shoulder, falling across the body: long folds, deep where they gather.
    across = p[..., 0] * .80 + p[..., 1] * .60 + 5 * np.sin(p[..., 1] * .03) + 8 * noise(p, 44, 7); fold = np.cos(across * .5) + .35 * np.cos(across * 1.0 + 1)
    band = np.abs(p[..., 0] * .80 + p[..., 1] * .60 - 58) - 22 + (p[..., 1] - 70) * .1
    low = 34 - p[..., 1] + 9 * noise(p, 30, 8) + p[..., 0] * .15
    low = -low
    cloth = np.maximum(d - 5 - 2.4 * fold, np.minimum(band, low))
    d = add(d, cloth, 3)
    d = add(d, face(p), 2.2)
    # Time: blocks gone from the flank, cracks, pits.
    d = cut(d, box(p, (50, 88, 12), (12, 13, 11), 1, rz=.4, ry=.7, rx=.3) + 7 * noise(p, 9, 11), 2)
    # The top of the open-handed shoulder is split off along flat faces, and long cracks run down from the neck and that shoulder.
    split = p[..., 1] * .80 + p[..., 0] * .52 - p[..., 2] * .30 - 156.5 + facets(p, 9, 1); d = cut(d, np.maximum(-split, 38 + 5 * noise(p, 12, 61) - p[..., 0]), .4)
    wall = p[..., 0] + 2.2 * noise(p, 7, 62) + .8 * noise(p, 2.4, 63), p[..., 1] + 2.2 * noise(p, 7, 64); gap = np.full(p.shape[:-1], 9., np.float32)
    for c in CRACKS:
        for (ax, ay, aw), (bx, by, bw) in zip(c, c[1:]):
            ex, ey = bx - ax, by - ay; h = np.clip(((wall[0] - ax) * ex + (wall[1] - ay) * ey) / (ex * ex + ey * ey), 0, 1); gap = np.minimum(gap, np.hypot(wall[0] - ax - ex * h, wall[1] - ay - ey * h) - aw - (bw - aw) * h)
    d = np.where(p[..., 2] > -20, np.maximum(d, np.clip(-(gap - np.minimum(d, 0) * .22), -9, 2.5)), d)
    return d + .8 * noise(p, 13, 31) + .4 * noise(p, 5, 32) + .18 * facets(p, 4, 2) * np.clip((ln(p - V(3, 163, 14)) - 34) / 10, 0, 1)
# Cracks of the body: x, y, half width, seen from the front.
CRACKS = [[(17, 146, .3), (14, 136, .7), (21, 126, 1.0), (17, 116, .9), (27, 106, 1.1), (24, 95, .9), (35, 84, .7), (33, 72, .5), (41, 60, .2)], [(27, 106, .7), (38, 109, .6), (45, 103, .5), (54, 106, .3)], [(21, 126, .5), (9, 121, .4), (4, 112, .3), (-3, 110, .1)],
          [(60, 150, .9), (58, 138, 1.0), (66, 126, .9), (61, 113, .7), (69, 101, .5), (67, 90, .2)], [(66, 126, .5), (76, 121, .4), (83, 110, .2)]]
SEEDS = {}
def facets(p, s, seed):
    """Broken stone: every cell of about `s` metres is its own tilted plane."""
    if (s, seed) not in SEEDS:
        rng = np.random.default_rng(seed); lo, hi = V(-100, -20, -55), V(125, 210, 115); n = int(np.prod((hi - lo) / s)); c = lo + rng.random((n, 3)) * (hi - lo); SEEDS[s, seed] = cKDTree(c), rng.normal(0, 1, (n, 3)), rng.random(n) - .5
    tree, tilt, lift = SEEDS[s, seed]; i = tree.query(p.reshape(-1, 3), workers=2)[1]; q = p.reshape(-1, 3); return (((q - tree.data[i]) * tilt[i]).sum(-1) * .15 + lift[i] * s * .22).reshape(p.shape[:-1]).astype(np.float32)
SIZE = 262  # metres of stone to a metre of hand
def real_hand():
    """A real left hand, open and at ease, turned to face the light. Returned as points on its skin with outward directions."""
    v, t = hands.pose('left', dict(index=(2, 10, 7), middle=(13, 17, 10), ring=(21, 23, 13), pinky=(13, 20, 12)), dict(index=-3, pinky=5), ((0, -6, 0), 4, 8))
    v = np.stack([-v[:, 0], -v[:, 2], -v[:, 1]], -1) * SIZE                      # fingers up, palm toward +z, thumb toward -x
    c, s_ = np.cos(-.30), np.sin(-.30); v = np.stack([v[:, 0], v[:, 1] * c - v[:, 2] * s_, v[:, 1] * s_ + v[:, 2] * c], -1)  # leaning back at the wrist
    m = trimesh.Trimesh(v, t, process=False).subdivide_loop(2); trimesh.repair.fix_normals(m)
    at, face = trimesh.sample.sample_surface(m, 400000, seed=4)
    corner = trimesh.triangles.points_to_barycentric(m.triangles[face], at); out = (m.vertex_normals[m.faces[face]] * corner[..., None]).sum(1)
    out /= np.linalg.norm(out, axis=1, keepdims=True); tree = cKDTree(at)
    g = np.stack(np.meshgrid(*[np.arange(a, b, 2.) for a, b in ((-40, 38), (-56, 64), (-36, 38))], indexing='ij'), -1); far, i = tree.query(g, workers=-1)
    return tree, at.astype(np.float32), out.astype(np.float32), (far * np.sign(((g - at[i]) * out[i]).sum(-1))).astype(np.float32)
SKIN = None
def hand(p):
    """Its left hand, open. Fingers up, palm toward +z, thumb toward -x. The wrist is at the origin."""
    global SKIN
    if SKIN is None: SKIN = real_hand()
    tree, at, out, rough = SKIN; q = p.reshape(-1, 3)
    # Exact close to the skin, roughly right further off: that is all the sculpting needs, and it is quick.
    d = map_coordinates(rough, ((q - V(-40, -56, -36)) / 2).T, order=1, mode='nearest'); near = np.abs(d) < 3.2
    far, i = tree.query(q[near], workers=-1); side = ((q[near] - at[i]) * out[i]).sum(-1)
    d[near] = np.where(far < .6, side, np.sign(side) * far); d = d.reshape(p.shape[:-1]).astype(np.float32)
    # Forearm: flat at the wrist, two sinews, then the muscle.
    q = p * V(1, 1, 1.28); arm = cone(q, (0, -52, -5), (0, -20, -4), 12.5, 9.6); arm = add(arm, cone(q, (0, -20, -4), (0, 3, -1), 9.6, 6.6), 5)
    for x in (-1.9, 1.5): arm = add(arm, cone(q, (x, -20, 5), (x * .7, 1, 4.6), 1.3, 1.0), 1.6)
    d = add(d, arm, 4.5)
    # A piece of the edge of the palm is gone.
    d = cut(d, egg(p, (13.5, 7, -1), (4, 5, 5), rz=.5) + 1.6 * noise(p, 2.4, 6), .5)
    return d + .10 * noise(p, 6, 71)
def hand_gold(p):
    """Bracelet: two cords and between them a row of rays, like the guard of the sword."""
    q = p - V(0, -8.6, -2.4); r, a, y = np.hypot(q[..., 0], q[..., 2] - q[..., 1] * .2), np.arctan2(q[..., 0], q[..., 2]), q[..., 1]
    d = np.hypot(np.maximum(np.abs(r - 8.4) - .35, 0), np.maximum(np.abs(y) - 2.2, 0)) - .15
    cords = np.hypot(r - 8.9, np.abs(y) - 2.5) - .55
    step = 2 * np.pi / 26; b = (a - np.round(a / step) * step) * r
    rays = np.maximum(np.abs(b) - np.clip(.62 * (2.4 - y) / 4.6, 0, 1), np.maximum(np.abs(y) - 2.2, np.abs(r - 9) - .45)) * .8
    return np.minimum(np.minimum(d, cords), rays)
def mesh(f, lo, hi, size, tris, near):
    ax = [np.arange(a, b + size, size, np.float32) for a, b in zip(lo, hi)]; d = np.empty([len(a) for a in ax], np.float32)
    for i, x in enumerate(ax[0]): d[i] = f(np.stack(np.meshgrid([x], ax[1], ax[2], indexing='ij'), -1).astype(np.float32))[0]
    v, t, _, _ = marching_cubes(d, 0, spacing=(size,) * 3); v = (v + V(*lo)).astype(np.float32)
    v, t = fast_simplification.simplify(v, t.astype(np.int32), target_count=tris); v = v.astype(np.float32); e = size * .6
    n = np.stack([f(v + V(*(np.eye(3)[k] * e))) - f(v - V(*(np.eye(3)[k] * e))) for k in range(3)], -1); n /= np.maximum(ln(n), 1e-6)[:, None]
    if ((np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]) * n[t[:, 0]]).sum(-1)).mean() < 0: t = t[:, ::-1]
    shade = np.ones(len(v), np.float32)
    for k in near: shade *= np.clip(.35 + .65 * f(v + n * k) / k, .3, 1)
    print(f.__name__, len(v), 'corners', len(t), 'triangles', v.min(0).round(), v.max(0).round()); return v, n, t, shade
def join(a, b):
    v, n, t, s = (np.concatenate([a[0], b[0]]), np.concatenate([a[1], b[1]]), np.concatenate([a[2], b[2] + len(a[0])]), np.concatenate([a[3], b[3]]))
    return v, n, t, s, len(a[0])
def pack(m, unit, uv=None):
    """Read by carve() in giant.ts. The directions and shade of corners with a place in the picture are left out: they come from it."""
    v, n, t, s, gold = m; assert len(v) < 65536; plain = t.max(1) < gold; tri, old = [], []; start = 0
    for part in (t[plain], t[~plain]): i, o = skin.renumber(part[skin.order(part, len(v))], start, len(v)); tri.append(i); old.append(o); start += len(o)
    k = 0 if uv is None else len(old[0]); gold = len(old[0]); old = np.concatenate(old); enc = lambda b: base64.b64encode(b).decode()
    return f"{{ unit: {unit}, gold: {gold}, uv: '{enc(skin.steps(uv[old[:k]])) if k else ''}', at: '{enc(skin.steps((v[old] / unit).round()))}', out: '{enc(skin.steps((n[old[k:]] * 63).round()))}', shade: '{enc(skin.steps((s[old[k:]] * 127).round()[:, None]))}', tri: '{enc(skin.newest(np.concatenate(tri)))}' }}"
def kept(name, make):
    """Slow steps are kept in the folder KEEP, if it is given. Empty it after changing a shape."""
    if 'KEEP' not in os.environ: return make()
    f = pathlib.Path(os.environ['KEEP']) / f'{name}.npy'
    if not f.exists(): np.save(f, make())
    return np.load(f)
def god():
    """The body and the head: carved together, the fine work kept in giant-skin.webp."""
    lo, hi, far = V(-98, -12, -52), V(122, 206, 112), 1.; mid = V(3, 164, 16); f = body
    d = kept('field', lambda: skin.field(f, lo, hi, .5, 5.)); face(lo); print('field', d.shape); rough = d[::2, ::2, ::2].copy()
    v, t, n = skin.carve(f, d, lo, .5, 23500, mid, 32, 2.3); print('body', len(v), 'corners', len(t), 'triangles'); c = v[t].mean(1); m = skin.unit(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]))
    q = turn(c, HEAD, rx=.36, ry=-.05); head = (np.linalg.norm(c - V(3, 160, 18), axis=1) < 36) & (q[:, 2] > -7) & (q[:, 1] > -36) & (m[:, 2] > -.75); chest = ~head & (c[:, 1] > 92); X = 1024
    own, t, uv = skin.unwrap(v, t, n, [(np.nonzero(head)[0], 0, 0, X), (np.nonzero(chest)[0], X, 0, X // 2), (np.nonzero(~head & ~chest)[0], X, X // 2, X // 2)], X); v, n = v[own], n[own]
    fine = STONE.d; local = lambda p: turn(p, HEAD, rx=.36, ry=-.05)
    def gold(p): return godhead.crack(local(p))[1] * (np.linalg.norm(p - mid, axis=1) < 40)
    def rain(p, m):
        rng = np.random.default_rng(9); top = np.nonzero((m[:, 1] > .15))[0]; high = np.linalg.norm(p - mid, axis=1) < 45; got = np.zeros(len(p), np.float32)
        for part, count, steps, stride, wide in ((high, 420, 260, .25, .6), (~high, 260, 220, .6, 1.8)):
            i = top[part[top]]; i = rng.choice(i, count); way = skin.fall(p[i].astype(np.float64), d, np.array(lo, float), .5, steps, stride).reshape(-1, 3); w = np.repeat(rng.uniform(.35, 1, count), steps) * np.tile(np.clip(np.linspace(0, 6, steps), 0, 1) * np.clip(np.linspace(3, 0, steps), 0, 1), count)
            j = np.nonzero(part)[0]; far, k = cKDTree(way).query(p[j], 8, distance_upper_bound=wide, workers=2); got[j] = (np.clip(1 - far / wide, 0, 1) ** .7 * np.append(w, 0)[k]).max(1)
        return got
    pic = skin.bake(f, v, t, n, uv, X * 3 // 2, X, [(d, lo, .5, .7, 7, mid), (rough, lo, 1., 5, 55, mid)], gold, rain); return v, n, t, (uv / [X * 1.5, X] * 4095).round(), pic
HERE = pathlib.Path(__file__).parents[2] / 'src/level'
def save(v, n, t, uv, pic, ring, hand_):
    """The picture, three parts side by side: x and y of the direction, each in plain grey, which keeps them sharp (z follows from them), and at half the size sky, gold and rain."""
    H, W = 896, 1344; X = pic.shape[1] // 2; small = lambda a, w, h: np.array(Image.fromarray((a * 255).round().astype(np.uint8)).resize((w, h), Image.LANCZOS)); sheet = np.full((H, W * 5 // 2, 3), 128, np.uint8)
    d = small(pic[:, :X], W, H); sheet[:, :W] = d[..., :1]; sheet[:, W:2 * W] = d[..., 1:2]; sheet[:H // 2, 2 * W:] = small(pic[:, X:], W // 2, H // 2)
    Image.fromarray(sheet).save(HERE / 'giant-skin.webp', quality=45, method=6, use_sharp_yuv=True); print((HERE / 'giant-skin.webp').stat().st_size // 1024, 'KB picture')
    out = HERE / 'giantData.ts'; old = out.read_text(); B = join((v, n, t, np.ones(len(v), np.float32)), ring)
    out.write_text('// Made by tools/assets/giant.py, read by carve() in giant.ts. Corners in units, place in giant-skin.webp (of 4095), outward directions, shade, triangles. Corners from `gold` on are gilded.\n/* eslint-disable */\nexport interface Sculpture { unit: number; gold: number; uv: string; at: string; out: string; shade: string; tri: string }\n'
        f"export const BODY: Sculpture = {pack(B, .02, uv)};\nexport const HAND: Sculpture = {hand_ or old[old.index('HAND: Sculpture = ') + 18:].rstrip().rstrip(';')};\n")
    print(out.stat().st_size // 1024, 'KB')
if __name__ == '__main__':
    made = god(); ring = halo()
    if 'KEEP' in os.environ: np.savez(os.environ['KEEP'] + '/full.npz', **dict(zip(('v', 'n', 't', 'uv', 'pic', 'hv', 'hn', 'ht', 'hs'), made + ring)))
    save(*made, ring, pack(join(mesh(hand, (-34, -48, -28), (30, 56, 30), .42, 11000, (1.0, 2.6, 7)), mesh(hand_gold, (-12, -17, -16), (12, -3, 11), .22, 3000, (1,))), .004) if 'hand' in sys.argv else '')
