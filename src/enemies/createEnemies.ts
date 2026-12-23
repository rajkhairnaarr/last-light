import * as THREE from 'three';
import type { EnemiesApi, GameContext, PatrolRoute, SpawnPoint, System, TargetHit } from '../core/types';
import { refreshShadows } from '../render/lightRig';
import { type Agent, type World, between, createAgent } from './agent';
import { Bodies, FALL_TIME } from './body';
import { arrived, flankCost, relax, startAdvance, think, THINK, worthIt } from './brain';
import { createRescue } from './rescue';
import { Searcher } from './search';
import { goTo, halt, moveAgent, plantFeet } from './move';
import { Nav } from './nav';
import { RULES, Tokens, rayCapsule, raySphere } from './rules';
import { alertGroup, atPeace, hear } from './senses';
import { endBurst, updateBurst } from './shooting';
import { ROAM, createRoam } from '../game/roam';
import { type WaveHost, createRunState, createWaves } from '../game/waves';

const FADE_AT = 6, FADE_TIME = 1.2;
/** Seconds a hunt keeps following the player. */
const HUNT_FOR = 30;
/** Milliseconds a frame may spend building the walkable graph. */
const NAV_BUDGET = 4;

export interface EnemyDebug {
  id: number; state: string; x: number; y: number; z: number; alive: boolean; health: number;
  moving: boolean; speed: number; crouch: number; visible: boolean; shooting: boolean;
}

