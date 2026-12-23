import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Collider, Surface } from '../core/types';
import type { Footprint } from '../render/contact';
import { smooth } from './noise';

export interface Placement { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number }
export type Tone = number | [number, number, number];

const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
const matrix = (p: Placement) => tmpM.compose(
  new THREE.Vector3(p.x ?? 0, p.y ?? 0, p.z ?? 0),
  tmpQ.setFromEuler(tmpE.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0, 'YXZ')), one,
);

/** Collects parts into one mesh with vertex tones. One Geo is one draw call. */
export class Geo {
  private parts: THREE.BufferGeometry[] = [];
  /** Parts too small or too far away for the shadow map. Kept at the end of the index, so one mesh serves both passes. */
  private small: THREE.BufferGeometry[] = [];
  private casting = true;
  /** false: everything added from here on casts no shadow. */
  cast(on: boolean): this { this.casting = on; return this; }
  private push(g: THREE.BufferGeometry): this { (this.casting ? this.parts : this.small).push(g); return this; }
  /** `ground`: world height where contact darkening starts. */
  constructor(private readonly keepUv = false) {}
  /** Thinnest radius of any bar. Raised on the low tier, which has no MSAA to hold hairlines together. */
  static minBar = 0;
  private paint: [number, number, number] | null = null;
  /** Paint colour for every plain-number tone that follows: 0.15 gives the colour itself, more is lighter. null returns to grey. */
  tint(c: [number, number, number] | null): this { this.paint = c; return this; }

