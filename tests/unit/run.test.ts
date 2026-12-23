import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { createGameState } from '../../src/core/state';
import type { GameContext, WeaponView } from '../../src/core/types';
import { PICKUP, createPickups } from '../../src/game/pickups';
import { createRunSystem } from '../../src/game/runSystem';
import { createSaveStore } from '../../src/game/saveStore';
import { createRunState } from '../../src/game/waves';
import { BOAT } from '../../src/level/boat';
import { createLayout } from '../../src/level/layout';

const layout = createLayout();

function game() {
  const events = createEventBus();
  const data = new Map<string, string>();
  const save = createSaveStore(() => ({ getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) }) as unknown as Storage);
  const list: WeaponView[] = [{ id: 'rifle', name: 'Rifle', magazine: 30, magazineSize: 30, reserve: 150 }, { id: 'pistol', name: 'Pistol', magazine: 12, magazineSize: 12, reserve: 48 }];
  const weapons = { list, current: 0, addAmmo(f: number) { for (const w of list) w.reserve += Math.ceil(120 * f); } };
  const player = { position: layout.playerSpawn.position.clone(), health: 100, maxHealth: 100, alive: true };
  const ctx = {
    events, save, weapons, player, state: createGameState(events), params: { room: 'level', shot: null }, scene: new THREE.Scene(),
    level: { ...layout }, run: createRunState(), enemies: { targets: [], clear() {} }, time: 0,
  } as unknown as GameContext;
  ctx.state.setPhase('playing');
  return { ctx, player, weapons, save };
}

describe('boarding', () => {
  const e = layout.extraction.position;
  const attempt = (x: number, y: number, z: number, stage: 'escape' | 'fight' = 'escape') => {
    const g = game();
    const system = createRunSystem(g.ctx);
    g.ctx.run.stage = stage;
    g.player.position.set(x, y, z);
    system.fixedUpdate!(1 / 60);
    return g.ctx.state.phase === 'extraction';
  };
  it('takes the player from the plank, or from the air onto the boat', () => {
    expect(attempt(e.x, e.y, e.z)).toBe(true);
    expect(attempt(BOAT.x, 3, BOAT.z)).toBe(true);
  });
  it('not from 10 m away, from 15 m above, or before the waves are over', () => {
    expect(attempt(e.x + 10, e.y, e.z)).toBe(false);
    expect(attempt(e.x, e.y, e.z + 10)).toBe(false);
    expect(attempt(BOAT.x, e.y + 15, BOAT.z)).toBe(false);
    expect(attempt(e.x, e.y + 15, e.z)).toBe(false);
    expect(attempt(e.x, e.y, e.z, 'fight')).toBe(false);
  });
  it('saves best time and kills, and clears the run', () => {
    const g = game();
    const system = createRunSystem(g.ctx);
    const finish = (time: number, kills: number) => {
      g.ctx.state.setPhase('playing');
      g.save.update({ checkpoint: 5, runTime: time, runKills: kills });
      Object.assign(g.ctx.run, { stage: 'escape', time, kills });
      g.player.position.copy(e);
      system.fixedUpdate!(1 / 60);
    };
    finish(300, 50);
    finish(250, 48);
    finish(400, 52);
    expect(g.save.data).toEqual({ version: 1, checkpoint: -1, runTime: 0, runKills: 0, bestTime: 250, totalKills: 150, completions: 3 });
  });
});

describe('supplies', () => {
  const at = new THREE.Vector3(3, 1, 3);
  const beside = (health: number, rifle: number, pistol: number) => {
    const g = game();
    const pickups = createPickups(g.ctx);
    pickups.stock(0);
    g.player.health = health;
    g.weapons.list[0].reserve = rifle;
    g.weapons.list[0].magazine = 0;
    g.weapons.list[1].reserve = pistol;
    g.weapons.list[1].magazine = 0;
    const took: string[] = [];
    g.ctx.events.on('pickup', (p) => took.push(p.kind));
    for (const item of pickups.items.filter((i) => i.live)) {
      g.player.position.copy(item.root.position).y -= 1;
      pickups.update(1 / 60);
    }
    return { g, took, pickups };
  };
  it('gives health and ammunition only when useful', () => {
    expect(beside(100, 150, 60).took).toEqual([]);
    const hurt = beside(30, 150, 60);
    expect(new Set(hurt.took)).toEqual(new Set(['health']));
    expect(hurt.g.player.health).toBe(Math.min(100, 30 + PICKUP.health * hurt.took.length));
    const dry = beside(100, 0, 0);
    expect(new Set(dry.took)).toEqual(new Set(['ammo']));
    expect(dry.g.weapons.list[0].reserve).toBeGreaterThan(0);
  });
  it('drops from fallen robots when the player runs short', () => {
    const g = game();
    const pickups = createPickups(g.ctx);
    g.weapons.list[0].reserve = 0;
    pickups.killed(at);
    expect(pickups.items.filter((i) => i.live).map((i) => i.kind)).toEqual(['ammo']);
  });
  it('never leaves the player with no rounds anywhere', () => {
    const g = game();
    const system = createRunSystem(g.ctx);
    for (const w of g.weapons.list) w.magazine = w.reserve = 0;
    for (let i = 0; i < 150; i++) system.fixedUpdate!(1 / 60);
    expect(g.weapons.list.some((w) => w.magazine + w.reserve > 0)).toBe(true);
  });
});
