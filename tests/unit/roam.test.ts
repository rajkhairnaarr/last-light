import * as THREE from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import { createGameState } from '../../src/core/state';
import type { GameContext, LevelData, WeaponView } from '../../src/core/types';
import { createEnemies } from '../../src/enemies/createEnemies';
import { ROAM } from '../../src/game/roam';
import { createRunSystem } from '../../src/game/runSystem';
import { createSaveStore } from '../../src/game/saveStore';
import { createLevel } from '../../src/level/createLevel';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { placeRun } from '../../src/ui/menus/run';

let level: LevelData;
const collision = createCollisionWorld();
beforeAll(() => {
  const events = createEventBus();
  level = createLevel({
    events, state: createGameState(events), camera: new THREE.PerspectiveCamera(), scene: new THREE.Scene(), look: { ...DEFAULT_LOOK }, quality: { tier: 'low' }, collision,
  } as unknown as GameContext);
  collision.build(level.colliders);
}, 60_000);

/** The real enemies and director on the real level; the player and the guns are stand-ins. */
function game() {
  const events = createEventBus();
  const data = new Map<string, string>();
  const save = createSaveStore(() => ({ getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) }) as unknown as Storage);
  save.update({ checkpoint: 2, runTime: 111, runKills: 15, bestTime: 500, totalKills: 40, completions: 1 });
  const rifle: WeaponView = { id: 'rifle', name: 'Rifle', magazine: 30, magazineSize: 30, reserve: 120 };
  const player = {
    position: level.playerSpawn.position.clone(), velocity: new THREE.Vector3(), eye: new THREE.Vector3(), yaw: 0, pitch: 0,
    crouching: false, alive: true, aim: 0, recoil: new THREE.Vector2(), health: 100, maxHealth: 100, hurt: vi.fn(), revive: () => events.emit('player:respawn', {}),
    teleport(p: THREE.Vector3, yaw: number) { this.position.copy(p); this.yaw = yaw; this.eye.copy(p).y += 1.65; },
  };
  const state = createGameState(events);
  const ctx = {
    level, collision, events, save, player, state, camera: new THREE.PerspectiveCamera(70, 2.16), scene: new THREE.Scene(), look: DEFAULT_LOOK,
    params: { room: 'level', shot: null }, input: { reset() {} },
    weapons: { list: [rifle, { ...rifle, id: 'sidearm' }], current: 0, reset: () => { rifle.magazine = 30; rifle.reserve = 120; }, addAmmo: (f: number) => { rifle.reserve = Math.min(120, rifle.reserve + Math.ceil(120 * f)); } },
  } as unknown as GameContext;
  let n = 7;
  const enemies = createEnemies(ctx, () => (n = (n * 16807) % 2147483647) / 2147483647);
  ctx.enemies = enemies.api;
  enemies.world.nav.build();
  state.setPhase('playing');
  const run = (seconds: number, each?: () => void) => {
    for (let i = 0; i < seconds * 60; i++) {
      enemies.system.fixedUpdate!(1 / 60);
      each?.();
    }
  };
  const live = () => enemies.world.agents.filter((a) => a.alive);
  /** A shot that hits nothing. */
  const shoot = () => events.emit('weapon:fire', { weapon: 'rifle', origin: player.eye, dir: new THREE.Vector3(0, 0, -1), end: new THREE.Vector3(), byPlayer: true });
  const kill = (id: number) => enemies.api.damage(id, 999, false, new THREE.Vector3(), new THREE.Vector3(0, 0, 1));
  const begin = () => placeRun(ctx, false, true);
  return { ctx, events, save, player, rifle, enemies, state, run, live, shoot, kill, begin };
}

/** Puts the player on the ground in the open, two or three strides from a robot. */
function stepUpTo(g: ReturnType<typeof game>) {
  const a = g.live()[0], p = a.pose.position;
  g.player.teleport(new THREE.Vector3(p.x - Math.sin(a.pose.yaw) * 4, p.y, p.z - Math.cos(a.pose.yaw) * 4), a.pose.yaw + Math.PI);
  return a;
}