  add(g: THREE.BufferGeometry, tone: Tone = 0.2, p?: Placement, ground?: number): this {
    if (p) g.applyMatrix4(matrix(p));
    const pos = g.getAttribute('position'), t = this.paint, k0 = typeof tone === 'number' ? 0.35 + 0.65 * (tone / 0.15) : 1;
    const [r, gr, b] = typeof tone !== 'number' ? tone : t ? [t[0] * k0, t[1] * k0, t[2] * k0] : [tone * 0.98, tone, tone * 1.0];
    const color = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const k = ground === undefined ? 1 : 0.6 + 0.4 * smooth(ground, ground + 1.3, pos.getY(i));
      color.set([r * k, gr * k, b * k], i * 3);
    }
    const existing = g.getAttribute('color');
    if (existing) for (let i = 0; i < color.length; i++) color[i] *= existing.array[i];
    g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    if (!this.keepUv) { if (!g.getAttribute('aFace')) faceMetres(g); g.deleteAttribute('uv'); }
    g.deleteAttribute('uv1');
    if (!g.index) g.setIndex(Array.from({ length: pos.count }, (_, i) => i));
    return this.push(g);
  }
  /** Box by centre-bottom and size. */
  box(x: number, y: number, z: number, sx: number, sy: number, sz: number, tone: Tone = 0.2, ry = 0, ao = true): this {
    return this.add(new THREE.BoxGeometry(sx, sy, sz), tone, { x, y: y + sy / 2, z, ry }, ao ? y : undefined);
  }
  /** Box by min and max corner. */
  span(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tone: Tone = 0.2, ao = false): this {
    return this.box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, tone, 0, ao);
  }
  /** Round bar between two points. */
  bar(a: [number, number, number], b: [number, number, number], r: number, tone: Tone = 0.2, sides = 6, r2 = r): this {
    r = Math.max(r, Geo.minBar); r2 = Math.max(r2, Geo.minBar);
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
    const g = new THREE.CylinderGeometry(r2, r, d.length(), sides, 1);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    return this.add(g, tone, { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, z: (A.z + B.z) / 2 });
  }
  cyl(x: number, y: number, z: number, r: number, h: number, tone: Tone = 0.2, sides = 14, r2 = r): this {
    return this.add(new THREE.CylinderGeometry(r2, r, h, sides), tone, { x, y: y + h / 2, z }, y);
  }
  /** Post and rail run along a polyline. */
  rail(pts: [number, number, number][], h = 1.05, tone: Tone = 0.2, step = 1.6): this {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / step));
      const at = (t: number, up: number): [number, number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + up, a[2] + (b[2] - a[2]) * t];
      for (let k = 0; k <= n; k++) this.bar(at(k / n, 0), at(k / n, h), 0.03, tone, 4);
      this.bar(at(0, h), at(1, h), 0.035, tone, 4);
      this.bar(at(0, h * 0.55), at(1, h * 0.55), 0.022, tone, 4);
    }
    return this;
  }
  /** Shipping container: body, corner posts, ribs. Centre-bottom, length along x before rotation. `backRib` overrides the rib tone on the local +z side and the door bars. */
  container(x: number, y: number, z: number, len: number, ry = 0, tone: Tone = 0.2, backRib = 0): this {
    const w = 2.4, h = 2.55, parts = new Geo().tint(this.paint);
    const t = tone as number, rib = t * 1.25; // proud steel is worn paler than the recessed panel
    parts.box(0, 0.08, 0, len - 0.12, h - 0.11, w - 0.14, t * 0.85);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.box(sx * (len / 2 - 0.09), 0, sz * (w / 2 - 0.09), 0.18, h, 0.18, rib);
    for (const sz of [-1, 1]) for (const yy of [0, h - 0.16]) parts.box(0, yy, sz * (w / 2 - 0.08), len, 0.16, 0.14, rib, 0, false);
    for (const sx of [-1, 1]) parts.box(sx * (len / 2 - 0.05), h - 0.16, 0, 0.1, 0.16, w, rib, 0, false);
    const n = Math.floor(len / 0.42);
    for (let i = 1; i < n; i++) for (const sz of [-1, 1]) parts.box(-len / 2 + (i * len) / n, 0.16, sz * (w / 2 - 0.055), 0.17, h - 0.32, 0.06, sz > 0 && backRib ? backRib : rib, 0, false);
    if (backRib) for (const yy of [0.02, h - 0.12]) parts.box(len / 2 + 0.01, yy, 0, 0.08, 0.1, w, backRib, 0, false);
    // Door bars on the far end.
    for (const o of [-0.7, -0.25, 0.25, 0.7]) parts.box(len / 2 - 0.02, 0.15, o, backRib ? 0.09 : 0.05, h - 0.3, backRib ? 0.09 : 0.05, backRib || rib, 0, false);
    const g = parts.merged()!;
    g.applyMatrix4(matrix({ x, y, z, ry }));
    return this.push(g);
  }
  raw(g: THREE.BufferGeometry): this { return this.push(g); }
  merged(): THREE.BufferGeometry | null {
    const all = [...this.parts, ...this.small];
    if (!all.length) return null;
    const g = mergeGeometries(all, false);
    if (!g) throw new Error('Geo: attribute mismatch while merging');
    g.userData.castCount = this.parts.reduce((n, p) => n + p.index!.count, 0);
    all.forEach((p) => p.dispose());
    this.parts = []; this.small = [];
    return g;
  }
  mesh(name: string, material: THREE.Material, shadows = true): THREE.Mesh {
    const m = new THREE.Mesh(this.merged() ?? new THREE.BufferGeometry(), material);
    m.name = name;
    m.castShadow = m.receiveShadow = shadows;
    const count = m.geometry.userData.castCount as number;
    if (shadows) {
      m.castShadow = count > 0;
      m.onBeforeShadow = () => m.geometry.setDrawRange(0, count);
      m.onAfterShadow = () => m.geometry.setDrawRange(0, Infinity);
    }
    m.matrixAutoUpdate = false;
    return m;
  }
}

/** Adds `aFace`: metres from the middle of the face, and the half size of that face (99 = no edge to round). */
function faceMetres(g: THREE.BufferGeometry): void {
  const p = g.getAttribute('position'), uv = g.getAttribute('uv'), n = p.count, f = new Float32Array(n * 4);
  const par = (g as unknown as { parameters?: Record<string, number> }).parameters ?? {};
  if (g.type === 'BoxGeometry') {
    const { width: w, height: h, depth: d } = par;
    // three's face order: +x -x +y -y +z -z, four vertices each.
    [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]].forEach(([u, v], side) => {
      // Grain runs along the long side of a board; broad panels stand upright.
      const turn = u > v && v < 0.6;
      for (let i = side * 4; i < side * 4 + 4; i++) {
        const a = (uv.getX(i) - 0.5) * u, b = (uv.getY(i) - 0.5) * v;
        f.set(turn ? [b, a, v / 2, u / 2] : [a, b, u / 2, v / 2], i * 4);
      }
    });
  } else {
    const round = (par.radiusBottom ?? par.radius ?? 0) * 2 * Math.PI, tall = par.height ?? round / 2;
    for (let i = 0; i < n; i++) f.set(round ? [uv.getX(i) * round, uv.getY(i) * tall, 99, 99] : [p.getX(i) + p.getZ(i), p.getY(i), 99, 99], i * 4);
  }
  g.setAttribute('aFace', new THREE.BufferAttribute(f, 4));
}

