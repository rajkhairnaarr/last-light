import * as THREE from 'three';

/** The fairness numbers, as plain functions so they can be tested. */
export const RULES = {
  maxActive: 5,
  maxShooters: 2,
  health: 100,
  /** The armoured ones only ever walk. */
  heavyPace: 1.5,
  reactionMin: 0.5,
  reactionMax: 0.9,
  glanceMin: 0.25,
  glanceMax: 0.35,
  warnLead: 0.75,
  /** A warning older than this is given again before firing from off-screen. */
  warnFresh: 4,
  damageMin: 6,
  damageMax: 9,
  shotGap: 0.12,
  /** Seconds between hits, all shooters together, on a player up high: about 5, 3.4 and 2.5 damage a second. */
  highGap: 1.5,
  highGapMoving: 2.2,
  highGapAir: 3,
  sightRange: 40,
  /** Above this height the player is left in peace. */
  skyTruce: 21,
  /** Unless they fired within this many seconds. */
  grudge: 6,
  alertRange: 55,
  sightHalfAngle: (60 * Math.PI) / 180,
  alertHalfAngle: (105 * Math.PI) / 180,
  gunshotHearing: 48,
  sprintHearing: 14,
} as const;

/** A fixed number of slots, held by id. */
export class Tokens {
  private readonly held: number[];
  constructor(readonly max: number) { this.held = new Array<number>(max).fill(-1); }
  has(id: number): boolean { return this.held.includes(id); }
  acquire(id: number): boolean {
    if (this.has(id)) return true;
    const i = this.held.indexOf(-1);
    if (i < 0) return false;
    this.held[i] = id;
    return true;
  }
  release(id: number): void {
    const i = this.held.indexOf(id);
    if (i >= 0) this.held[i] = -1;
  }
  clear(): void { this.held.fill(-1); }
  get count(): number {
    let n = 0;
    for (const h of this.held) if (h >= 0) n++;
    return n;
  }
}

/** Chance that one aimed round hits. */
export function hitChance(distance: number, playerSpeed: number, sinceSeen: number, lookingElsewhere: boolean, airborne = false): number {
  const range = THREE.MathUtils.clamp(1.15 - distance / 40, 0.15, 1);
  const moving = THREE.MathUtils.clamp(1 - playerSpeed / 9, 0.3, 1);
  // Aim settles for a couple of seconds after the player first shows.
  const settle = THREE.MathUtils.clamp(0.35 + sinceSeen * 0.3, 0.35, 1);
  // Somebody mid-jump is a poor target.
  return 0.42 * range * moving * settle * (lookingElsewhere ? 0.55 : 1) * (airborne ? 0.45 : 1);
}

/** True when a point is inside the view of an eye looking along yaw/pitch. */
export function inView(eye: THREE.Vector3, yaw: number, pitch: number, vfovDeg: number, aspect: number, p: THREE.Vector3, margin = 0.95): boolean {
  const dx = p.x - eye.x, dy = p.y - eye.y, dz = p.z - eye.z;
  const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
  // Camera axes: right, forward after pitch, up.
  const right = dx * cy - dz * sy;
  const flat = -dx * sy - dz * cy;
  const ahead = flat * cp + dy * sp;
  const up = dy * cp - flat * sp;
  if (ahead <= 0.05) return false;
  const tv = Math.tan(THREE.MathUtils.degToRad(vfovDeg) / 2) * margin;
  return Math.abs(up) <= ahead * tv && Math.abs(right) <= ahead * tv * aspect;
}

/** Distance along the ray to a sphere, or Infinity. `dir` normalised. */
export function raySphere(o: THREE.Vector3, d: THREE.Vector3, c: THREE.Vector3, r: number): number {
  const x = o.x - c.x, y = o.y - c.y, z = o.z - c.z;
  const b = x * d.x + y * d.y + z * d.z;
  const q = x * x + y * y + z * z - r * r;
  const disc = b * b - q;
  if (disc < 0) return Infinity;
  const t = -b - Math.sqrt(disc);
  return t >= 0 ? t : q <= 0 ? 0 : Infinity;
}

/** Distance along the ray to a capsule between a and b, or Infinity. */
export function rayCapsule(o: THREE.Vector3, d: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, r: number): number {
  const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z;
  const ox = o.x - a.x, oy = o.y - a.y, oz = o.z - a.z;
  const baba = bx * bx + by * by + bz * bz;
  const bard = bx * d.x + by * d.y + bz * d.z;
  const baoa = bx * ox + by * oy + bz * oz;
  const rdoa = d.x * ox + d.y * oy + d.z * oz;
  const oaoa = ox * ox + oy * oy + oz * oz;
  const A = baba - bard * bard;
  const B = baba * rdoa - baoa * bard;
  const C = baba * oaoa - baoa * baoa - r * r * baba;
  let best = Math.min(raySphere(o, d, a, r), raySphere(o, d, b, r));
  if (A > 1e-9) {
    const h = B * B - A * C;
    if (h >= 0) {
      const t = (-B - Math.sqrt(h)) / A;
      const y = baoa + t * bard;
      if (t >= 0 && y > 0 && y < baba) best = Math.min(best, t);
    }
  }
  return best;
}
