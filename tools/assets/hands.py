"""A real human hand, posed. The models are the generic hands of WebXR Input Profiles (MIT, see hand/LICENSE).
Frame of the models: metres, wrist at the origin, fingers along -z, back of the hand +y, x to the right."""
import json, pathlib, struct
import numpy as np
KIND = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}; WIDE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
FINGERS = ('index', 'middle', 'ring', 'pinky')
def load(side):
    b = (pathlib.Path(__file__).parent / 'hand' / f'{side}.glb').read_bytes(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); data = b[28 + n:]
    def read(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(KIND[a['componentType']]); w = WIDE[a['type']]; at = v.get('byteOffset', 0) + a.get('byteOffset', 0); step = v.get('byteStride') or t.itemsize * w
        return np.stack([np.frombuffer(data, t, w, at + k * step) for k in range(a['count'])]).astype(np.float64)
    q = j['meshes'][0]['primitives'][0]; at = q['attributes']; skin = j['skins'][0]
    names = [j['nodes'][i]['name'] for i in skin['joints']]; inv = read(skin['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
    w = read(at['WEIGHTS_0']); w /= w.sum(1, keepdims=True)
    return dict(at=read(at['POSITION']), tri=read(q['indices']).astype(int).reshape(-1, 3), joint=read(at['JOINTS_0']).astype(int), weight=w, names=names, inv=inv)
def spin(axis, deg):
    a = np.radians(deg); c, s = np.cos(a), np.sin(a); m = np.eye(4); i, k = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[axis]
    m[i, i] = m[k, k] = c; m[i, k] = -s; m[k, i] = s; return m
def pose(side, curl, spread=None, thumb=((0, 0, 0), 0, 0)):
    """curl: finger -> degrees at its three joints. spread: finger -> degrees sideways. thumb: turn of its root (x, y, z), then its two joints."""
    h = load(side); spread = spread or {}; rest = {n: np.linalg.inv(m) for n, m in zip(h['names'], h['inv'])}; now = dict(rest)
    def chain(names, turns):
        parent = 'wrist'
        for n, t in zip(names, turns):
            now[n] = now[parent] @ np.linalg.inv(rest[parent]) @ rest[n] @ t; parent = n
    for f in FINGERS:
        a, b, c = curl.get(f, (0, 0, 0))
        chain([f'{f}-finger-metacarpal', f'{f}-finger-phalanx-proximal', f'{f}-finger-phalanx-intermediate', f'{f}-finger-phalanx-distal', f'{f}-finger-tip'],
              [np.eye(4), spin('y', spread.get(f, 0)) @ spin('x', -a), spin('x', -b), spin('x', -c), np.eye(4)])
    (x, y, z), b, c = thumb
    chain(['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'], [spin('x', x) @ spin('y', y) @ spin('z', z), spin('x', -b), spin('x', -c), np.eye(4)])
    m = np.stack([now[n] @ i for n, i in zip(h['names'], h['inv'])]); p = np.c_[h['at'], np.ones(len(h['at']))]
    v = np.einsum('vk,vkij,vj->vi', h['weight'], m[h['joint']], p)[:, :3]; v = (np.linalg.inv(rest['wrist']) @ np.c_[v, np.ones(len(v))].T).T[:, :3]
    # One corner per place, so the shape is closed.
    key, back = np.unique((v * 1e6).round().astype(int), axis=0, return_inverse=True); at = np.zeros((len(key), 3)); at[back.ravel()] = v
    t = back.ravel()[h['tri']]; return at, t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
