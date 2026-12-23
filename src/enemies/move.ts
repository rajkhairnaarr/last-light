import * as THREE from 'three';
import type { Agent, World } from './agent';
import { RAY } from './nav';
import { RULES } from './rules';

const next = new THREE.Vector3();
const TURN = 9;

const eye = new THREE.Vector3(), spot = new THREE.Vector3();
const RINGS = [3, 6, 9, 13, 17];

/** True when somebody could walk right up to p (and not merely stand under it). */
export function reachable(w: World, p: THREE.Vector3): boolean {
  const n = w.nav.nearest(p);
  return n >= 0 && Math.abs(w.nav.nodeY(n) - p.y) < 0.9 && Math.hypot(w.nav.nodeX(n) - p.x, w.nav.nodeZ(n) - p.z) < 1.2;
}

/** A vantage search that can be taken up again where it stopped. */
export interface Scan {
  i: number;
  score: number;
  readonly target: THREE.Vector3;
  readonly from: THREE.Vector3;
  readonly spot: THREE.Vector3;
}

export const createScan = (): Scan => ({ i: 0, score: -Infinity, target: new THREE.Vector3(), from: new THREE.Vector3(), spot: new THREE.Vector3() });

export function beginScan(scan: Scan, from: THREE.Vector3, target: THREE.Vector3): void {
  scan.i = 0;
  scan.score = -Infinity;
  scan.from.copy(from);
  scan.target.copy(target);
}

/** Candidates on the rings: five rings, twelve directions, two floors each. */
const AROUND = RINGS.length * 12 * 2;

export const scanDone = (w: World, scan: Scan): boolean => scan.i >= AROUND + w.ctx.level.coverPoints.length + w.ctx.level.enemySpawns.length;

function candidate(w: World, scan: Scan, i: number): number {
  const level = w.ctx.level;
  if (i < AROUND) {
    const q = Math.floor(i / 24), k = Math.floor((i % 24) / 2);
    const angle = (k * Math.PI) / 6 + q * 0.26, r = RINGS[q];
    // Two floors to try: the one this enemy is on, and the one nearest the target.
    return w.nav.floor(scan.target.x + Math.sin(angle) * r, scan.target.z + Math.cos(angle) * r, i % 2 ? scan.target.y : scan.from.y);
  }
  // Out over the sea there is no floor around them: the places the level knows are always there.
  const covers = level.coverPoints.length;
  return w.nav.nearest(i - AROUND < covers ? level.coverPoints[i - AROUND].position : level.enemySpawns[i - AROUND - covers].position);
}

/** Looks at candidates while there is budget for it. Returns the budget left, never below zero. */
export function scanStep(w: World, a: Agent, scan: Scan, left: number): number {
  const { target, from } = scan;
  // What the rifle needs, not the eyes: a muzzle's height to the middle of the body, or a ledge gets in the way.
  eye.copy(target).y += 1.15;
  // Better angles the higher they are: nobody wants to shoot straight up.
  const range = Math.max(9, (target.y - from.y) * 1.1);
  while (!scanDone(w, scan) && left >= 2 + RAY) {
    const n = candidate(w, scan, scan.i++);
    left -= 2;
    if (n < 0) continue;
    spot.set(w.nav.nodeX(n), w.nav.nodeY(n) + 1.3, w.nav.nodeZ(n));
    const flat = Math.hypot(spot.x - target.x, spot.z - target.z);
    let s = -Math.abs(flat - range) - Math.hypot(spot.x - from.x, spot.z - from.z) * 0.4 - Math.abs(spot.y - 1.3 - from.y);
    // Not where somebody else already stands or is headed.
    for (const o of w.agents) {
      if (o === a || !o.alive) continue;
      const there = o.moving ? o.goal : o.pose.position;
      if (Math.hypot(there.x - spot.x, there.z - spot.z) < 1.1) s -= 40;
    }
    // The ray is the dear part: only for a spot that could still win.
    if (s + 100 <= scan.score) continue;
    left -= RAY;
    if (w.ctx.collision.lineOfSight(spot, eye)) s += 100;
    if (s > scan.score) { scan.score = s; scan.spot.set(spot.x, spot.y - 1.3, spot.z); }
  }
  return left;
}

