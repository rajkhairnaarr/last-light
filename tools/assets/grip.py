"""The player's hand on the sword: python3 tools/assets/grip.py -> src/weapons/view/handData.ts. Same source as hands.py, closed round the grip."""
import base64, pathlib
import numpy as np
import hands
def grip():
    v, t = hands.pose('right', dict(index=(56, 80, 46), middle=(62, 84, 48), ring=(66, 86, 48), pinky=(70, 84, 46)), {}, ((-26, 24, 30), 30, 52))
    # Into the frame of the sword: blade up, back of the hand to the right, knuckles away from the eye. Then the wrist drops.
    v = np.stack([v[:, 1] + .030, -v[:, 0] + .002, v[:, 2] + .083], -1)
    a = np.radians(24); c, s = np.cos(a), np.sin(a); return np.stack([v[:, 0], v[:, 1] * c - v[:, 2] * s, v[:, 1] * s + v[:, 2] * c], -1), t
if __name__ == '__main__':
    v, t = grip(); enc = lambda a: base64.b64encode(a.tobytes()).decode()
    out = pathlib.Path(__file__).parents[2] / 'src/weapons/view/handData.ts'
    out.write_text('// Made by tools/assets/grip.py from the WebXR Input Profiles generic hand (MIT, Copyright (c) 2019 Amazon). Corners in 1/20 mm, triangles.\n/* eslint-disable */\n'
                   f"export const GRIP = {{ unit: 0.00005, at: '{enc((v / .00005).round().astype('<i2'))}', tri: '{enc(t.astype('<u2'))}' }};\n")
    end = v[v[:, 2] > v[:, 2].max() - .006]; print('wrist', end.mean(0), 'inside out' if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0 else 'outward')
    print(len(v), len(t), out.stat().st_size, v.min(0), v.max(0))
