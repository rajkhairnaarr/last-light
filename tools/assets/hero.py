"""The one who carries the sword: MakeHuman's body (CC0) in fitted armour, hooded. Writes src/render/heroData.ts.
python3 tools/assets/hero.py [preview.npz]"""
import base64, gzip, json, sys
from pathlib import Path
import numpy as np, fast_simplification
from scipy.spatial import cKDTree
import scipy.sparse as sp

ROOT = Path(__file__).resolve().parents[2]; SRC = ROOT / 'tools/assets/human'
read = lambda n: gzip.open(SRC / (n + '.gz'), 'rt').read()
V, F, group = [], [], ''
for line in read('base.obj').splitlines():
    if line.startswith('v '): V.append([float(x) for x in line.split()[1:4]])
    elif line.startswith('g '): group = line[2:].strip()
    elif line.startswith('f ') and group == 'body':
        q = [int(p.split('/')[0]) - 1 for p in line.split()[1:]]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]] if len(q) == 4 else [q]
V, F = np.array(V), np.array(F)
for name, amount in [('male', 1), ('muscle', 0.62), ('tall', 0.35), ('heroic', 0.9)]:
    for line in read(name + '.target').splitlines():
        p = line.split()
        if len(p) == 4 and p[0].isdigit(): V[int(p[0])] += amount * np.array([float(x) for x in p[1:]])
rig = json.loads(read('default.mhskel')); W = json.loads(read('default_weights.mhw'))['weights']
joint = lambda b, end='head': V[rig['joints'][rig['bones'][b][end]]].mean(0)
used = np.unique(F); low, high = V[used, 1].min(), V[used, 1].max(); K = 1.86 / (high - low)
P = lambda x: (x - [0, low, 0]) * K
J = {(b, e): P(joint(b, e)) for b in rig['bones'] for e in ('head', 'tail')}
V = P(V); n = len(V)
full = sp.lil_matrix((n, len(rig['bones']))); index = {b: i for i, b in enumerate(rig['bones'])}
for b, pairs in W.items():
    for i, w in pairs: full[i, index[b]] = w
full = full.tocsr()
def rot(axis, a):
    x, y, z = axis / np.linalg.norm(axis); c, s = np.cos(a), np.sin(a); t = 1 - c
    return np.array([[t*x*x+c, t*x*y-s*z, t*x*z+s*y], [t*x*y+s*z, t*y*y+c, t*y*z-s*x], [t*x*z-s*y, t*y*z+s*x, t*z*z+c]])

# Fingers: a fist for the sword, a loose hand on the other side.
grip = {}
for side, curl in (('R', (74, 86, 60)), ('L', (22, 28, 20))):
    a, b = J[f'finger2-1.{side}', 'head'], J[f'finger5-1.{side}', 'head']; wrist = J[f'wrist.{side}', 'head']; across = b - a
    axis = across / np.linalg.norm(across); along = (a + b) / 2 - wrist; palm = np.cross(axis, along)
    # The thumb lies on the palm side.
    if np.dot(J[f'finger1-3.{side}', 'tail'] - (a + b) / 2, palm) < 0: palm = -palm
    sign = 1 if np.dot(np.cross(axis, along), palm) > 0 else -1; tips = []
    M = {}
    for f in (1, 2, 3, 4, 5):
        R, at = np.eye(3), None; T = np.eye(4)
        for k in (1, 2, 3):
            h = J[f'finger{f}-{k}.{side}', 'head']; ax = axis if f > 1 else np.cross(along, palm) * 0 + (-along / np.linalg.norm(along) * 0.6 + axis * 0.4)
            ang = np.radians(curl[k - 1]) * sign * (1 if f > 1 else 0.42)
            L = np.eye(4); r = rot(ax, ang); L[:3, :3] = r; L[:3, 3] = h - r @ h; T = T @ L; M[f'finger{f}-{k}.{side}'] = T.copy()
        if f > 1: t = T @ np.append(J[f'finger{f}-2.{side}', 'head'], 1); tips.append((t[:3] + J[f'finger{f}-1.{side}', 'head']) / 2)
    moved = V.copy()
    for b, T in M.items():
        w = np.asarray(full[:, index[b]].todense()).ravel(); on = w > 0
        moved[on] += w[on, None] * ((V[on] @ T[:3, :3].T + T[:3, 3]) - V[on])
    V = moved
    grip[side] = (np.mean(tips, 0) + palm / np.linalg.norm(palm) * 0.022, -axis)

