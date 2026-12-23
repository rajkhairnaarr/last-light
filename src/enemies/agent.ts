import * as THREE from 'three';
import type { GameContext, PatrolRoute, RayHit, TargetView } from '../core/types';
import { type BodyPoints, type BodyPose, createBodyPoints, createBodyPose } from './body';
import { type Nav, type Path, createPath } from './nav';
import type { Tokens } from './rules';
import type { Searcher } from './search';

export type EnemyState = 'patrol' | 'suspicious' | 'cover' | 'peek' | 'reposition' | 'advance' | 'flank' | 'search' | 'return';

/** Everything the parts of the enemy code share. */
export interface World {
  readonly ctx: GameContext;
  readonly nav: Nav;
  readonly agents: Agent[];
  readonly shooters: Tokens;
  readonly flankers: Tokens;
  readonly search: Searcher;
  /** Simulation seconds, advancing only while enemies are simulated. */
  clock: number;
  /** No hit on a player up high before this. */
  highHitAt: number;
  /** When the player last fired: a sniper up high is not left in peace. */
  provokedAt: number;
  /** Free roam: after this many seconds without a shot from the player they take no notice. 0: never. */
  peace: number;
  /** Difficulty: multiplies the chance to hit. */
  aim: number;
  /** Difficulty: shorter pauses between hits on a flyer, harder hits. */
  danger: number;
  maxShooters: number;
  random(): number;
}

export const between = (w: World, a: number, b: number): number => a + (b - a) * w.random();

/** An order waiting for the search queue. `since` keeps its place in line when the goal changes. */
export interface Want { kind: WantKind | null; readonly goal: THREE.Vector3; seq: number; since: number }
/** Walk there; take that cover; flank round to there; move to where the target can be seen (from cover, or for a better angle). */
export type WantKind = 'go' | 'cover' | 'flank' | 'hold' | 'angle';

export interface Agent {
  id: number;
  slot: number;
  /** In the pool and drawn: alive or a body not yet faded. */
  active: boolean;
  alive: boolean;
  health: number;
  fullHealth: number;
  readonly pose: BodyPose;
  readonly points: BodyPoints;
  readonly view: TargetView;
  readonly velocity: THREE.Vector3;
  /* movement */
  readonly path: Path;
  readonly want: Want;
  moving: boolean;
  speed: number;
  wantYaw: number;
  wantCrouch: number;
  wantAim: number;
  wantPitch: number;
  /** When it last asked for a better angle. */
  angleAt: number;
  readonly goal: THREE.Vector3;
  readonly progress: THREE.Vector3;
  progressAt: number;
  stuck: number;
  /** Where the walk cycle is, 0..1, or -1 when standing. */
  gait: number;
  /** When it last found its way shut and stopped trying. */
  gaveUpAt: number;
  readonly foot: Array<{ from: THREE.Vector3; to: THREE.Vector3; at: THREE.Vector3; t: number; dur: number }>;
  /* knowledge: what this enemy believes, never the truth */
  known: boolean;
  readonly lastKnown: THREE.Vector3;
  visible: boolean;
  lastSeen: number;
  sightedAt: number;
  meter: number;
  noise: number;
  alertAt: number;
  readonly alertPos: THREE.Vector3;
  /* behaviour */
  state: EnemyState;
  stateAt: number;
  thinkAt: number;
  route: PatrolRoute | null;
  routeIndex: number;
  waitUntil: number;
  cover: number;
  readonly hide: THREE.Vector3;
  readonly peek: THREE.Vector3;
  crouchCover: boolean;
  exposed: boolean;
  /** Has fired during this exposure: one burst, then down again. */
  spent: boolean;
  /** The rifle cannot reach a target up high from here. */
  blocked: boolean;
  phaseUntil: number;
  bursts: number;
  blanks: number;
  searched: number;
  /** Told where the player is, and follows them until then. */
  huntUntil: number;
  /** Where the target was when the walk toward it was last ordered. */
  readonly ordered: THREE.Vector3;
  /** The last place it covered ground from, and when: the watch for one that is stuck. */
  readonly anchor: THREE.Vector3;
  anchorAt: number;
  /* shooting */
  reactAt: number;
  firstBurst: boolean;
  burst: number;
  missing: boolean;
  nextShot: number;
  warnedAt: number;
  staggerUntil: number;
  deadAt: number;
}

export function createAgent(slot: number): Agent {
  const pose = createBodyPose(), points = createBodyPoints(), velocity = new THREE.Vector3();
  const v = () => new THREE.Vector3();
  return {
    id: 0, slot, active: false, alive: false, health: 0, fullHealth: 0, pose, points, velocity,
    view: { id: 0, chest: points.chest, head: points.head, velocity, alive: false },
    path: createPath(), want: { kind: null, goal: v(), seq: 0, since: 0 }, moving: false, speed: 0, wantYaw: 0, wantCrouch: 0, wantAim: 0, wantPitch: 0, angleAt: -99, goal: v(), progress: v(), progressAt: 0, stuck: 0, gait: -1, gaveUpAt: -99,
    foot: [0, 1].map((i) => ({ from: v(), to: v(), at: pose.feet[i], t: 1, dur: 0.3 })),
    known: false, lastKnown: v(), visible: false, lastSeen: -99, sightedAt: -99, meter: 0, noise: 0, alertAt: -1, alertPos: v(),
    state: 'patrol', stateAt: 0, thinkAt: 0, route: null, routeIndex: 0, waitUntil: 0, cover: -1, hide: v(), peek: v(), crouchCover: false,
    exposed: false, spent: false, blocked: false, phaseUntil: 0, bursts: 0, blanks: 0, searched: 0, huntUntil: 0, ordered: v(), anchor: v(), anchorAt: 0,
    reactAt: 0, firstBurst: true, burst: 0, missing: false, nextShot: 0, warnedAt: -99, staggerUntil: 0, deadAt: 0,
  };
}

export const createRayHit = (): RayHit => ({ hit: false, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), surface: 'concrete' });