const whole = createScan();
/**
 * Where to go about somebody on a crate, a container or a roof: a walkable spot that sees them,
 * at a good range and not far off. Failing that, the closest floor to them. False only off the map.
 * All at once: in play the search queue runs the same scan in pieces.
 */
export function vantage(w: World, a: Agent, target: THREE.Vector3, out: THREE.Vector3): boolean {
  beginScan(whole, a.pose.position, target);
  scanStep(w, a, whole, Infinity);
  if (whole.score === -Infinity) return false;
  out.copy(whole.spot);
  return true;
}

/** Closer than this, and in a straight walkable line, needs no search. */
const STRAIGHT = 5;

/** Sets off along a path that has just been made, or keeps the watch on progress of one under way. */
export function setOff(w: World, a: Agent): void {
  // Asked again on the way: the watch on progress keeps running, or a blocked body would never give up.
  if (!a.moving) {
    a.stuck = 0;
    a.progress.copy(a.pose.position);
    a.progressAt = w.clock;
  }
  a.moving = a.path.n > 0;
  a.path.i = 0;
}

/**
 * Walks to `goal`, or to where it can be seen from. A short straight walk starts at once; anything
 * else is queued, and until the path arrives the body carries on as it was.
 */
export function goTo(w: World, a: Agent, goal: THREE.Vector3, speed: number, kind: 'go' | 'cover' = 'go'): void {
  const p = a.pose.position;
  a.speed = speed;
  a.goal.copy(goal);
  if (p.distanceTo(goal) < STRAIGHT && reachable(w, goal) && w.nav.walkable(p.x, p.y, p.z, goal.x, goal.y, goal.z)) {
    a.want.kind = null;
    a.path.pts[0] = goal.x;
    a.path.pts[1] = goal.y;
    a.path.pts[2] = goal.z;
    a.path.n = 1;
    setOff(w, a);
    return;
  }
  w.search.ask(a, kind, goal);
}

/** On its way, or waiting to hear the way. */
export const busy = (a: Agent): boolean => a.moving || a.want.kind !== null;

/** The end of the path: an order still in the queue stands. */
function arrive(a: Agent): void {
  a.moving = false;
  a.path.n = 0;
  a.velocity.set(0, 0, 0);
}

/** Stands still and forgets any order not yet carried out. */
export function halt(a: Agent): void {
  arrive(a);
  a.want.kind = null;
}

function playerAhead(w: World, a: Agent, dx: number, dz: number): boolean {
  const q = w.ctx.player.position, p = a.pose.position;
  const x = q.x - p.x, z = q.z - p.z;
  return Math.abs(q.y - p.y) < 1.2 && x * x + z * z < 1.2 * 1.2 && x * dx + z * dz > 0;
}

/** A body may stand at (x, z): on the graph, and not inside another enemy or the player. */
function taken(w: World, a: Agent, x: number, z: number): boolean {
  for (const o of w.agents) {
    if (o === a || !o.alive || o.moving) continue;
    const q = o.pose.position;
    if (Math.abs(q.y - a.pose.position.y) < 1.2 && (q.x - x) ** 2 + (q.z - z) ** 2 < 0.62 * 0.62) return true;
  }
  return false;
}

function free(w: World, a: Agent, x: number, y: number, z: number): boolean {
  if (w.nav.at(x, y, z) < 0) return false;
  const p = a.pose.position;
  // One that has already got nowhere squeezes past: two in a narrow way would otherwise stand there.
  const room = a.stuck > 0 ? 0.2 : 0.62;
  for (const o of w.agents) {
    if (o === a || !o.alive) continue;
    const q = o.pose.position;
    if (Math.abs(q.y - y) > 1.2) continue;
    const d = (q.x - x) ** 2 + (q.z - z) ** 2;
    if (d < room * room && d < (q.x - p.x) ** 2 + (q.z - p.z) ** 2) return false;
  }
  const player = w.ctx.player.position;
  if (Math.abs(player.y - y) > 1.2) return true;
  const d = (player.x - x) ** 2 + (player.z - z) ** 2;
  return d >= 0.75 * 0.75 || d >= (player.x - p.x) ** 2 + (player.z - p.z) ** 2;
}