BONES = ['hips', 'spine', 'chest', 'neck', 'head'] + [b + s for s in 'LR' for b in ('collar', 'arm', 'fore', 'hand', 'thigh', 'shin', 'foot')]
def home(b):
    s = b[-1] if b[-2:-1] == '.' else ''; c = b.split('.')[0]
    for key, to in (('clavicle', 'collar'), ('shoulder', 'arm'), ('upperarm', 'arm'), ('lowerarm', 'fore'), ('wrist', 'hand'), ('metacarpal', 'hand'), ('finger', 'hand'), ('upperleg', 'thigh'), ('lowerleg', 'shin'), ('foot', 'foot'), ('toe', 'foot')):
        if c.startswith(key): return to + s
    if c in ('root', 'pelvis'): return 'hips'
    if c in ('spine05', 'spine04', 'spine03'): return 'spine'
    if c in ('spine02', 'spine01', 'breast'): return 'chest'
    return 'neck' if c.startswith('neck') else 'head'
S = np.zeros((n, len(BONES)))
for b, i in index.items(): S[:, BONES.index(home(b))] += np.asarray(full[:, i].todense()).ravel()
S /= np.maximum(S.sum(1, keepdims=True), 1e-9)
j = {'hips': J['root', 'head'], 'spine': J['spine04', 'head'], 'chest': J['spine02', 'head'], 'neck': J['neck01', 'head'], 'head': J['head', 'head']}
for s in 'LR':
    for b, m in (('collar', 'clavicle'), ('arm', 'upperarm01'), ('fore', 'lowerarm01'), ('hand', 'wrist'), ('thigh', 'upperleg01'), ('shin', 'lowerleg01'), ('foot', 'foot')): j[b + s] = J[f'{m}.{s}', 'head']
    j['tip' + s] = J[f'finger3-1.{s}', 'head']; j['toe' + s] = J[f'toe2-1.{s}', 'tail']
j['crown'] = J['head', 'tail']

def normals(v, f):
    c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); m = np.zeros_like(v)
    for k in range(3): np.add.at(m, f[:, k], c)
    return m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-12)
def smooth(v, f, x, rounds):
    e = np.vstack([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); A = sp.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (len(v), len(v))).tocsr(); A.data[:] = 1
    d = np.asarray(A.sum(1)).ravel()
    for _ in range(rounds): x = 0.4 * x + 0.6 * (A @ x) / np.maximum(d, 1)[:, None]
    return x
def tidy(v, f, *extra):
    u, inv = np.unique(f, return_inverse=True); return (v[u], inv.reshape(-1, 3), *[x[u] for x in extra])
def clip(v, f, s, g):
    """Keeps where g >= 0, cutting triangles cleanly."""
    v, s, g, out = list(v), list(s), list(g), []; seen = {}
    def cross(a, b):
        key = (min(a, b), max(a, b))
        if key not in seen:
            t = g[a] / (g[a] - g[b]); v.append(v[a] + (v[b] - v[a]) * t); s.append(s[a] + (s[b] - s[a]) * t); g.append(0.0); seen[key] = len(v) - 1
        return seen[key]
    for t in f:
        ins = [g[i] >= 0 for i in t]; c = sum(ins)
        if c == 3: out.append(list(t))
        elif c:
            k = ins.index(True) if c == 1 else ins.index(False); a, b, d = t[k], t[(k + 1) % 3], t[(k + 2) % 3]; p, q = cross(a, b), cross(a, d)
            if c == 1: out.append([a, p, q])
            else: out += [[p, b, d], [p, d, q]]
    v, f, s, g = tidy(np.array(v), np.array(out), np.array(s), np.array(g)); return v, f, s, g
def thin(v, f, s, count):
    """Fewer triangles; bone weights follow from the nearest old point."""
    if len(f) <= count: return v, f, s
    a, b = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int32), target_count=count); return tidy(a, b, s[cKDTree(v).query(a)[1]])
