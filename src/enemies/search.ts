import type * as THREE from 'three';
import type { Agent, WantKind, World } from './agent';
import { beginScan, createScan, reachable, scanDone, scanStep, setOff } from './move';
import { type NodeCost, RAY, createPath } from './nav';

/** Work units a simulation step may spend on searches: about one expanded node each. */
export const SEARCH_BUDGET = 3000;

export interface SearchHooks {
  flankCost(w: World, a: Agent): NodeCost;
  worthIt(w: World, a: Agent, spot: THREE.Vector3): boolean;
  arrived(w: World, a: Agent, kind: WantKind, found: boolean): void;
}

/**
 * One queue for every enemy's paths and vantage points, worked through a fixed budget a step.
 * Work is counted, not timed, so the same fight always goes the same way. One order is in flight at a
 * time; an order is dropped when its enemy dies, is cleared or asks for something else.
 */
export class Searcher {
  /** Work done by the last step. */
  used = 0;
  private seq = 0;
  private agent: Agent | null = null;
  private current = 0;
  private stage: 'scan' | 'begin' | 'search' | 'smooth' = 'begin';
  private readonly scan = createScan();
  private readonly path = createPath();
  private startX = 0;
  private startY = 0;
  private startZ = 0;

  constructor(private readonly hooks: SearchHooks) {}

  /** How many orders have been placed since the start. */
  get orders(): number { return this.seq; }

  /** The enemy whose order is being worked on, if any. */
  get inFlight(): Agent | null { return this.agent; }

  /** Orders a path. A newer order from the same enemy replaces the older one, keeping its place in line. */
  ask(a: Agent, kind: WantKind, goal: THREE.Vector3): void {
    const want = a.want;
    // The same thing asked again: the work under way stands.
    if (want.kind === kind && want.goal.distanceToSquared(goal) < 0.25) return;
    const waiting = want.kind !== null;
    want.seq = ++this.seq;
    if (!waiting) want.since = want.seq;
    want.kind = kind;
    want.goal.copy(goal);
  }

  step(w: World, budget = SEARCH_BUDGET): void {
    let left = budget;
    for (;;) {
      let a = this.agent;
      // Overtaken: the enemy died, was cleared, or wants something else now.
      if (a && (!a.alive || a.want.kind === null || a.want.seq !== this.current)) a = this.agent = null;
      if (!a) {
        a = this.next(w);
        if (!a) break;
        this.agent = a;
        this.current = a.want.seq;
        this.stage = 'scan';
        const kind = a.want.kind!;
        // A walk to somewhere nobody can stand (a roof, mid-air) goes to where it can be seen from.
        if (kind === 'flank' || ((kind === 'go' || kind === 'cover') && reachable(w, a.want.goal))) this.stage = 'begin';
        else beginScan(this.scan, a.pose.position, a.want.goal);
      }
      const before = left, stage = this.stage;
      left = this.advance(w, a, left);
      // Not enough left for the next piece of work.
      if (this.agent && left === before && this.stage === stage) break;
    }
    this.used = budget - left;
  }

  private next(w: World): Agent | null {
    let pick: Agent | null = null;
    for (let i = 0; i < w.agents.length; i++) {
      const a = w.agents[i];
      if (a.alive && a.want.kind !== null && (!pick || a.want.since < pick.want.since)) pick = a;
    }
    return pick;
  }

  private advance(w: World, a: Agent, left: number): number {
    const nav = w.nav, kind = a.want.kind!;
    if (this.stage === 'scan') {
      left = scanStep(w, a, this.scan, left);
      if (!scanDone(w, this.scan) || left < RAY) return left;
      const spot = this.scan.spot, any = this.scan.score > -Infinity;
      if (kind === 'hold' || kind === 'angle') {
        left -= RAY;
        if (!any || !this.hooks.worthIt(w, a, spot)) return this.finish(w, a, false, left);
      }
      if (any) a.want.goal.copy(spot);
      this.stage = 'begin';
      return left;
    }
    if (this.stage === 'begin') {
      // Finding the two end nodes costs about this much.
      if (left < 40) return left;
      left -= 40;
      const p = a.pose.position;
      this.startX = p.x;
      this.startY = p.y;
      this.startZ = p.z;
      if (!nav.begin(p, a.want.goal, kind === 'flank' ? this.hooks.flankCost(w, a) : undefined)) return this.finish(w, a, false, left);
      this.stage = 'search';
      return left;
    }
    if (this.stage === 'search') {
      left = nav.search(left);
      if (nav.result === 'failed') return this.finish(w, a, false, left);
      if (nav.result === 'found') {
        this.stage = 'smooth';
        this.path.n = 0;
      }
      return left;
    }
    left = nav.smooth(this.path, left);
    return nav.smoothed ? this.finish(w, a, this.path.n > 0, left) : left;
  }

  private finish(w: World, a: Agent, found: boolean, left: number): number {
    const kind = a.want.kind!;
    this.agent = null;
    if (found) {
      a.goal.copy(a.want.goal);
      this.hand(w, a);
    } else if (kind === 'go' || kind === 'cover') {
      a.moving = false;
      a.path.n = 0;
    }
    a.want.kind = null;
    this.hooks.arrived(w, a, kind, found);
    return left;
  }

  /** Copies the finished path to the enemy, which may have walked on since it was asked for. */
  private hand(w: World, a: Agent): void {
    const from = this.path.pts, to = a.path.pts, p = a.pose.position;
    // Out of sight of the first corner by now: go back by way of where the search started.
    const back = w.nav.walkable(p.x, p.y, p.z, from[0], from[1], from[2], 0) ? 0 : 1;
    const n = Math.min(this.path.n, to.length / 3 - back);
    if (back) {
      to[0] = this.startX;
      to[1] = this.startY;
      to[2] = this.startZ;
    }
    for (let i = 0; i < n * 3; i++) to[i + back * 3] = from[i];
    a.path.n = n + back;
    setOff(w, a);
  }
}