/** One 60 Hz step of walking, turning and posture. */
export function moveAgent(w: World, a: Agent, dt: number): void {
  const p = a.pose.position, pose = a.pose;
  const oldX = p.x, oldZ = p.z;
  const staggered = w.clock < a.staggerUntil;
  if (a.moving && !staggered) {
    const path = a.path;
    let tx = path.pts[path.i * 3], tz = path.pts[path.i * 3 + 2];
    let dx = tx - p.x, dz = tz - p.z, len = Math.hypot(dx, dz);
    while (len < 0.16 && path.i < path.n - 1) {
      path.i++;
      tx = path.pts[path.i * 3];
      tz = path.pts[path.i * 3 + 2];
      dx = tx - p.x;
      dz = tz - p.z;
      len = Math.hypot(dx, dz);
    }
    // Somebody already stands on the goal: this is as close as it gets, rather than circle them.
    if (len < 0.16 || (path.i === path.n - 1 && len < 0.9 && taken(w, a, tx, tz))) arrive(a);
    // The player is standing in the way and there is no round them: fight from here.
    else if (a.stuck > 0 && playerAhead(w, a, dx, dz)) {
      a.gaveUpAt = w.clock;
      halt(a);
    } else {
      let ux = dx / len, uz = dz / len;
      // Bear right around whoever is ahead.
      for (const o of w.agents) {
        if (o === a || !o.alive) continue;
        const ox = o.pose.position.x - p.x, oz = o.pose.position.z - p.z, d = Math.hypot(ox, oz);
        if (d > 1.3 || d < 1e-3 || ox * ux + oz * uz < 0) continue;
        const k = 1.3 - d, x = ux - uz * k, z = uz + ux * k, n = Math.hypot(x, z);
        ux = x / n;
        uz = z / n;
      }
      const pace = pose.heavy ? Math.min(a.speed, RULES.heavyPace) : a.speed;
      const step = Math.min(len, pace * (pose.crouch > 0.5 ? 0.55 : 1) * dt);
      // Straight, then sliding along either axis, then round one side or the other.
      for (let k = 0; k < 5; k++) {
        const x = k === 0 ? p.x + ux * step : k === 1 ? p.x + ux * step : k === 2 ? p.x : p.x + (k === 3 ? -uz : uz) * step;
        const z = k === 0 ? p.z + uz * step : k === 1 ? p.z : k === 2 ? p.z + uz * step : p.z + (k === 3 ? ux : -ux) * step;
        if (Math.abs(x - p.x) + Math.abs(z - p.z) < step * 0.2 || !free(w, a, x, p.y, z)) continue;
        next.set(x, w.nav.height(x, p.y, z), z);
        p.copy(next);
        break;
      }
    }
    // No ground covered for a second: find another way, then give the goal up.
    if (a.moving && a.want.kind === null && w.clock - a.progressAt > 0.9) {
      if (p.distanceToSquared(a.progress) < 0.09) {
        if (a.stuck++ === 0) {
          w.search.ask(a, 'go', a.goal);
        } else {
          a.gaveUpAt = w.clock;
          halt(a);
        }
      } else a.stuck = 0;
      a.progress.copy(p);
      a.progressAt = w.clock;
    }
  } else if (a.moving) {
    a.progressAt = w.clock;
  }
  a.velocity.set((p.x - oldX) / dt, 0, (p.z - oldZ) / dt);
  const speed = Math.hypot(a.velocity.x, a.velocity.z);

  const turn = THREE.MathUtils.euclideanModulo(a.wantYaw - pose.yaw + Math.PI, Math.PI * 2) - Math.PI;
  if (!staggered) pose.yaw += THREE.MathUtils.clamp(turn, -TURN * dt, TURN * dt);
  pose.crouch += THREE.MathUtils.clamp(a.wantCrouch - pose.crouch, -4 * dt, 4 * dt);
  pose.aim += THREE.MathUtils.clamp(a.wantAim - pose.aim, -5 * dt, 5 * dt);
  pose.aimPitch += THREE.MathUtils.clamp(a.wantPitch - pose.aimPitch, -4 * dt, 4 * dt);
  pose.run += (THREE.MathUtils.clamp((speed - 1.6) / 2.2, 0, 1) - pose.run) * Math.min(1, 8 * dt);
  pose.flinch *= Math.exp(-9 * dt);
  pose.stagger = Math.max(0, Math.min(1, (a.staggerUntil - w.clock) * 2.5));
  pose.recoil *= Math.exp(-14 * dt);
  stepFeet(w, a, speed, dt);
}

