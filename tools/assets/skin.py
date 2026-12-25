"""Carves a shape given by distances into few triangles, and keeps the lost detail in one picture:
left half the outward direction (r, g, b), right half: open sky, gold light, rain. Used by giant.py for the god's body."""
import numpy as np, numba as nb, xatlas, fast_simplification
from scipy.ndimage import distance_transform_edt
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
unit = lambda n: n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-6)
def slope(f, p, e): return unit(np.stack([f(p + np.eye(3, dtype=np.float32)[k] * e) - f(p - np.eye(3, dtype=np.float32)[k] * e) for k in range(3)], -1))
def many(f, p, n=400000): return np.concatenate([f(p[i:i + n]) for i in range(0, len(p), n)])
def field(f, lo, hi, step, far=9.):
    """Distances on a grid, worked out only near the surface."""
    B = 8; n = [int(np.ceil((b - a) / step / B)) * B + 1 for a, b in zip(lo, hi)]; ax = [a + step * np.arange(k, dtype=np.float32) for a, k in zip(lo, n)]
    c = np.stack(np.meshgrid(*[a[::B] for a in ax], indexing='ij'), -1).astype(np.float32); rough = many(f, c.reshape(-1, 3)).reshape(c.shape[:3])
    d = np.empty(n, np.float32); o = np.arange(B + 1); near = []
    for i in range(c.shape[0] - 1):
        for j in range(c.shape[1] - 1):
            for k in range(c.shape[2] - 1):
                r = rough[i:i + 2, j:j + 2, k:k + 2]; s = np.s_[i * B:i * B + B + 1, j * B:j * B + B + 1, k * B:k * B + B + 1]
                if np.abs(r).min() < far or r.min() * r.max() < 0: near.append((i, j, k))
                d[s] = r.mean()
    for i in range(0, len(near), 800):
        part = np.array(near[i:i + 800]) * B; g = np.stack(np.meshgrid(o, o, o, indexing='ij'), -1).reshape(1, -1, 3) + part[:, None]; q = (np.array(lo) + g * step).astype(np.float32).reshape(-1, 3); g = g.reshape(-1, 3); d[g[:, 0], g[:, 1], g[:, 2]] = f(q)
    return d
def carve(f, d, lo, step, tris, mid, reach, gain):
    """Cuts the shape, giving `gain` times finer triangles within `reach` of `mid`."""
    from scipy.ndimage import label; part, k = label(d < 0); d = np.where((part > 0) & (part != np.bincount(part.ravel())[1:].argmax() + 1), .3, d)  # one piece, no crumbs
    v, t, _, _ = marching_cubes(d, 0, spacing=(step,) * 3); v = (v + lo).astype(np.float32); q = v - mid; r = np.linalg.norm(q, axis=1, keepdims=True); more = (gain - 1) * reach
    w = np.where(r < reach, r * gain, r + more) / np.maximum(r, 1e-6); w, t = fast_simplification.simplify((q * w).astype(np.float32), t.astype(np.int32), target_count=tris, agg=7)
    r = np.linalg.norm(w, axis=1, keepdims=True); v = (np.where(r < reach * gain, r / gain, r - more) / np.maximum(r, 1e-6) * w + mid).astype(np.float32)
    for _ in range(3): v = v - (slope(f, v, .3) * np.clip(f(v), -.25, .25)[:, None]).astype(np.float32)
    n = slope(f, v, .5)
    if (np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]) * n[t[:, 0]]).sum() < 0: t = t[:, ::-1]
    # Drop crumbs that touch nothing.
    import trimesh; m = trimesh.Trimesh(v, t, process=False); parts = trimesh.graph.connected_components(m.face_adjacency, nodes=np.arange(len(t))); keep = np.concatenate([p for p in parts if len(p) > 60]); t = t[keep]
    u, back = np.unique(t, return_inverse=True); return v[u], back.reshape(-1, 3), n[u]
def unwrap(v, t, n, groups, H):
    """groups: (triangles, x, y, size) in texels of a picture H high. Returns the corners split along the seams."""
    new, tri, uv = [], [], []; at = 0
    for own, x, y, size in groups:
        a = xatlas.Atlas(); u, back = np.unique(t[own], return_inverse=True); a.add_mesh(v[u], back.reshape(-1, 3).astype(np.uint32), n[u].astype(np.float32))
        c, p = xatlas.ChartOptions(), xatlas.PackOptions(); c.max_iterations = 3; c.normal_deviation_weight = 1.2; c.max_cost = 3.; p.padding = 5; p.resolution = size; p.bruteForce = True; a.generate(c, p)
        m, i, w = a[0]; print('  charts', a.chart_count, 'pages', a.atlas_count, a.width, a.height, 'used', round(a.utilization, 2)); assert a.atlas_count <= 1
        k = min((size - 4) / (max(a.width, a.height)), 9); uv.append(w * [a.width, a.height] * k + [x + 2, y + 2]); new.append(u[m]); tri.append(i.astype(int) + at); at += len(m)
    return np.concatenate(new), np.concatenate(tri), np.concatenate(uv)
