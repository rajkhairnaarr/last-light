import * as THREE from 'three';
import type { Area, GameContext, PatrolRoute, RunState, SpawnPoint } from '../core/types';
import { RULES, inView } from '../enemies/rules';
import { CHASE, HEAVY_HEALTH, OPENING, WAVES } from './waveData';

export interface WaveHost {
  readonly aliveCount: number;
  spawn(at: SpawnPoint, options?: { route?: PatrolRoute; alerted?: boolean; health?: number; heavy?: boolean }): number;
  tune(aim: number, shooters: number, danger: number): void;
}

export const PACE = {
  /** Seconds of flight before the first wave, before a retried one, and between two waves. */
  opening: 10.6, retry: 3, breather: 5,
  minDistance: 15,
  /** After this long without a hidden place to come from, they come in plain sight, further off. */
  patience: 2.5, openDistance: 20,
  /** Between two arrivals. */
  gap: 0.45,
  /** This long without a shot exchanged, this few left: they come for the player, and are told again every so often. */
  quiet: 25, stragglers: 2, again: 5,
} as const;

export const createRunState = (): RunState => ({ stage: 'idle', roam: false, wave: 0, waves: WAVES.length, left: 0, kills: 0, deaths: 0, time: 0, title: '', line: '', noteId: 0, area: new THREE.Vector3() });

/** Where a robot can walk in from: unseen and not too close. Shared by the waves and free roam. */
export function createSpawnSearch(ctx: GameContext, random: () => number) {
  const eye = new THREE.Vector3(), probe = new THREE.Vector3();
  const recent: { p: THREE.Vector3; t: number }[] = [];

  function exposed(p: THREE.Vector3): { los: boolean; seen: boolean } {
    const player = ctx.player;
    eye.copy(player.position).y += 1.65;
    let los = false, seen = false;
    for (const h of [0.4, 1.1, 1.7]) {
      probe.copy(p).y += h;
      if (!ctx.collision.lineOfSight(eye, probe)) continue;
      los = true;
      seen ||= inView(player.eye, player.yaw, player.pitch, ctx.camera.fov, ctx.camera.aspect, probe, 1.1);
    }
    return { los, seen };
  }

  return {
    reset(): void { recent.length = 0; },
    /** Keeps the next one from the same spot for a while. */
    used(p: THREE.Vector3, clock: number): void {
      recent.push({ p, t: clock });
      if (recent.length > 8) recent.shift();
    },
    /**
     * The best place in the area to walk in from, unseen if there is one. `plain`: in sight will do,
     * further off. `nearest`: anywhere at all, as close to that point as can be.
     */
    place(area: Area, clock: number, plain: boolean, nearest?: THREE.Vector3): { at: SpawnPoint; routes: PatrolRoute[] } | null {
      const level = ctx.level, player = ctx.player.position;
      const routes = level.patrolRoutes.filter((r) => r.area === area);
      let best: SpawnPoint | null = null, rank = Infinity;
      const offer = (at: SpawnPoint, base: number) => {
        const d = at.position.distanceTo(player);
        if (d < (plain ? PACE.openDistance : PACE.minDistance) || recent.some((r) => clock - r.t < 6 && r.p.distanceTo(at.position) < 2.5)) return;
        const v = exposed(at.position);
        if (v.seen && !plain) return;
        const score = nearest ? at.position.distanceTo(nearest) : base + (v.los ? 1 : 0) + random() * 1.5;
        if (score < rank) { rank = score; best = at; }
      };
      for (const s of level.enemySpawns) if (nearest || s.area === area) offer(s, 0);
      for (const r of routes) for (const position of r.points) offer({ position, yaw: random() * 6.28, area }, 1.5);
      return best && { at: best, routes };
    },
  };
}