def rim(v, f, m, thick):
    """Gives a plate its thickness: a wall inward along its open edge."""
    e = np.vstack([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); has = {tuple(x) for x in e}; edge = [x for x in has if (x[1], x[0]) not in has]
    ring = sorted({i for x in edge for i in x}); o = {i: len(v) + k for k, i in enumerate(ring)}
    return np.vstack([v, v[ring] - m[ring] * thick]), np.vstack([f, *[[[b, a, o[a]], [b, o[a], o[b]]] for a, b in edge]]) if edge else f, ring

body, bf, bs = tidy(V, F, S)
pieces = []
def keep(v, f, s, kind, soft=True):
    pieces.append((v, f, s, np.full(len(v), kind)))
# Kinds: 0 dark cloth and leather, 1 steel, 2 gold, 3 skin, 4 cloak.
N = normals(body, bf); even = smooth(body, bf, body, 14); EN = smooth(body, bf, normals(even, bf), 3); EN /= np.linalg.norm(EN, axis=1, keepdims=True)
w = lambda *names: sum(bs[:, BONES.index(b)] for b in names)
def t(a, b): d = j[b] - j[a]; return ((body - j[a]) @ d) / (d @ d)
def off(a, b):
    d = j[b] - j[a]; d = d / np.linalg.norm(d); x = body - j[a]; x = x - np.outer(x @ d, d); return x / np.maximum(np.linalg.norm(x, axis=1, keepdims=True), 1e-9)
def plate(g, lift, kind=1, count=700, band=0.0, shape=None):
    """A piece of armour: the calm body surface where g >= 0, lifted off the skin."""
    if shape is None: shape = even + EN * lift
    v, f, s, gg = clip(shape, bf, bs, np.minimum(g, 1))
    v, f, s = thin(v, f, s, count); m = normals(v, f); a, b, ring = rim(v, f, m, 0.013); keep(a, b, np.vstack([s, s[ring]]), kind)
    if band:
        v, f, s, _ = clip(shape + EN * 0.004, bf, bs, np.minimum(g, 1)); 
        g2 = clip(shape, bf, bs, np.minimum(g, 1))[3]; v, f, s, _ = clip(v, f, s, band - g2); v, f, s = thin(v, f, s, count // 4); m = normals(v, f); a, b, ring = rim(v, f, m, 0.008); keep(a, b, np.vstack([s, s[ring]]), 2)

x, y, z = body.T; fwd = EN[:, 2]
skin = thin(body, bf, bs, 7600)
kind = np.where((skin[2][:, BONES.index('head')] > 0.5), 3, 0); pieces.append((*skin, kind))
top = j['neck'][1]; waist = j['spine'][1]
# Chest and back in two layers, waist open for movement.
sleeve = np.minimum(1 - 1.6 * w('armL', 'armR'), 1)
neckline = top + 0.012 - y - np.maximum(0, 0.06 - np.abs(x)) * 0.8 * (z > 0)
plate(np.minimum.reduce([(y - (waist + 0.10 + 0.28 * np.abs(x))) * 6, neckline * 6, sleeve * 0.7]), 0.020, 1, 1900, 0.06)
plate(np.minimum((y - waist + 0.05 + 0.18 * np.abs(x) * 0) * 6, (waist + 0.16 + 0.2 * np.abs(x) - y) * 6), 0.010, 0, 700)
belt = j['hips'][1] + 0.045; plate(np.minimum((y - belt + 0.03) * 8, (belt + 0.03 - y) * 8), 0.022, 2, 420)
for s in 'LR':
    sx = 1 if j['arm' + s][0] > 0 else -1; u = t('arm' + s, 'fore' + s); arm = w('arm' + s, 'collar' + s, 'chest')
    up = off('arm' + s, 'fore' + s)[:, 1]
    reach = np.where((x * sx > abs(j['arm' + s][0]) - 0.055), 1, -1) * 0.5
    side = (x * sx - (abs(j['arm' + s][0]) - 0.05)) * 6
    for a, b, lift in ((-0.4, 0.26, 0.046), (0.16, 0.46, 0.030)):
        plate(np.minimum.reduce([(b + 0.16 * up - u) * 1.6, (u - a) * 1.6, side, (up + 0.55) * 0.5, (y - 1.0) * 5]), lift, 1, 420, 0.05)
    u = t('fore' + s, 'hand' + s); on = w('fore' + s, 'hand' + s, 'arm' + s) - 0.5
    plate(np.minimum.reduce([u - 0.10, 0.97 - u, on]), 0.013, 1, 620, 0.055)
    u = t('thigh' + s, 'shin' + s); on = w('thigh' + s, 'shin' + s) - 0.4; front = off('thigh' + s, 'shin' + s)[:, 2]; out = off('thigh' + s, 'shin' + s)[:, 0] * sx
    plate(np.minimum.reduce([u - 0.22 - 0.1 * (1 - front), 0.88 - u, on, (front * 0.8 + out * 0.7 - 0.12) * 0.5]), 0.016, 1, 460, 0.05)
    u = t('shin' + s, 'foot' + s); on = w('shin' + s, 'thigh' + s, 'foot' + s) - 0.5; front = off('shin' + s, 'foot' + s)[:, 2]
    plate(np.minimum.reduce([u + 0.13 * front, 0.98 - u, on, (front + 0.75) * 0.6]), 0.016, 1, 620, 0.05)
    # Boots: the calm surface swallows the toes.
    foot = smooth(body, bf, np.where((w('foot' + s) > 0.3)[:, None], body, even), 30)
    plate(w('foot' + s) - 0.12, 0.014, 0, 420, 0, foot + EN * 0.016)

# The hood: cloth from the shoulders up over the head, deep enough that no face shows. Kind 4.
rows, cols, hv, hs = 18, 40, [], []
hx, hy, hz = j['head']; crown = j['crown'][1]
for a in range(rows):
    q = a / (rows - 1); y0 = top - 0.075 + (crown + 0.045 - top + 0.075) * np.sin(min(q / 0.94, 1) * np.pi / 2) ** 0.92
    wide = np.interp(q, [0, 0.16, 0.34, 0.6, 0.8, 0.93, 1], [0.225, 0.155, 0.115, 0.128, 0.113, 0.066, 0.004]); deep = np.interp(q, [0, 0.16, 0.34, 0.6, 0.8, 0.93, 1], [0.150, 0.120, 0.112, 0.142, 0.130, 0.080, 0.004])
    mid = np.interp(q, [0, 0.3, 0.6, 0.85, 1], [-0.022, 0.0, 0.008, 0.012, 0.020]) + hz * 0.6
    gap = np.interp(q, [0, 0.12, 0.3, 0.55, 0.78, 0.9, 1], [0.10, 0.26, 0.58, 0.74, 0.62, 0.34, 0.0])
    for b in range(cols):
        u = b / (cols - 1) * 2 - 1; ang = u * (np.pi - gap); lip = max(0, (abs(u) - 0.72) / 0.28)
        fold = 0.006 * np.sin(u * 23 + q * 5) * (1 - q) + 0.004 * np.sin(u * 11 - q * 9)
        px = np.sin(ang) * (wide + fold) + np.sign(u) * lip ** 2 * 0.012; pz = mid - np.cos(ang) * (deep + fold) + lip ** 1.5 * 0.055 * np.interp(q, [0, 0.3, 0.6, 0.9], [0, 0.4, 1, 1.2])
        drop = 0.05 * lip * np.interp(q, [0, 0.5, 1], [0, 0, 1]) - 0.03 * (1 - q) ** 6 * np.cos(ang * 2)
        hv.append([px, y0 - drop, pz]); r = np.zeros(len(BONES)); k = np.clip((q - 0.08) / 0.34, 0, 1); r[BONES.index('chest')] = 1 - k; r[BONES.index('head')] = k; hs.append(r)
hf = [t for a in range(rows - 1) for b in range(cols - 1) for i in [a * cols + b] for t in ([i, i + 1, i + cols + 1], [i, i + cols + 1, i + cols])]
hv, hf, hs = np.array(hv), np.array(hf), np.array(hs)
if (normals(hv, hf)[cols * 9 + cols // 2, 2]) > 0: hf = hf[:, ::-1]
keep(hv, hf, hs, 4)
v = np.vstack([p[0] for p in pieces]); s = np.vstack([p[2] for p in pieces]); k = np.concatenate([p[3] for p in pieces]); m = np.vstack([normals(p[0], p[1]) for p in pieces])
at, f = 0, []
for p in pieces: f.append(p[1] + at); at += len(p[0])
f = np.vstack(f)
order = np.argsort(-s, axis=1)[:, :3]; ws = np.take_along_axis(s, order, 1); ws = np.round(ws / ws.sum(1, keepdims=True) * 255).astype(int); ws[:, 0] += 255 - ws.sum(1)
print(len(v), 'points', len(f), 'triangles', {i: int((k == i).sum()) for i in range(5)})
b64 = lambda a, t: base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
r = lambda p: [round(float(c), 4) for c in p]
out = {'points': len(v), 'at': b64(np.round(v * 8000), '<i2'), 'face': b64(np.round(m * 127), 'i1'), 'kind': b64(k, 'u1'), 'bone': b64(order, 'u1'), 'weight': b64(ws, 'u1'), 'index': b64(f, '<u2')}
text = '/** Made by tools/assets/hero.py from the MakeHuman body (CC0). Do not edit. Standing at rest, facing +z, metres. */\n'
text += 'export const HERO = {\n' + ''.join(f"  {a}: {json.dumps(b)},\n" for a, b in out.items()) + f"  bones: {json.dumps(BONES)},\n  joints: {json.dumps({a: r(b) for a, b in j.items()})} as Record<string, [number, number, number]>,\n  grip: {json.dumps({'at': r(grip['R'][0]), 'along': r(grip['R'][1])})},\n}};\n"
(ROOT / 'src/render/heroData.ts').write_text(text); print(len(text) // 1024, 'KB', {a: r(b) for a, b in j.items()}, r(grip['R'][0]), r(grip['R'][1]))