export function createEnemies(ctx: GameContext, random: () => number = Math.random) {
  let navigation: Nav | null = null;
  const agents: Agent[] = Array.from({ length: RULES.maxActive }, (_, i) => createAgent(i));
  const world: World = {
    ctx, agents, shooters: new Tokens(3), flankers: new Tokens(1), clock: 0, highHitAt: 0, provokedAt: -99, peace: 0, aim: 1, danger: 1, maxShooters: RULES.maxShooters, random,
    search: new Searcher({ flankCost, worthIt, arrived }),
    get nav() { return (navigation ??= new Nav(ctx.level)); },
  };
  const rescue = createRescue(world);
  const bodies = new Bodies(RULES.maxActive);
  ctx.scene?.add(bodies.group);
  const targets = agents.map((a) => a.view);
  let nextId = 1, alive = 0;

  const a0 = new THREE.Vector3(), a1 = new THREE.Vector3(), flat = new THREE.Vector3();
  const struck = { id: 0, headshot: false, killed: false, point: new THREE.Vector3() };

  function draw(): void {
    bodies.begin();
    for (const a of agents) if (a.active) bodies.pose(a.pose, a.points, ctx.camera ? a.pose.position.distanceTo(ctx.camera.position) : 0);
    bodies.end();
  }

  /** Somebody tried to spawn before the walkable graph was there. */
  let wanted = false;

  /**
   * -1 when five are active, when there is no floor at `at`, or while the walkable graph is still
   * being built (see navReady; a second or so from the start): nothing is queued, ask again.
   * Building it on the spot would freeze the game.
   */
  function spawn(at: SpawnPoint, options?: { route?: PatrolRoute; alerted?: boolean; health?: number; heavy?: boolean }): number {
    if (alive >= RULES.maxActive) return -1;
    const nav = world.nav;
    if (!nav.ready) {
      wanted = true;
      return -1;
    }
    const node = nav.nearest(at.position);
    if (node < 0) return -1;
    let a = agents.find((o) => !o.active);
    // No free slot: the oldest body makes way.
    a ??= agents.filter((o) => !o.alive).sort((x, y) => x.deadAt - y.deadAt)[0];
    if (!a) return -1;
    const pose = a.pose;
    pose.position.set(nav.nodeX(node), nav.nodeY(node), nav.nodeZ(node));
    pose.yaw = a.wantYaw = at.yaw;
    pose.crouch = pose.aim = pose.run = pose.flinch = pose.stagger = pose.recoil = pose.aimPitch = a.wantPitch = 0;
    pose.dead = -1;
    pose.fade = 1;
    a.id = nextId++;
    (a.view as { id: number }).id = a.id;
    a.active = a.alive = a.view.alive = true;
    a.health = a.fullHealth = options?.health ?? RULES.health;
    pose.heavy = options?.heavy ? 1 : 0;
    halt(a);
    plantFeet(a);
    a.route = options?.route ?? null;
    a.routeIndex = 0;
    a.waitUntil = a.stateAt = a.phaseUntil = 0;
    a.state = 'patrol';
    a.stateAt = world.clock;
    a.thinkAt = world.clock + (a.slot * THINK) / RULES.maxActive;
    a.known = a.visible = a.exposed = a.spent = a.blocked = a.missing = false;
    a.huntUntil = 0;
    a.anchor.copy(pose.position);
    a.anchorAt = world.clock;
    a.lastSeen = a.sightedAt = a.warnedAt = a.gaveUpAt = -99;
    a.angleAt = -99;
    a.meter = a.noise = a.burst = a.bursts = a.blanks = a.searched = a.staggerUntil = a.reactAt = 0;
    a.alertAt = a.cover = -1;
    a.lastKnown.copy(pose.position);
    a.alertPos.copy(pose.position);
    a.goal.copy(pose.position);
    a.firstBurst = true;
    if (a.route) {
      let d = Infinity;
      a.route.points.forEach((p, i) => {
        const e = p.distanceToSquared(pose.position);
        if (e < d) { d = e; a.routeIndex = i; }
      });
      goTo(world, a, a.route.points[a.routeIndex], 1.5);
    }
    if (options?.alerted) {
      // Sent in by whoever spawns them: they are told where to look.
      a.alertAt = world.clock + between(world, 0.2, 0.8);
      a.alertPos.copy(ctx.player.position);
    }
    alive++;
    draw();
    return a.id;
  }

  function release(a: Agent): void {
    endBurst(world, a);
    world.flankers.release(a.id);
    halt(a);
    a.cover = -1;
  }

  function remove(a: Agent): void {
    if (a.alive) alive--;
    release(a);
    a.active = a.alive = a.view.alive = false;
  }

  function die(a: Agent, dir: THREE.Vector3): void {
    release(a);
    a.alive = a.view.alive = false;
    alive--;
    a.deadAt = world.clock;
    a.pose.dead = 0;
    // Falls the way the shot was going, or as near to it as there is floor.
    flat.set(dir.x, 0, dir.z);
    if (flat.lengthSq() < 1e-6) flat.set(Math.sin(a.pose.yaw), 0, Math.cos(a.pose.yaw));
    flat.normalize();
    const p = a.pose.position;
    for (const turn of [0, 0.7, -0.7, 1.4, -1.4]) {
      const c = Math.cos(turn), s = Math.sin(turn);
      const x = flat.x * c - flat.z * s, z = flat.x * s + flat.z * c;
      if (world.nav.walkable(p.x, p.y, p.z, p.x + x * 1.3, p.y, p.z + z * 1.3, 0)) {
        flat.set(x, 0, z);
        break;
      }
    }
    a.pose.fall.copy(flat);
    a.velocity.set(0, 0, 0);
    alertGroup(world, a, 12);
  }

  const api: EnemiesApi & { debug(): EnemyDebug[]; readonly navReady: boolean; readonly world: World; redraw(): void } = {
    targets,
    // For tests and screenshots only.
    world,
    redraw: draw,
    get aliveCount() { return alive; },
    get navReady() { return navigation?.ready ?? false; },
    spawn,
    clear() {
      for (const a of agents) remove(a);
      world.shooters.clear();
      world.flankers.clear();
      draw();
    },
    hunt() {
      for (const a of agents) {
        if (!a.alive) continue;
        a.huntUntil = world.clock + HUNT_FOR;
        a.lastKnown.copy(ctx.player.position);
        a.known = true;
        a.meter = 1;
        a.alertAt = -1;
        // One already walking or firing at the player carries on.
        if (a.state !== 'advance') startAdvance(world, a);
      }
    },
    raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDistance: number, out: TargetHit): boolean {
      let best = maxDistance, hit: Agent | null = null, head = false;
      for (const a of agents) {
        if (!a.alive) continue;
        const k = a.points;
        const h = raySphere(origin, dir, k.head, 0.17);
        a0.copy(a.pose.position).y += 0.12;
        const body = Math.min(rayCapsule(origin, dir, k.hips, k.neck, 0.23), rayCapsule(origin, dir, k.knees, k.hips, 0.2), rayCapsule(origin, dir, a0, k.knees, 0.16));
        // The head sits on top of the chest volume: it wins when the two are touching.
        const isHead = h <= body + 0.2;
        const d = isHead ? h : body;
        if (d < best) { best = d; hit = a; head = isHead; }
      }
      if (!hit) return false;
      out.id = hit.id;
      out.distance = best;
      out.headshot = head;
      out.point.copy(dir).multiplyScalar(best).add(origin);
      a1.copy(head ? hit.points.head : hit.points.chest);
      if (!head) a1.y = out.point.y;
      out.normal.subVectors(out.point, a1).normalize();
      return true;
    },
    damage(id, amount, headshot, point, dir) {
      const a = agents.find((o) => o.alive && o.id === id);
      if (!a || !(amount > 0)) return;
      a.health -= amount;
      // A hit ends the truce, however it arrives.
      if (world.peace) world.provokedAt = world.clock;
      const killed = a.health <= 0;
      struck.id = id;
      struck.headshot = headshot;
      struck.killed = killed;
      struck.point.copy(point);
      if (killed) die(a, dir);
      else {
        const heavy = !a.pose.heavy && (headshot || amount >= 40);
        a.pose.flinch = 1;
        a.staggerUntil = Math.max(a.staggerUntil, world.clock + (heavy ? 0.7 : a.pose.heavy ? 0.04 : 0.12));
        a.nextShot = Math.max(a.nextShot, world.clock + 0.35);
        if (heavy) endBurst(world, a);
        // The shot says which way it came from, not where the shooter is.
        if (!a.visible) {
          flat.set(dir.x, 0, dir.z).normalize();
          a.lastKnown.copy(a.pose.position).addScaledVector(flat, -12);
          a.known = true;
          a.noise = 2;
        }
        a.meter = 1;
      }
      if (killed) {
        waves.killed();
        if (ctx.run.roam) wandering.killed();
      }
      ctx.events.emit('enemy:hit', struck);
    },
    debug: () => agents.filter((a) => a.active).map((a) => ({
      id: a.id, state: a.state, x: a.pose.position.x, y: a.pose.position.y, z: a.pose.position.z, alive: a.alive, health: a.health,
      moving: a.moving, speed: Math.hypot(a.velocity.x, a.velocity.z), crouch: a.pose.crouch, visible: a.visible, shooting: world.shooters.has(a.id),
    })),
  };

  ctx.run ??= createRunState();
  const host: WaveHost = {
    get aliveCount() { return alive; },
    spawn,
    tune(aim, shooters, danger) { world.aim = aim; world.maxShooters = shooters; world.danger = danger; },
  };
  const waves = createWaves(ctx, host, random);
  const wandering = createRoam(ctx, host, random);
  /** Every way into a run comes through here: only free roam itself leaves the flag set. */
  function mode(roam: boolean): void {
    ctx.run.roam = roam;
    world.peace = roam ? ROAM.calm : 0;
    if (roam) world.provokedAt = -99;
  }
  if (ctx.params) {
    ctx.beginRun = (roam = false) => {
      mode(roam);
      if (roam) wandering.start();
      else waves.fresh();
    };
  }
  const directed = () => ctx.params.room !== 'test' && !ctx.params.shot;

  const offs = [
    ctx.events.on('weapon:fire', (e) => {
      if (e.byPlayer) world.provokedAt = world.clock;
      if (e.byPlayer) for (const a of agents) hear(world, a, e.origin, RULES.gunshotHearing, true);
    }),
    ctx.events.on('player:footstep', (e) => {
      if (e.sprinting) for (const a of agents) hear(world, a, ctx.player.position, RULES.sprintHearing, false);
    }),
    ctx.events.on('player:respawn', () => {
      if (ctx.state.phase !== 'dead') return;
      mode(false);
      waves.retry();
    }),
    ctx.events.on('player:death', () => { ctx.run.deaths++; }),
    ctx.events.on('state', ({ phase }) => {
      if (phase === 'playing') return;
      // Nothing keeps firing outside play.
      for (const a of agents) endBurst(world, a);
      if (phase === 'menu') {
        api.clear();
        mode(false);
        waves.stop();
      }
    }),
  ];

  /** Grey stand-ins are for composing shots and the menu, not for play. */
  function standins(): void {
    const group = ctx.level.root.getObjectByName('standins');
    const want = ctx.params.shot !== null || ctx.state.phase === 'menu' || ctx.state.phase === 'loading';
    if (!group || group.visible === want) return;
    group.visible = want;
    refreshShadows();
  }

  const system: System = {
    name: 'enemies',
    fixedUpdate(dt) {
      if (ctx.state.phase !== 'playing') return;
      if (!world.nav.ready) return;
      world.clock += dt;
      let any = false;
      const calm = atPeace(world);
      for (const a of agents) {
        if (!a.active) continue;
        any = true;
        if (a.alive) {
          if (world.clock >= a.thinkAt) {
            a.thinkAt = world.clock + THINK;
            if (calm) relax(world, a);
            think(world, a);
            rescue(a);
          }
          moveAgent(world, a, dt);
          updateBurst(world, a);
        } else {
          a.pose.dead = world.clock - a.deadAt;
          a.pose.fade = 1 - THREE.MathUtils.clamp((a.pose.dead - FADE_AT) / FADE_TIME, 0, 1);
          if (a.pose.dead > Math.max(FALL_TIME, FADE_AT + FADE_TIME)) a.active = false;
        }
      }
      // Paths and vantage points, a fixed amount of work a step, one order at a time.
      world.search.step(world);
      if (directed()) {
        if (ctx.run.roam) wandering.step(dt);
        else waves.step(dt);
      }
      if (any) draw();
    },
    update() {
      standins();
      // Built in slices, from the menu on, so loading does not wait for it.
      if ((directed() || wanted) && !world.nav.ready) world.nav.build(NAV_BUDGET);
    },
    dispose() {
      offs.forEach((off) => off());
      ctx.scene?.remove(bodies.group);
      bodies.dispose();
    },
  };
  return { api, system, world, waves };
}