/** Five waves, then the run to the boat. Only kills move it on, so flying off can neither skip nor stall it. */
export function createWaves(ctx: GameContext, host: WaveHost, random: () => number) {
  const run = ctx.run;
  const spots = createSpawnSearch(ctx, random);
  let timer = 0, sent = 0, waiting = 0, nextAt = 0, clock = 0, opened = 0, quietFrom = 0;
  const event = { index: 0, status: 'start' as 'start' | 'clear' };
  // A shot exchanged: a robot hit, a robot firing, or the player hurt. The player's misses do not count.
  const exchanged = () => { quietFrom = clock; };
  ctx.events.on('enemy:hit', exchanged);
  ctx.events.on('player:damage', exchanged);
  ctx.events.on('weapon:fire', (e) => { if (!e.byPlayer) exchanged(); });

  function say(title: string, line: string): void {
    run.title = title;
    run.line = line;
    run.noteId++;
  }

  function centre(area: Area): void {
    const own = ctx.level.enemySpawns.filter((s) => s.area === area);
    run.area.set(0, 0, 0);
    for (const s of own) run.area.addScaledVector(s.position, 1 / own.length);
    run.area.y += 1;
  }

  /** Brings them in one after the other. True once all of them have come. */
  function arrive(areas: readonly Area[], total: number, active: number, alerted: boolean, health: number, heavyEvery: number): boolean {
    if (sent >= total) return true;
    if (host.aliveCount >= Math.min(active, RULES.maxActive) || clock < nextAt) return false;
    waiting += 0.25;
    nextAt = clock + 0.25;
    // Somebody right on top of the area must not hold the wave up: then they walk over from next door.
    const spot = spots.place(areas[sent % areas.length], clock, waiting > PACE.patience) ?? (waiting > PACE.patience * 1.6 ? spots.place(areas[sent % areas.length], clock, true, run.area) : null);
    if (!spot) return false;
    const heavy = heavyEvery > 0 && sent % heavyEvery === heavyEvery - 1;
    const id = host.spawn(spot.at, {
      route: spot.routes.length ? spot.routes[sent % spot.routes.length] : undefined,
      alerted: alerted || spot.at.area !== areas[sent % areas.length], heavy, health: heavy ? HEAVY_HEALTH : health,
    });
    if (id < 0) return false;
    spots.used(spot.at.position, clock);
    sent++;
    waiting = 0;
    nextAt = clock + PACE.gap;
    return false;
  }

  function startWave(): void {
    const def = WAVES[run.wave];
    run.stage = 'fight';
    run.left = def.total;
    sent = waiting = nextAt = 0;
    quietFrom = clock;
    host.tune(def.aim, def.shooters, def.danger);
    say(`Wave ${run.wave + 1}`, def.line);
    event.index = run.wave;
    event.status = 'start';
    ctx.events.emit('wave', event);
  }

  function toBoat(): void {
    run.stage = 'escape';
    run.left = 0;
    sent = waiting = 0;
    nextAt = clock + 4;
    host.tune(1.8, 4, 3.4);
    run.area.copy(ctx.level.extraction.position).y += 2;
    say('Reach the boat', 'The last of us are aboard. Bring them the light.');
  }

  /** From the saved checkpoint, or from the start. */
  function begin(wait: number): void {
    const from = Math.max(0, ctx.save?.data.checkpoint ?? 0);
    timer = wait;
    sent = waiting = nextAt = clock = opened = quietFrom = 0;
    spots.reset();
    if (from >= WAVES.length) {
      run.wave = WAVES.length - 1;
      toBoat();
      return;
    }
    run.wave = from;
    run.left = WAVES[from].total;
    run.stage = 'ready';
    centre(WAVES[from].areas[0]);
  }

  return {
    /** A new or continued run. */
    fresh(): void {
      const data = ctx.save?.data;
      const resumed = (data?.checkpoint ?? -1) >= 0;
      run.kills = resumed ? data.runKills ?? 0 : 0;
      run.time = resumed ? data.runTime : 0;
      run.deaths = 0;
      run.title = run.line = '';
      begin(resumed ? PACE.retry : PACE.opening);
      if (!resumed) { opened = 1; say('', OPENING[0]); }
    },
    /** The same wave again after a death. */
    retry(): void { begin(PACE.retry); },
    stop(): void { run.stage = 'idle'; },
    killed(): void {
      run.kills++;
      if (run.stage === 'fight') run.left = Math.max(0, run.left - 1);
    },
    step(dt: number): void {
      if (run.stage === 'idle') return;
      clock += dt;
      run.time += dt;
      if (run.stage === 'ready') {
        if (opened > 0 && opened < OPENING.length && clock > 3.5 * opened) say('', OPENING[opened++]);
        if ((timer -= dt) <= 0) startWave();
      } else if (run.stage === 'fight') {
        const def = WAVES[run.wave];
        // The first ones are on patrol, to be surprised. The rest know where the noise is.
        const all = arrive(def.areas, def.total, def.active, sent >= def.active, def.health, def.heavyEvery);
        run.left = def.total - sent + host.aliveCount;
        // The last ones must not be able to hold a wave up by hiding.
        if (all && host.aliveCount > 0 && host.aliveCount <= PACE.stragglers && clock - quietFrom >= PACE.quiet) {
          ctx.enemies.hunt?.();
          quietFrom = clock - PACE.quiet + PACE.again;
        }
        if (!all || host.aliveCount > 0) return;
        event.index = run.wave;
        event.status = 'clear';
        ctx.save?.update({ checkpoint: run.wave + 1, runTime: run.time, runKills: run.kills });
        ctx.weapons?.addAmmo(0.5);
        ctx.events.emit('wave', event);
        if (run.wave + 1 >= WAVES.length) return toBoat();
        run.stage = 'clear';
        timer = PACE.breather;
        say(`Wave ${run.wave + 1} clear`, 'Checkpoint saved');
      } else if (run.stage === 'clear') {
        if ((timer -= dt) > 0) return;
        run.wave++;
        centre(WAVES[run.wave].areas[0]);
        startWave();
      } else if (run.stage === 'escape') {
        arrive(['shore'], CHASE.total, CHASE.active, true, 90, 0);
      }
    },
  };
}
export type Waves = ReturnType<typeof createWaves>;
