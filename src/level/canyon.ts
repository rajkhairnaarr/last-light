import * as THREE from 'three';
import { keepTriangles } from './geo';
import { hash2, noise2, ridge2, smooth } from './noise';

export interface CliffSpec {
  /** Plan view of the foot, walked so that open water is on the left-hand side. */
  path: [number, number][];
  height: number;
  seed: number;
  /** Metres between columns. */
  step: number;
  rows: number;
  /** Relief strength, 1 = full size buttresses. */
  relief?: number;
  lean?: number;
  /** Height multiplier along the path. */
  profile?: (x: number, z: number) => number;
  tone?: number;
  /** How far the crest runs back, metres per step. Short on narrow spurs, long enough to meet in the middle on wide ones. */
  cap?: number;
}

/** Bed that a point of the wall belongs to: tilted, wandering layers of unequal thickness. Returns index and 0..1 height inside it. */
function bed(s: number, y: number, seed: number): [number, number] {
  const q = y / 7.4 + (noise2(s / 34, 0, seed + 4) - 0.5) * 1.7 + s * 0.011 + (noise2(0, y / 13, seed + 7) - 0.5) * 1.1;
  const i = Math.floor(q);
  return [i, q - i];
}
/**
 * Wall relief in metres: broad buttresses cut into beds and blocks, each bed jutting at its lip and stepping back above it.
 * `room` is how much width the wall has left here, 1 at the foot: where it leans in round a corner its columns crowd together,
 * and relief of full depth would fold into thin ribs.
 */
function relief(s: number, y: number, seed: number, room: number): number {
  const w = (noise2(s / 22, y / 30, seed + 5) - 0.5) * 7;
  const q = s + y * 0.08 + w;
  const big = ridge2(q / 44, y / 230, seed) ** 1.4 - 0.45;
  const mid = ridge2(q / 15, y / 90, seed + 1) ** 1.5 - 0.35;
  const [i, f] = bed(s, y, seed);
  const block = hash2(i, Math.floor((s + hash2(i, 3, seed) * 20) / (5 + 7 * hash2(i, 4, seed))), seed + 2) - 0.5;
  const layer = hash2(i, 9, seed) - 0.5;
  const lip = 1.5 * smooth(0.15, 0.9, f) - 1.9 * smooth(0.9, 1, f);
  // Beds fade in and out along the wall, so no ledge runs the whole length.
  const strong = 0.25 + 0.75 * smooth(0.35, 0.7, noise2(s / 17, y / 21, seed + 11));
  return big * 11 * room ** 0.6 + (mid * 5 + block * 2.6 * strong) * room + (layer * 1.6 + lip * 0.8) * strong + (ridge2(q / 4.2, y / 7, seed + 3) - 0.5) * 0.55 * room;
}