@nb.njit(cache=True)
def spread(uv, t, W, H):
    who = np.full((H, W), -1, np.int32); w = np.zeros((H, W, 3), np.float32)
    for k in range(len(t)):
        a, b, c = uv[t[k, 0]], uv[t[k, 1]], uv[t[k, 2]]; ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(ar) < 1e-9: continue
        for y in range(max(int(min(a[1], b[1], c[1])) - 1, 0), min(int(max(a[1], b[1], c[1])) + 2, H)):
            for x in range(max(int(min(a[0], b[0], c[0])) - 1, 0), min(int(max(a[0], b[0], c[0])) + 2, W)):
                X, Y = x + .5, y + .5; u = ((b[0] - X) * (c[1] - Y) - (b[1] - Y) * (c[0] - X)) / ar; q = ((c[0] - X) * (a[1] - Y) - (c[1] - Y) * (a[0] - X)) / ar; r = 1 - u - q
                if min(u, q, r) >= -.02 and (who[y, x] < 0 or min(u, q, r) >= 0): who[y, x] = k; w[y, x, 0] = u; w[y, x, 1] = q; w[y, x, 2] = r
    return who, w
@nb.njit(cache=True, fastmath=True)
def look(d, lo, step, x, y, z):
    x, y, z = (x - lo[0]) / step, (y - lo[1]) / step, (z - lo[2]) / step; i, j, k = int(x), int(y), int(z)
    if x < 0 or y < 0 or z < 0 or i >= d.shape[0] - 1 or j >= d.shape[1] - 1 or k >= d.shape[2] - 1: return 5.
    x -= i; y -= j; z -= k
    return ((d[i, j, k] * (1 - x) + d[i + 1, j, k] * x) * (1 - y) + (d[i, j + 1, k] * (1 - x) + d[i + 1, j + 1, k] * x) * y) * (1 - z) + ((d[i, j, k + 1] * (1 - x) + d[i + 1, j, k + 1] * x) * (1 - y) + (d[i, j + 1, k + 1] * (1 - x) + d[i + 1, j + 1, k + 1] * x) * y) * z
@nb.njit(cache=True, fastmath=True)
def sky(p, n, d, lo, step, dirs, start, reach):
    """How much open sky each point sees. Light from above counts most, but some comes up from the sea."""
    r = np.empty(len(p), np.float32)
    for i in range(len(p)):
        got = all_ = 0.
        for k in range(len(dirs)):
            c = n[i, 0] * dirs[k, 0] + n[i, 1] * dirs[k, 1] + n[i, 2] * dirs[k, 2]
            if c <= .05: continue
            w = c * (.75 + .25 * dirs[k, 1]); all_ += w; s = start; open_ = 1.
            while s < reach:
                h = look(d, lo, step, p[i, 0] + n[i, 0] * start * .6 + dirs[k, 0] * s, p[i, 1] + n[i, 1] * start * .6 + dirs[k, 1] * s, p[i, 2] + n[i, 2] * start * .6 + dirs[k, 2] * s)
                if h < .02: open_ = min(s / reach, 1.) ** .8; break
                s += max(h * .8, step * .7)
            got += w * open_
        r[i] = got / max(all_, 1e-6)
    return r