describe('free roam', () => {
  it('sets four on patrol in four areas, one in five armoured, and says nothing', () => {
    const g = game();
    g.begin();
    g.run(2);
    expect(g.ctx.run).toMatchObject({ roam: true, stage: 'roam', title: '', line: '' });
    expect(g.live()).toHaveLength(ROAM.active);
    expect(new Set(g.live().map((a) => a.route?.area)).size).toBe(4);
    expect(g.live().filter((a) => a.pose.heavy)).toHaveLength(0);
    g.kill(g.live()[0].id);
    g.run(10);
    expect(g.live().filter((a) => a.pose.heavy)).toHaveLength(1);
    expect(g.ctx.run.time).toBe(0);
  });

  it('is ignored until a shot, fought then, and left alone 12 s after the last one', () => {
    const g = game();
    g.begin();
    g.run(2);
    const a = stepUpTo(g);
    g.run(8);
    expect(g.live().every((r) => r.state === 'patrol' && !r.visible && r.burst === 0)).toBe(true);
    g.shoot();
    let fought = false;
    for (let i = 0; i < 6; i++) { g.run(2, () => { fought ||= a.burst > 0; }); g.shoot(); }
    expect(fought).toBe(true);
    expect(g.live().some((r) => r.state !== 'patrol' && r.state !== 'return')).toBe(true);
    let late = 0;
    g.run(ROAM.calm + 2, () => { if (g.enemies.world.clock - g.enemies.world.provokedAt > ROAM.calm + 0.1) late += g.live().filter((r) => r.burst > 0).length; });
    expect(late).toBe(0);
    expect(g.live().every((r) => r.state === 'patrol' || r.state === 'return')).toBe(true);
    // A hit alone, with no shot heard, ends the truce too.
    g.enemies.api.damage(a.id, 1, false, new THREE.Vector3(), new THREE.Vector3(0, 0, 1));
    g.run(1);
    expect(a.state === 'patrol' || a.state === 'return').toBe(false);
  });

  it('keeps the reserve full', () => {
    const g = game();
    g.begin();
    g.rifle.reserve = 0;
    g.run(0.1);
    expect(g.rifle.reserve).toBe(120);
  });

  it('replaces a destroyed one after 4 to 8 s, far off and unseen', () => {
    const g = game();
    g.begin();
    g.run(2);
    for (let k = 0; k < 8; k++) {
      const ids = new Set(g.live().map((a) => a.id));
      g.kill(g.live()[0].id);
      let t = 0, after = -1;
      g.run(14, () => {
        t += 1 / 60;
        const fresh = g.live().find((a) => !ids.has(a.id));
        if (after >= 0 || !fresh) return;
        after = t;
        expect(fresh.pose.position.distanceTo(g.player.position)).toBeGreaterThanOrEqual(14.5);
        expect(fresh.alertAt).toBe(-1);
      });
      expect(after).toBeGreaterThanOrEqual(ROAM.replaceMin - 0.05);
      expect(after).toBeLessThanOrEqual(ROAM.replaceMax + 3);
      expect(g.live()).toHaveLength(ROAM.active);
    }
  });

  it('leaves the save alone, and lays out no supplies', () => {
    const g = game();
    const before = { ...g.save.data };
    const system = createRunSystem(g.ctx);
    g.begin();
    g.run(2);
    for (const a of g.live()) g.kill(a.id);
    g.run(10, () => system.fixedUpdate!(1 / 60));
    system.update!(1 / 60);
    expect(g.save.data).toEqual(before);
    expect((g.ctx.scene.getObjectByName('pickups')?.children ?? []).some((c) => c.visible)).toBe(false);
    g.state.setPhase('menu');
    expect(g.save.data).toEqual(before);
    // Continue after roaming starts from the saved checkpoint as before.
    placeRun(g.ctx, true);
    expect(g.ctx.run).toMatchObject({ roam: false, stage: 'ready', wave: 2, kills: 15, time: 111 });
  });

  it('is switched off by every other way into a run', () => {
    const g = game();
    const off = (go: () => void) => {
      g.state.setPhase('playing');
      g.begin();
      expect(g.ctx.run.roam).toBe(true);
      go();
      expect(g.ctx.run.roam).toBe(false);
      expect(g.ctx.run.stage).not.toBe('roam');
      expect(g.enemies.world.peace).toBe(0);
    };
    off(() => placeRun(g.ctx, false));
    off(() => placeRun(g.ctx, true));
    off(() => g.ctx.beginRun!());
    off(() => { g.state.setPhase('menu'); });
    off(() => { g.state.setPhase('dead'); g.player.revive(); });
  });
});