/** How far ahead of its hip a foot lands, and so how far behind it leaves the ground. */
export const stride = (speed: number): number => THREE.MathUtils.clamp(0.12 + speed * 0.07, 0.17, 0.42);

/**
 * Feet stay where they are planted and swing to where the body is going: nothing slides.
 * A gait clock keeps the two half a cycle apart. A foot lands a stride ahead of its hip and
 * leaves a stride behind, so planted feet average out under the body.
 */
export function stepFeet(w: World, a: Agent, speed: number, dt: number): void {
  const p = a.pose.position, yaw = a.pose.yaw, spread = 0.15 + a.pose.crouch * 0.05;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  const dur = THREE.MathUtils.clamp(0.34 - speed * 0.035, 0.18, 0.34);
  const moving = speed > 0.3, reach = stride(speed);
  const ux = moving ? a.velocity.x / speed : 0, uz = moving ? a.velocity.z / speed : 0;
  const before = a.gait;
  // Setting off, the left foot goes first.
  a.gait = moving ? (a.gait < 0 ? 0 : (a.gait + dt / ((2 * reach) / speed + dur)) % 1) : -1;
  let pick = -1, worst = 0.17;
  for (let i = 0; i < 2; i++) {
    const foot = a.foot[i], s = i === 0 ? -1 : 1;
    // Standing still, one foot leads: a shooter's stance, not a soldier on parade.
    const ahead = moving ? 0 : -s * (0.08 + a.pose.crouch * 0.16);
    const hx = p.x + rx * s * spread + fx * ahead, hz = p.z + rz * s * spread + fz * ahead;
    if (foot.t < 1) {
      foot.t = Math.min(1, foot.t + dt / foot.dur);
      const left = foot.dur * (1 - foot.t);
      foot.to.set(hx + a.velocity.x * left + ux * reach, p.y, hz + a.velocity.z * left + uz * reach);
      foot.to.y = w.nav.height(foot.to.x, p.y, foot.to.z);
      const t = foot.t, k = t * t * (3 - 2 * t);
      foot.at.lerpVectors(foot.from, foot.to, k);
      foot.at.y += Math.sin(Math.PI * t) * (0.07 + Math.min(0.12, speed * 0.03));
      continue;
    }
    const dx = foot.at.x - hx, dz = foot.at.z - hz;
    const off = Math.hypot(dx, dz) + Math.abs(foot.at.y - p.y) * 0.3;
    if (off > 1.6) {
      foot.at.set(hx, p.y, hz);
    } else if (!moving) {
      if (off > worst) { worst = off; pick = i; }
    } else {
      // Its turn on the clock; or out of line after a turn or a shove, which cannot wait.
      const turn = i === 0 ? 0 : 0.5;
      const due = before < 0 ? i === 0 : (a.gait - turn + 1) % 1 < (before - turn + 1) % 1;
      const along = dx * ux + dz * uz, aside = Math.abs(dz * ux - dx * uz);
      if (due || aside > 0.32 || along < -reach - 0.3 || along > reach + 0.3) lift(foot, dur);
    }
  }
  // Standing: one at a time.
  if (pick >= 0 && a.foot[1 - pick].t >= 1) lift(a.foot[pick], dur);
}

function lift(foot: Agent['foot'][number], dur: number): void {
  foot.from.copy(foot.at);
  foot.to.copy(foot.at);
  foot.t = 0;
  foot.dur = dur;
}

/** Puts both feet under the body. */
export function plantFeet(a: Agent): void {
  const p = a.pose.position, yaw = a.pose.yaw;
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -0.15 : 0.15;
    a.foot[i].at.set(p.x + Math.cos(yaw) * s, p.y, p.z - Math.sin(yaw) * s);
    a.foot[i].t = 1;
  }
  a.gait = -1;
}
