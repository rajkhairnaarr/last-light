import * as THREE from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import { createGameState } from '../../src/core/state';
import type { Area, GameContext, LevelData, SpawnPoint } from '../../src/core/types';
import { createSaveStore } from '../../src/game/saveStore';
import { CHASE, WAVES } from '../../src/game/waveData';
import { PACE, createRunState, createWaves } from '../../src/game/waves';
import { createLevel } from '../../src/level/createLevel';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';

const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) } as unknown as Storage;
};
let level: LevelData;
const collision = createCollisionWorld();
beforeAll(() => {
  const events = createEventBus();
  level = createLevel({
    events, state: createGameState(events), camera: new THREE.PerspectiveCamera(), scene: new THREE.Scene(), look: { ...DEFAULT_LOOK }, quality: { tier: 'low' }, collision,
  } as unknown as GameContext);
  collision.build(level.colliders);
}, 60_000);

/** The director with a host that counts robots instead of simulating them. */
function game(storage: Storage = memory()) {
  const events = createEventBus();
  const save = createSaveStore(() => storage);
  const player = { position: level.playerSpawn.position.clone(), eye: new THREE.Vector3(), yaw: level.playerSpawn.yaw, pitch: 0 };
  const hunt = vi.fn();
  const waves_: string[] = [];
  const ctx = {
    level, collision, events, save, player, camera: new THREE.PerspectiveCamera(70, 2.16), run: createRunState(),
    weapons: { addAmmo: vi.fn() }, enemies: { hunt },
  } as unknown as GameContext;
  events.on('wave', (e) => waves_.push(`${e.status} ${e.index}`));
  let alive = 0, spawned = 0, seed = 7;
  const host = {
    get aliveCount() { return alive; },
    spawn(_: SpawnPoint) { alive++; return ++spawned; },
    tune() {},
  };
  const waves = createWaves(ctx, host, () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const step = (seconds: number) => {
    for (let i = 0; i < seconds * 30; i++) {
      player.eye.copy(player.position).y += 1.65;
      waves.step(1 / 30);
    }
  };
  const kill = (n = 1) => {
    for (let i = 0; i < n && alive > 0; i++) {
      alive--;
      waves.killed();
      events.emit('enemy:hit', { id: 0, headshot: false, killed: true, point: player.position });
    }
  };
  /** Kills whatever arrives until the wave is over. Returns how many. */
  const clear = () => {
    const before = ctx.run.kills, wave = ctx.run.wave;
    for (let i = 0; i < 400 && ctx.run.stage === 'fight' && ctx.run.wave === wave; i++) { step(1); kill(5); }
    return ctx.run.kills - before;
  };
  return { ctx, waves, player, hunt, events, log: waves_, step, kill, clear, get alive() { return alive; }, get spawned() { return spawned; }, empty() { alive = 0; }, storage };
}

const centreOf = (area: Area) => {
  const own = level.enemySpawns.filter((s) => s.area === area);
  return own.reduce((a, s) => a.addScaledVector(s.position, 1 / own.length), new THREE.Vector3());
};

describe('waves', () => {
  it('runs five waves in order with their totals, saving a checkpoint after each, then the boat', () => {
    const g = game();
    g.waves.fresh();
    g.step(PACE.opening + 0.5);
    for (let w = 0; w < WAVES.length; w++) {
      expect(g.ctx.run.wave).toBe(w);
      expect(g.clear()).toBe(WAVES[w].total);
      expect(g.ctx.save.data.checkpoint).toBe(w + 1);
      expect(g.ctx.save.data.runKills).toBe(g.ctx.run.kills);
      g.step(PACE.breather + 0.5);
    }
    expect(g.log).toEqual(WAVES.flatMap((_, i) => [`start ${i}`, `clear ${i}`]));
    expect(g.ctx.run.stage).toBe('escape');
    g.step(30);
    expect(g.alive).toBeGreaterThan(0);
    expect(g.alive).toBeLessThanOrEqual(CHASE.active);
  });

  it('moves on only through kills', () => {
    const g = game();
    g.waves.fresh();
    g.step(120);
    expect(g.ctx.run).toMatchObject({ stage: 'fight', wave: 0, left: WAVES[0].total, kills: 0 });
    expect(g.alive).toBe(WAVES[0].active);
  });

  it.each([12, 20, 40])('neither skips nor stalls with the player hovering %d m above any area', (height) => {
    for (const area of ['aft', 'foredeck', 'bridge', 'dock', 'shore'] as const) {
      for (let w = 0; w < WAVES.length; w++) {
        const storage = memory();
        createSaveStore(() => storage).update({ checkpoint: w });
        const g = game(storage);
        g.player.position.copy(area === 'aft' ? level.playerSpawn.position : centreOf(area)).y += height;
        g.waves.fresh();
        g.step(PACE.retry + 20);
        expect([area, w, g.ctx.run.wave, g.alive]).toEqual([area, w, w, WAVES[w].active]);
        expect(g.clear()).toBe(WAVES[w].total);
      }
    }
  }, 60_000);

  it('starts the same wave again, full count, after a death', () => {
    const g = game();
    g.waves.fresh();
    g.step(PACE.opening + 0.5);
    g.clear();
    g.step(PACE.breather + 6);
    g.kill(3);
    expect(g.ctx.run.left).toBeLessThan(WAVES[1].total);
    g.empty();
    g.waves.retry();
    expect(g.ctx.run).toMatchObject({ wave: 1, left: WAVES[1].total, stage: 'ready' });
    g.step(PACE.retry + 0.5);
    expect(g.clear()).toBe(WAVES[1].total);
  });

  it('continues from the save, and goes straight to the boat after wave five', () => {
    const storage = memory();
    createSaveStore(() => storage).update({ checkpoint: 3, runTime: 200, runKills: 31 });
    const g = game(storage);
    g.waves.fresh();
    expect(g.ctx.run).toMatchObject({ wave: 3, time: 200, kills: 31, left: WAVES[3].total });
    createSaveStore(() => storage).update({ checkpoint: WAVES.length });
    const h = game(storage);
    h.waves.fresh();
    expect(h.ctx.run.stage).toBe('escape');
    h.waves.retry();
    expect(h.ctx.run.stage).toBe('escape');
  });

  it('sends the last two hunting after a quiet spell, and not before', () => {
    const g = game();
    g.waves.fresh();
    g.step(PACE.opening + 20);
    g.step(PACE.quiet + 5);
    // Three standing and more to come: left alone.
    expect(g.hunt).not.toHaveBeenCalled();
    for (let i = 0; i < 60 && !(g.spawned === WAVES[0].total && g.alive === 2); i++) { if (g.alive > 2 || g.spawned < WAVES[0].total) g.kill(); g.step(2); }
    expect(g.alive).toBe(2);
    g.events.emit('player:damage', { amount: 5, from: g.player.position });
    g.step(PACE.quiet - 1);
    expect(g.hunt).not.toHaveBeenCalled();
    g.step(2);
    expect(g.hunt).toHaveBeenCalledTimes(1);
    g.step(PACE.again + 0.5);
    expect(g.hunt).toHaveBeenCalledTimes(2);
  });
});
