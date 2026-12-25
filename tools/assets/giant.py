"""Sculpts the fallen god: python3 tools/assets/giant.py. Needs numpy, scipy, trimesh, scikit-image, fast-simplification.
One solid shape, blended from simple ones, cut into triangles here so the phone only loads the result: src/level/giantData.ts
Metres. y = 0 is the sea. Looks along +z, its left is +x."""
import base64, pathlib
import numpy as np
import fast_simplification, trimesh
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
import hands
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
    """Bowed toward the ship. Local: chin at -20, crown at 21, nose along +z."""
    q = turn(p, HEAD, rx=.36, ry=-.05); sym = q.copy(); sym[..., 0] = np.abs(q[..., 0])
    d = egg(q, (0, 4, -3), (15, 18, 18)); d = add(d, egg(q, (0, -9, 3), (11, 13, 12)), 6)
    d = add(d, egg(sym, (8, -2, 8), (5, 5, 5)), 5)                              # cheekbones
    d = add(d, cone(sym, (0, 5.5, 14.5), (10, 5, 10.5), 2.4, 2), 3)             # brow
    d = cut(d, egg(sym, (5.6, 1.2, 15), (4, 2.6, 4)), 2)                       # sockets
    d = add(d, egg(sym, (5.6, .9, 11), (3, 1.9, 2.4)), .8)                     # shut eyes
    d = add(d, cone(q, (0, 5, 14.5), (0, -4, 18.6), 1.6, 2.5), 2); d = add(d, egg(sym, (2, -4.4, 16.4), (1.8, 1.5, 2)), 1)
    d = add(d, egg(q, (0, -8.6, 14.2), (4.6, 1.2, 2)), 1); d = add(d, egg(q, (0, -10.9, 13.9), (3.8, 1.3, 2)), 1)
    beard = add(egg(q, (0, -17, 9), (10.5, 9, 7.5)), cone(q, (0, -20, 9), (0, -36, 10), 7.5, 2.5), 5)
    beard = beard + .9 * np.sin(q[..., 0] * 1.5 + 1.2 * np.sin(q[..., 1] * .25)); beard = cut(beard, egg(q, (0, -8.5, 17), (6, 3.6, 5)), 2)
    d = add(d, beard, 2)
    hair = egg(q, (0, 7, -5), (18, 18, 19)) + 1.0 * np.sin(np.arctan2(q[..., 0], q[..., 1] + 4) * 17 + q[..., 2] * .25)
    hair = cut(hair, egg(q, (0, -3, 17), (12.5, 16, 14)), 3); hair = add(hair, cone(sym, (15, 2, -5), (15, -24, -6), 6, 4) + .8 * np.sin(q[..., 0] * 1.8 + q[..., 2]), 4)
    d = add(d, hair, 1.5)
    # A piece of the brow and cheek broke away long ago.
    return cut(d, box(q, (-15, 15, 11), (9, 11, 9), 1, rz=.5, ry=.4) + 2 * noise(q, 4, 5), 1.2)
def halo(p):
    """The broken ring behind the head, and its rays."""
    q = turn(p, (3, 172, -8), rx=.12); r, a = np.hypot(q[..., 0], q[..., 1]), np.arctan2(q[..., 0], q[..., 1])
    d = np.hypot(np.maximum(np.abs(r - 41) - 2.2, 0), np.maximum(np.abs(q[..., 2]) - 1.5, 0)) - .8
    step = 2 * np.pi / 24; k = np.round(a / step); b = a - k * step; long = np.where(k.astype(int) % 2 == 0, 62, 54)
    x, y = r * np.sin(b), r * np.cos(b)
    ray = np.maximum(np.abs(x) - np.clip(2.3 * (long - y) / 16, 0, 2.3), np.maximum(np.maximum(44 - y, y - long), np.abs(q[..., 2]) - 1.3)) * .8
    d = np.minimum(d, ray)
    return np.maximum(d, -(np.abs(a - .95) - .32 + .08 * np.sin(r)) * 35)      # the part that fell
def body(p):
    s = p.copy(); s[..., 0] = np.abs(p[..., 0])
    d = cone(p, (0, -30, -4), (0, 45, -2), 42, 36); d = add(d, egg(p, (0, 98, -2), (47, 48, 31)), 22)
    d = add(d, cone(s, (0, 138, -8), (44, 133, -6), 17, 17), 14)                # shoulders
    d = add(d, egg(s, (20, 113, 20), (23, 17, 13)), 9)                          # chest
    d = add(d, egg(s, (9, 72, 27), (9, 9, 7)), 6); d = add(d, egg(s, (9, 52, 29), (9, 9, 7)), 6); d = add(d, egg(s, (9, 32, 32), (9, 10, 7)), 6)
    d = cut(d, cone(p, (0, 122, 36), (0, 30, 43), 2.4, 2), 5)
    d = add(d, cone(p, (0, 138, -2), (2, 160, 10), 17, 14), 8)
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
    d = add(d, face(p), 5)
    # Time: blocks gone from the flank, cracks, pits.
    d = cut(d, box(p, (50, 88, 12), (12, 13, 11), 1, rz=.4, ry=.7, rx=.3) + 7 * noise(p, 9, 11), 2)
    return d + .8 * noise(p, 13, 31) + .4 * noise(p, 5, 32)
def body_gold(p): return halo(p) + .5 * noise(p, 5, 41)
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
def pack(m, unit):
    v, n, t, s, gold = m; assert len(v) < 65536
    enc = lambda a: base64.b64encode(a.tobytes()).decode()
    return f"{{ unit: {unit}, gold: {gold}, at: '{enc((v / unit).round().astype('<i2'))}', out: '{enc((n * 127).round().astype('i1'))}', shade: '{enc((s * 255).astype('u1'))}', tri: '{enc(t.astype('<u2'))}' }}"
if __name__ == '__main__':
    B = join(mesh(body, (-98, -12, -52), (122, 200, 112), 1.5, 11000, (3, 8, 18)), mesh(body_gold, (-64, 105, -24), (70, 238, 10), 1.0, 1700, (3,)))
    H = join(mesh(hand, (-34, -48, -28), (30, 56, 30), .42, 11000, (1.0, 2.6, 7)), mesh(hand_gold, (-12, -17, -16), (12, -3, 11), .22, 3000, (1,)))
    out = pathlib.Path(__file__).parents[2] / 'src/level/giantData.ts'
    out.write_text('// Made by tools/assets/giant.py. Corners in units, outward directions, shade, triangles. Corners from `gold` on are gilded.\n/* eslint-disable */\nexport interface Sculpture { unit: number; gold: number; at: string; out: string; shade: string; tri: string }\n'
        f'export const BODY: Sculpture = {pack(B, .01)};\nexport const HAND: Sculpture = {pack(H, .004)};\n')
    print(out.stat().st_size // 1024, 'KB')
