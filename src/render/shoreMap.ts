import * as THREE from 'three';

export interface ShoreMap { texture: THREE.DataTexture; /** min x, min z, 1 / size x, 1 / size z */ box: THREE.Vector4 }

const X0 = -64, Z0 = -190, CELL = 0.6, W = 200, H = 416, RANGE = 12;

/** Distance from every patch of sea to the nearest thing that breaks the surface. Built once from the real geometry; foam and shallows use it. */
export function bakeShoreMap(solids: THREE.BufferGeometry[], extra: [number, number, number][] = []): ShoreMap {
  const far = 1e4, d = new Float32Array(W * H).fill(far);
  const put = (x: number, z: number, v = 0) => {
    const i = Math.round((x - X0) / CELL), j = Math.round((z - Z0) / CELL);
    if (i >= 0 && j >= 0 && i < W && j < H) d[j * W + i] = Math.min(d[j * W + i], v);
  };
  for (const g of solids) {
    const p = g.getAttribute('position').array, idx = g.index!.array, hit: number[] = [];
    for (let t = 0; t < idx.length; t += 3) {
      hit.length = 0;
      for (let e = 0; e < 3; e++) {
        const a = idx[t + e] * 3, b = idx[t + ((e + 1) % 3)] * 3, ya = p[a + 1], yb = p[b + 1];
        if (ya > 0 === yb > 0) continue;
        const k = ya / (ya - yb);
        hit.push(p[a] + (p[b] - p[a]) * k, p[a + 2] + (p[b + 2] - p[a + 2]) * k);
      }
      if (hit.length < 4) continue;
      const n = Math.ceil(Math.hypot(hit[2] - hit[0], hit[3] - hit[1]) / (CELL * 0.7)) + 1;
      for (let k = 0; k <= n; k++) put(hit[0] + ((hit[2] - hit[0]) * k) / n, hit[1] + ((hit[3] - hit[1]) * k) / n);
    }
  }
  for (const [x, z, r] of extra) for (let a = 0; a < 40; a++) put(x + Math.cos(a) * r * (a / 40), z + Math.sin(a) * r * (a / 40));
  // Two sweeps of a chamfer distance.
  const at = (i: number, j: number) => (i < 0 || j < 0 || i >= W || j >= H ? far : d[j * W + i]);
  const s = CELL, q = CELL * Math.SQRT2;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) d[j * W + i] = Math.min(at(i, j), at(i - 1, j) + s, at(i, j - 1) + s, at(i - 1, j - 1) + q, at(i + 1, j - 1) + q);
  for (let j = H - 1; j >= 0; j--) for (let i = W - 1; i >= 0; i--) d[j * W + i] = Math.min(at(i, j), at(i + 1, j) + s, at(i, j + 1) + s, at(i + 1, j + 1) + q, at(i - 1, j + 1) + q);
  const data = new Uint8Array(W * H);
  for (let i = 0; i < data.length; i++) data[i] = Math.min(255, (d[i] / RANGE) * 255);
  const texture = new THREE.DataTexture(data, W, H, THREE.RedFormat);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return { texture, box: new THREE.Vector4(X0, Z0, 1 / (W * CELL), 1 / (H * CELL)) };
}