def bake(f, v, t, n, uv, W, H, fields, gold, rain):
    """fields: [(grid, lo, step, first step, reach)], fine to rough. gold(p), rain(p, n): pictures of their own."""
    who, w = spread(uv, t, W, H); on = who >= 0; q = t[who[on]]; b = w[on][:, :, None]; p = (v[q] * b).sum(1).astype(np.float32); m = unit((n[q] * b).sum(1)).astype(np.float32); print('  texels', len(p), 'of', W * H)
    # From just outside, look inward for the true surface.
    s = np.full(len(p), 1.1, np.float32); hit = np.zeros(len(p), bool); low = many(f, p + m * 1.1)
    for step in np.arange(.95, -1.3, -.15):
        left = np.nonzero(~hit)[0]; g = many(f, p[left] + m[left] * np.float32(step)); y = (g <= 0) & (low[left] > 0); i = left[y]; s[i] = step + .15 * np.clip(-g[y] / (low[i] - g[y]), 0, 1); hit[i] = True; low[left] = g
    s[~hit] = 0; at = p + m * s[:, None]; e = np.where(np.linalg.norm(at - fields[0][5], axis=1) < 45, .16, .4).astype(np.float32); out = np.empty_like(at)
    for x in np.unique(e): out[e == x] = many(lambda c: slope(f, c, x), at[e == x])
    i = np.arange(48) + .5; a = np.arccos(1 - 2 * i / 48); h = np.pi * (1 + 5 ** .5) * i; dirs = np.stack([np.cos(h) * np.sin(a), np.cos(a), np.sin(h) * np.sin(a)], -1); open_ = np.ones(len(p), np.float32)
    for grid, lo, step, start, reach, _ in fields: open_ *= sky(at.astype(np.float64), out.astype(np.float64), grid, np.array(lo, float), step, dirs, start, reach) ** .9
    a = np.zeros((H, W, 3), np.float32); c = np.zeros((H, W, 3), np.float32); a[on] = out * .5 + .5; c[on] = np.stack([open_, gold(at), rain(at, out)], -1)
    near = distance_transform_edt(~on, return_distances=False, return_indices=True); return np.clip(np.hstack([a[near[0], near[1]], c[near[0], near[1]]]), 0, 1)
@nb.njit(cache=True, fastmath=True)
def fall(p, d, lo, step, steps, stride):
    """Drops that run down the stone."""
    path = np.empty((len(p), steps, 3), np.float32); e = step * .75
    for i in range(len(p)):
        x, y, z = p[i]
        for k in range(steps):
            h = look(d, lo, step, x, y, z); a = look(d, lo, step, x + e, y, z) - look(d, lo, step, x - e, y, z); b = look(d, lo, step, x, y + e, z) - look(d, lo, step, x, y - e, z); c = look(d, lo, step, x, y, z + e) - look(d, lo, step, x, y, z - e); m = (a * a + b * b + c * c) ** .5 + 1e-9; a, b, c = a / m, b / m, c / m
            x -= a * h; y -= b * h; z -= c * h; gx, gy, gz = a * b, b * b - 1, c * b; m = (gx * gx + gy * gy + gz * gz) ** .5 + 1e-6; x += gx / m * stride; y += gy / m * stride; z += gz / m * stride; path[i, k, 0] = x; path[i, k, 1] = y; path[i, k, 2] = z
    return path
def order(t, n):
    """Triangles in a row where each shares corners with the last ones: quicker to draw, and far smaller once packed."""
    near = [[] for _ in range(n)]
    for i, f in enumerate(t):
        for c in f: near[c].append(i)
    live = [len(a) for a in near]; used = np.zeros(len(t), bool); out = []; last = []; nxt = 0
    while len(out) < len(t):
        best, most = -1, -1.
        for p, c in enumerate(reversed(last[-24:])):
            for f in near[c]:
                if not used[f]:
                    k = sum(10. for w in t[f] if w in last[-24:]) - p * .1 + sum(4 / live[w] for w in t[f])
                    if k > most: most, best = k, f
        if best < 0:
            while used[nxt]: nxt += 1
            best = nxt
        used[best] = True; out.append(best)
        for w in t[best]:
            live[w] -= 1
            if w in last: last.remove(w)
            last.append(w)
        last = last[-32:]
    return np.array(out)
def renumber(t, start, n):
    """New numbers for the corners of `t`, in the order they are met. Returns triangles and which old corner each new one is."""
    seen = np.full(n, -1); old = []
    for c in t.ravel():
        if seen[c] < 0: seen[c] = start + len(old); old.append(c)
    return seen[t], np.array(old)
def steps(a):
    """Whole numbers as differences down each column, small ones first of all: low bytes, then high bytes."""
    a = np.atleast_2d(a.T).astype(np.int64); d = np.diff(a, axis=1, prepend=0); d = (d << 1) ^ (d >> 63); assert d.max() < 65536; return d.astype('<u2').ravel().view('u1').reshape(-1, 2).T.tobytes()
def newest(t):
    """Corners counted back from the newest one yet used."""
    top = 0; out = []
    for c in t.ravel():
        out.append(top - c); top = max(top, c + 1)
    return np.array(out).astype('<u2').view('u1').reshape(-1, 2).T.tobytes()
