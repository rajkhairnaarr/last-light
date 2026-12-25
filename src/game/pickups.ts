import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { GameContext, SpawnPoint } from '../core/types';
import { WAVES } from './waveData';

type Kind = 'health' | 'ammo';
const COUNT = 4;
export const PICKUP = { reach: 1.7, pull: 5, health: 60, ammo: 0.5, dropEvery: 3, life: 45 } as const;

/** Coloured boxes in one geometry: [w, h, d, x, y, z, hex, glow]. */
function crate(parts: number[][]): THREE.BufferGeometry {
  return mergeGeometries(parts.map(([w, h, d, x, y, z, hex, glow]) => {
    const g = new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(), n = g.getAttribute('position').count;
    const c = new THREE.Color(hex).multiplyScalar(glow || 1), a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      // A little shading by face, since these are lit by themselves.
      const ny = g.getAttribute('normal').getY(i), k = glow ? 1 : 0.55 + 0.45 * Math.max(0, ny) + 0.12 * g.getAttribute('normal').getX(i);
      a.set([c.r * k, c.g * k, c.b * k], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    g.deleteAttribute('uv');
    return g;
  }))!;
}
const medkit = () => crate([
  [0.46, 0.3, 0.2, 0, 0, 0, 0xc9bda0, 0], [0.48, 0.05, 0.22, 0, 0, 0, 0x4a3a2a, 0], [0.16, 0.04, 0.05, 0, 0.18, 0, 0x2a2420, 0],
  [0.2, 0.06, 0.225, 0, 0.0, 0, 0xff6a28, 2.4], [0.06, 0.2, 0.225, 0, 0.0, 0, 0xff6a28, 2.4],
]);
const ammoBox = () => crate([
  [0.44, 0.26, 0.24, 0, 0, 0, 0x6a6238, 0], [0.46, 0.05, 0.26, 0, 0.13, 0, 0x4a4426, 0], [0.2, 0.03, 0.04, 0, 0.19, 0, 0x2a2618, 0],
  ...[-0.12, -0.04, 0.04, 0.12].map((x) => [0.035, 0.13, 0.25, x, -0.01, 0, 0xffb54a, 1.9]),
]);

/** Supplies: two or three laid out for every wave, more from fallen robots. They drift toward whoever comes close, so a flyer can sweep them up. */
export function createPickups(ctx: GameContext) {
  const group = new THREE.Group();
  group.name = 'pickups';
  const material = new THREE.MeshBasicMaterial({ vertexColors: true });
  const beamMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexColors: true, fog: false,
    // Added light has no order: two passes would draw the same picture and make three look the shader up twice a frame.
    forceSinglePass: true });
  // A soft column of light, bright at the foot: seen from the air and through the rain.
  const beam = new THREE.CylinderGeometry(0.1, 0.2, 5, 8, 1, true).translate(0, 2.4, 0);
  beam.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: beam.getAttribute('position').count }, (_, i) => (beam.getAttribute('position').getY(i) < 1 ? [0.55, 0.24, 0.07] : [0, 0, 0])).flat(), 3));
  const geos = { health: medkit(), ammo: ammoBox() };
  const items = (['health', 'ammo'] as Kind[]).flatMap((kind) => Array.from({ length: COUNT }, () => {
    const root = new THREE.Group(), box = new THREE.Mesh(geos[kind], material);
    box.scale.setScalar(1.35);
    root.add(box, new THREE.Mesh(beam, beamMat));
    root.visible = false;
    group.add(root);
    return { kind, root, box, live: false, left: 0, base: 0 };
  }));
  ctx.scene.add(group);
  const chest = new THREE.Vector3(), d = new THREE.Vector3();
  const event = { kind: 'health' as Kind };
  let kills = 0;

  function put(kind: Kind, p: THREE.Vector3, life: number): void {
    const own = items.filter((i) => i.kind === kind);
    const it = own.find((i) => !i.live) ?? own.sort((a, b) => a.left - b.left)[0];
    it.live = it.root.visible = true;
    it.left = life;
    it.root.position.copy(p);
    it.base = p.y + 0.75;
    it.root.position.y = it.base;
  }
  const useful = (kind: Kind): boolean => (kind === 'health'
    ? ctx.player.health < ctx.player.maxHealth - 5
    : ctx.weapons.list.some((w) => w.reserve + w.magazine < (w.id === 'rifle' ? 150 : 60)));

  return {
    group, items,
    clear(): void { for (const i of items) i.live = i.root.visible = false; },
    /** Lays out what the coming wave needs, nearest to its fight. */
    stock(wave: number): void {
      const level = ctx.level, areas = WAVES[wave].areas;
      const near = (s: SpawnPoint) => (areas.includes(s.area) ? 0 : 100) + s.position.distanceTo(ctx.run.area) * 0.1;
      const spots = [...level.pickupPoints].sort((a, b) => near(a) - near(b)).slice(0, 4);
      // A sword needs no ammunition: the same health as ever, and nothing else.
      spots.forEach((s, i) => { if (i % 2 || !ctx.weapons.blade) put(i % 2 ? 'health' : 'ammo', s.position, Infinity); });
    },
    killed(at: THREE.Vector3): void {
      if (ctx.weapons.blade) {
        if (ctx.player.health < 50) put('health', at, PICKUP.life);
        return;
      }
      const rifle = ctx.weapons.list[0], low = rifle.magazine + rifle.reserve < 60, hurt = ctx.player.health < 50;
      // Whoever is running short gets something from every one.
      if (++kills % PICKUP.dropEvery && !low && !hurt) return;
      put(hurt && !(low && kills % 2) ? 'health' : 'ammo', at, PICKUP.life);
    },
    update(dt: number): void {
      const p = ctx.player;
      chest.copy(p.position).y += 1;
      const playing = ctx.state.phase === 'playing' && p.alive;
      for (const i of items) {
        if (!i.live) continue;
        if ((i.left -= dt) <= 0) { i.live = i.root.visible = false; continue; }
        i.box.rotation.y = ctx.time * 1.3;
        i.box.position.y = Math.sin(ctx.time * 2.2) * 0.07;
        // Blinks before it goes.
        i.root.visible = i.left > 6 || Math.floor(i.left * 4) % 2 === 0;
        if (!playing || !useful(i.kind)) continue;
        d.subVectors(chest, i.root.position);
        const far = d.length();
        if (far < PICKUP.reach) {
          i.live = i.root.visible = false;
          if (i.kind === 'health') p.health = Math.min(p.maxHealth, p.health + PICKUP.health);
          else ctx.weapons.addAmmo(PICKUP.ammo);
          event.kind = i.kind;
          ctx.events.emit('pickup', event);
        } else if (far < PICKUP.pull) i.root.position.addScaledVector(d, Math.min(1, (9 * dt) / far));
      }
    },
    dispose(): void {
      ctx.scene.remove(group);
      for (const g of [geos.health, geos.ammo, beam, material, beamMat]) g.dispose();
    },
  };
}
