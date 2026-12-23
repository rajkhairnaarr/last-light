import * as THREE from 'three';
import type { Agent, World } from './agent';
import { halt, plantFeet } from './move';
import { seenByPlayer } from './shooting';

/** Seconds of getting nowhere, out of the player's sight, before one is moved. */
export const STUCK_AFTER = 10;
/** Ground that counts as having got somewhere. */
const MOVED = 0.7;
/** Never set down closer to the player than this. */
const KEEP_AWAY = 9;

/**
 * A robot off the walkable graph, or that wants to be elsewhere and has not got there, would
 * stall its wave: unseen, it is moved to the nearest good spawn point. Never allocates.
 */
export function createRescue(w: World): (a: Agent) => void {
  const chest = new THREE.Vector3(), from = new THREE.Vector3(), to = new THREE.Vector3();

  /** The player could watch a body at p appear or vanish. */
  const watched = (p: THREE.Vector3): boolean => {
    chest.copy(p).y += 1.2;
    return seenByPlayer(w, chest) && w.ctx.collision.lineOfSight(w.ctx.player.eye, chest);
  };

  function relocate(a: Agent): void {
    const spawns = w.ctx.level.enemySpawns, p = a.pose.position;
    let best = -1, d = Infinity;
    for (let i = 0; i < spawns.length; i++) {
      const s = spawns[i].position;
      const e = s.distanceTo(p);
      if (e >= d || e < 2 || s.distanceTo(w.ctx.player.position) < KEEP_AWAY) continue;
      const n = w.nav.nearest(s);
      if (n < 0) continue;
      to.set(w.nav.nodeX(n), w.nav.nodeY(n), w.nav.nodeZ(n));
      let free = true;
      for (const o of w.agents) if (o !== a && o.alive && o.pose.position.distanceToSquared(to) < 1.5) free = false;
      if (!free || watched(to)) continue;
      d = e;
      best = n;
    }
    if (best < 0) return;
    halt(a);
    p.set(w.nav.nodeX(best), w.nav.nodeY(best), w.nav.nodeZ(best));
    plantFeet(a);
  }

  return (a: Agent) => {
    const p = a.pose.position, off = w.nav.at(p.x, p.y, p.z) < 0;
    // Firing at what it sees, or with nowhere it means to go, is not being stuck.
    const fine = !off && (a.visible || (a.state === 'patrol' && !a.moving && a.want.kind === null) || p.distanceTo(a.anchor) > MOVED);
    if (fine) {
      a.anchor.copy(p);
      a.anchorAt = w.clock;
      return;
    }
    if (w.clock - a.anchorAt < STUCK_AFTER) return;
    from.copy(p);
    // In sight: try again in a moment rather than have it blink out.
    if (watched(from)) return;
    relocate(a);
    a.anchor.copy(p);
    a.anchorAt = w.clock;
  };
}