export function buildCliff(spec: CliffSpec): THREE.BufferGeometry {
  const { path, height, seed, rows } = spec;
  const curve = new THREE.CatmullRomCurve3(path.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const cols = Math.max(8, Math.round(curve.getLength() / spec.step));
  const pts = curve.getSpacedPoints(cols);
  const amp = spec.relief ?? 1, lean = spec.lean ?? 0.19, tone = spec.tone ?? 0.36;
  const cap = 2, total = rows + 1 + cap;
  const pos = new Float32Array((cols + 1) * total * 3), uv = new Float32Array((cols + 1) * total * 2), col = new Float32Array((cols + 1) * total * 3);
  const len = curve.getLength();
  const side = pts.map((_, i) => {
    const a = pts[Math.max(0, i - 2)], b = pts[Math.min(cols, i + 2)], tx = b.x - a.x, tz = b.z - a.z, tl = Math.hypot(tx, tz) || 1;
    return [tz / tl, -tx / tl]; // left-hand side of travel
  });
  let k = 0;
  for (let i = 0; i <= cols; i++) {
    const p = pts[i], [nx, nz] = side[i], i0 = Math.max(0, i - 3), i1 = Math.min(cols, i + 3);
    const s = (i / cols) * len;
    const H = height * (spec.profile?.(p.x, p.z) ?? 1) * (0.8 + 0.34 * noise2(s / 38, 1, seed + 8)) + ridge2(s / 9, 2, seed + 9) * 7 + noise2(s / 3, 3, seed) * 2.5;
    for (let j = 0; j < total; j++, k++) {
      const v = Math.min(1, j / rows), over = Math.max(0, j - rows);
      const y = over ? H + (over === 1 ? 2 : -3) : -3 + (H + 3) * v ** 1.22;
      const yy = Math.min(y, H);
      // Buttresses taper out near the crest and flare at the foot.
      const inset = -yy * lean, room = THREE.MathUtils.clamp(Math.hypot(
        pts[i1].x - pts[i0].x + (side[i1][0] - side[i0][0]) * inset, pts[i1].z - pts[i0].z + (side[i1][1] - side[i0][1]) * inset) / Math.hypot(pts[i1].x - pts[i0].x, pts[i1].z - pts[i0].z), 0.08, 1);
      const d = relief(s, yy, seed, room) * amp * (0.45 + 0.55 * smooth(-3, 14, yy)) - yy * lean + 3 * Math.exp(-Math.max(yy, 0) / 5) - over * (spec.cap ?? 14);
      pos.set([p.x + nx * d, y, p.z + nz * d], k * 3);
      uv.set([s, yy], k * 2);
      const [layer] = bed(s, yy, seed);
      // Beds alternate warm buff and cool grey, with broad weather stains running down.
      const h = hash2(layer, 5, seed), stain = 0.72 + 0.5 * noise2(s / 9, yy / 60, seed + 6);
      const t = tone * (0.80 + 0.38 * h) * stain, warmth = (hash2(layer, 6, seed) - 0.4) * 0.16;
      if (j >= rows) col.set([t * 0.62, t * 0.72, t * 0.42], k * 3); // turf on the rim
      else col.set([t * (1.02 + warmth), t, t * (0.96 - warmth)], k * 3);
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j + 1 < total; j++) {
    const a = i * total + j, b = a + 1, c = a + total, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.userData = { cols, total, rows };
  return g;
}

/** Everywhere a camera may go: the play area, the channel, and the air above it for the opening shot. */
const EYES = [[-18, 3, -60], [0, 2, -230], [0, 30, -210], [0, 2, -130], [20, 3, -58], [36, 3, -40], [36, 3, 0], [34, 3, 19], [0, 4, 33], [-6, 4, -30], [6, 12, 8], [0, 45, -60], [0, 45, 25], [-26, 3, -80], [14, 25, -110]].map(([x, y, z]) => new THREE.Vector3(x, y, z));
/** Drops the backs of the walls, which no camera can see. */
export function cullCliff(g: THREE.BufferGeometry): void {
  const n = new THREE.Vector3(), e = new THREE.Vector3();
  keepTriangles(g, (a, b, c) => {
    n.subVectors(b, a).cross(e.subVectors(c, a));
    const slack = n.length() * 2;
    return EYES.some((o) => e.subVectors(o, a).dot(n) > -slack);
  });
}

/** Foot of the east wall beside the play area, also used for its collider. */
export const EAST_FOOT: [number, number][] = [[47, 60], [45, 38], [43, 20], [42, 4], [42, -12], [43, -28], [42, -44], [39, -58], [36, -72], [37, -92], [46, -112]];

/**
 * The canyon. Near walls frame the ship, then free-standing slabs step away into haze on both sides of a narrow mouth.
 * The sun comes through the wide break between the near west headland and the second slab.
 */
export function cliffSpecs(): { name: string; spec: CliffSpec }[] {
  const shut = (_x: number, z: number) => (z > 60 ? 1.1 : 1);
  return [
    { name: 'west-headland', spec: { path: [[-150, -52], [-96, -50], [-62, -40], [-42, -28], [-33, -14], [-31, 8], [-32, 34], [-31, 62]], height: 92, seed: 11, step: 1.4, rows: 46, relief: 0.8, profile: (x) => 0.6 + 0.4 * smooth(-150, -50, x) } },
    { name: 'closed-end', spec: { path: [[-37, 44], [-31, 62], [-26, 88], [-6, 104], [20, 104], [40, 88], [47, 60], [54, 42]], height: 104, seed: 12, step: 2.3, rows: 30, relief: 0.8, profile: shut } },
    { name: 'east-wall', spec: { path: [...EAST_FOOT, [80, -128]], height: 104, seed: 13, step: 1.3, rows: 50, relief: 0.62 } },
    { name: 'west-slab-2', spec: { path: [[-150, -268], [-86, -262], [-40, -250], [-23, -226], [-21, -196], [-33, -177], [-60, -171], [-150, -166]], height: 108, seed: 21, step: 2.6, rows: 32, profile: (x) => (0.04 + 0.96 * smooth(-90, -50, x)) * (0.86 + 0.14 * smooth(-22, -44, x)), cap: 5 } },
    { name: 'east-slab-2', spec: { path: [[130, -164], [66, -168], [38, -178], [27, -200], [30, -232], [56, -252], [130, -258]], height: 118, seed: 22, step: 2.8, rows: 30 } },
    { name: 'west-slab-3', spec: { path: [[-210, -420], [-90, -414], [-36, -400], [-24, -368], [-36, -340], [-90, -330], [-210, -326]], height: 112, seed: 23, step: 3.6, rows: 26, lean: 0.15, profile: (x) => 0.03 + 0.97 * smooth(-185, -60, x), cap: 4 } },
    { name: 'east-slab-3', spec: { path: [[180, -322], [80, -328], [38, -342], [24, -372], [40, -410], [180, -430]], height: 122, seed: 24, step: 4, rows: 24, lean: 0.15 } },
    { name: 'far-stack', spec: { path: [[-480, -420], [-400, -436], [-300, -430], [-196, -410], [-160, -372], [-220, -345], [-400, -335], [-480, -352]], height: 92, relief: 0.5, cap: 21, seed: 25, step: 6, rows: 16, profile: (x) => 0.03 + (0.62 * smooth(-150, -235, x) + 0.3 * smooth(-255, -310, x)) * smooth(-470, -350, x) } },
  ];
}

/**
 * Line a waterfall takes down a built cliff: from the rim nearest (x, z), never falling back into the rock.
 * Points run top to bottom; `out` is the way the wall faces.
 */
export function fallLine(g: THREE.BufferGeometry, x: number, z: number, foot = 0): { line: THREE.Vector3[]; out: THREE.Vector3 } {
  const { cols, total, rows } = g.userData as { cols: number; total: number; rows: number };
  const p = g.getAttribute('position'), at = (i: number, j: number) => new THREE.Vector3().fromBufferAttribute(p, i * total + j);
  let best = 1, bd = 1e9;
  for (let i = 1; i < cols; i++) { const q = at(i, 3), d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; best = i; } }
  // Away from the crest run-back.
  const out = at(best, rows - 1).sub(at(best, rows + 1)).setY(0).normalize();
  const o = at(best, rows), line: THREE.Vector3[] = [], far: number[] = [], high: number[] = [];
  for (let j = rows; j >= 0; j--) {
    // The widest of three neighbouring columns, so ribs beside the fall do not cut through it.
    let y = 0, d = -1e9;
    for (let k = -1; k <= 1; k++) { const q = at(Math.min(cols, Math.max(0, best + k)), j); y = q.y; d = Math.max(d, (q.x - o.x) * out.x + (q.z - o.z) * out.z); }
    far.push(d + 0.3); high.push(y);
    if (y <= foot) break;
  }
  // Water leaves the rim and does not follow every ledge: hang it from the outermost points, then ease the corners.
  const n = far.length, path = far.map((d, i) => {
    let best = d;
    for (let a = 0; a <= i; a++) for (let b = i; b < n; b++) if (a !== b) best = Math.max(best, far[a] + ((far[b] - far[a]) * (high[a] - high[i])) / (high[a] - high[b]));
    return best;
  });
  for (let k = 0; k < 6; k++) for (let i = 1; i + 1 < n; i++) path[i] = Math.max(path[i], (path[i - 1] + path[i + 1]) / 2 + 0.02);
  path.forEach((r, i) => line.push(new THREE.Vector3(o.x + out.x * r, Math.max(high[i], foot - 0.2), o.z + out.z * r)));
  return { line, out };
}