/** Keeps only the triangles that pass the test. Vertices stay, so other code can still read them. */
export function keepTriangles(g: THREE.BufferGeometry, keep: (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => boolean): THREE.BufferGeometry {
  const p = g.getAttribute('position') as THREE.BufferAttribute, src = g.index!.array, out: number[] = [];
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < src.length; i += 3) {
    for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, src[i + k]);
    if (keep(v[0], v[1], v[2])) out.push(src[i], src[i + 1], src[i + 2]);
  }
  g.setIndex(out);
  return g;
}

/** Quad strip surface from rows of points. Faces wind so that (next column) x (next row) points out. */
export function loft(rows: [number, number, number][][], flip = false): THREE.BufferGeometry {
  const cols = rows[0].length, pos: number[] = [], uv: number[] = [], face: number[] = [], idx: number[] = [];
  const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  let along = 0;
  rows.forEach((r, j) => {
    if (j) along += gap(rows[j - 1][0], r[0]);
    let across = 0;
    // Broad sheets (a deck) measure from the centre line, so planks run straight while the outline tapers.
    const mid = cols === 2 && gap(r[0], r[1]) > 2.5 ? gap(r[0], r[1]) / 2 : 0;
    r.forEach((p, i) => { if (i) across += gap(r[i - 1], p); pos.push(...p); uv.push(i, j); face.push(across - mid, along, 99, 99); });
  });
  for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i + 1 < cols; i++) {
    const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
    if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute(face, 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Collects simple collision shapes. */
export class Colliders {
  readonly list: Collider[] = [];
  /** Where things stand on a level floor, for the contact shade. */
  readonly feet: Footprint[] = [];
  constructor(private readonly floors: number[] = []) {}
  add(geometry: THREE.BufferGeometry, surface: Surface, playerOnly = false): void {
    for (const k of Object.keys(geometry.attributes)) if (k !== 'position') geometry.deleteAttribute(k);
    this.list.push(playerOnly ? { geometry, surface, playerOnly } : { geometry, surface });
  }
  box(x: number, y: number, z: number, sx: number, sy: number, sz: number, surface: Surface, ry = 0, playerOnly = false): void {
    const g = new THREE.BoxGeometry(sx, sy, sz);
    g.applyMatrix4(matrix({ x, y: y + sy / 2, z, ry }));
    this.add(g, surface, playerOnly);
    if (!playerOnly && this.floors.includes(y) && sy > 0.4 && Math.min(sx, sz) > 0.13) this.feet.push({ x, z, hx: sx / 2, hz: sz / 2, ry, y });
  }
  span(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, surface: Surface, playerOnly = false): void {
    this.box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, surface, 0, playerOnly);
  }
  /** Sloped slab whose top runs from a to b. Width is horizontal, across the run. */
  ramp(a: [number, number, number], b: [number, number, number], width: number, surface: Surface, thick = 0.2): void {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
    const len = d.length(), fwd = d.clone().normalize();
    const side = new THREE.Vector3(0, 1, 0).cross(fwd).normalize(), up = fwd.clone().cross(side);
    const g = new THREE.BoxGeometry(width, thick, len);
    const m = new THREE.Matrix4().makeBasis(side, up, fwd);
    m.setPosition(A.add(B).multiplyScalar(0.5).addScaledVector(up, -thick / 2));
    g.applyMatrix4(m);
    this.add(g, surface);
  }
  /** Upright wall along a polyline. */
  wall(pts: [number, number][], y0: number, h: number, surface: Surface, playerOnly = true, thick = 0.12): void {
    // Map limits: high jumps from a roof must not clear them. Low values are real rails.
    if (playerOnly && h >= 6) h = 24;
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      this.box((ax + bx) / 2, y0, (az + bz) / 2, len + thick, h, thick, surface, -Math.atan2(bz - az, bx - ax), playerOnly);
    }
  }
  cyl(x: number, y: number, z: number, r: number, h: number, surface: Surface, sides = 8): void {
    const g = new THREE.CylinderGeometry(r, r, h, sides);
    g.translate(x, y + h / 2, z);
    this.add(g, surface);
    if (this.floors.includes(y)) this.feet.push({ x, z, hx: r * 0.8, hz: r * 0.8, ry: 0, y });
  }
}
