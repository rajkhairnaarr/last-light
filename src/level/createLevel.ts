import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { GameContext, HeroViewId, LevelData } from '../core/types';
import { atmoUniforms, setSky } from '../render/atmosphere';
import { createContact } from '../render/contact';
import { createGroundMaterial } from '../render/ground';
import { createLightRig } from '../render/lightRig';
import { createFurnace } from '../render/furnace';
import { createFire } from '../render/fire';
import { type Emitter, type Halo, createGreens, createHalos, createMotes, createPuffs } from '../render/motion';
import { createMist, type MistCard, updateMist } from '../render/mist';
import { createMarbleMaterial, createRockMaterial, createSolidMaterial } from '../render/relief';
import { bakeShoreMap } from '../render/shoreMap';
import { createSky } from '../render/sky';
import { createWater, createWaterMaterial } from '../render/water';
import { disposeVariants, startVariants, tiered } from '../render/variants';
import { BEACON, BOAT, buildBoat } from './boat';
import { EAST_FOOT, buildCliff, cliffSpecs, cullCliff } from './canyon';
import { GIANT, giantBody, giantHand, giantSkin } from './giant';
import { DOCK_Y, HUT_LIGHT, buildDock } from './dock';
import { dress } from './dress';
import { createShower } from '../render/shower';
import { createWonder } from '../render/wonder';
import { Colliders, Geo } from './geo';
import { HERO_VIEWS } from './heroViews';
import { createLayout, groundY } from './layout';
import { DECK, ROOF, buildShip } from './ship';
import { buildShore } from './shore';
import { buildLighthouse, createSpectacle } from './spectacle';
import { buildTemple, furnaceFrame } from './temple';
import { type StandIn, createStandins } from './standins';

const MIST: MistCard[] = [
  // Over the water toward the mouth, then banks at the foot of each slab.
  { x: -10, y: 5, z: -70, w: 70, h: 14, a: 0.23 }, { x: 14, y: 7, z: -100, w: 80, h: 18, a: 0.27, extra: true }, { x: -30, y: 9, z: -118, w: 90, h: 24, a: 0.29 },
  { x: 8, y: 10, z: -150, w: 100, h: 30, a: 0.31, extra: true }, { x: -8, y: 14, z: -210, w: 130, h: 40, a: 0.34 }, { x: 10, y: 20, z: -275, w: 170, h: 56, a: 0.37, extra: true },
  { x: -60, y: 8, z: -75, w: 80, h: 22, a: 0.27, extra: true }, { x: -90, y: 12, z: -110, w: 100, h: 30, a: 0.31 }, { x: 36, y: 7, z: -64, w: 40, h: 16, a: 0.22, extra: true },
  // Low haze behind each fight, so figures separate.
  { x: 0.3, y: 4.6, z: -26.6, w: 11, h: 5.5, a: 0.5 }, { x: 0.3, y: 4.4, z: -22.6, w: 11.5, h: 4.5, a: 0.35, extra: true }, { x: 20, y: 3.4, z: -46, w: 30, h: 8, a: 0.3 }, { x: 14.5, y: 3.2, z: -9, w: 19, h: 7, a: 0.4 }, { x: 11, y: 3.6, z: -14, w: 24, h: 8, a: 0.4, extra: true },
  // A quiet bank behind the hut, so the house is the subject and not the wall.
  { x: 38, y: 7, z: 6, w: 54, h: 15, a: 0.5 }, { x: 40, y: 15, z: 2, w: 64, h: 20, a: 0.34, extra: true },
  { x: 38, y: 22, z: -20, w: 46, h: 13, a: 0.16 }, { x: 39, y: 30, z: 10, w: 60, h: 14, a: 0.18, extra: true }, { x: -22, y: 4, z: -30, w: 40, h: 9, a: 0.24, extra: true },
];

export function createLevel(ctx: GameContext): LevelData {
  atmoUniforms.uGap.value.w = 1;
  ctx.scene.fog ??= new THREE.FogExp2(0x4a6e80, 0.01); // switches the shared haze on in built-in materials

  const root = new THREE.Group();
  root.name = 'level';
  // Downloaded surfaces when the store has them; plain ones in unit tests.
  const tex = (id: string) => (ctx.assets?.has(id) ? ctx.assets.texture(id) : null);
  setSky(tex('sky-dusk'));
  Geo.minBar = ctx.quality?.tier === 'low' ? 0.045 : 0;
  startVariants(ctx.quality?.tier ?? 'medium');
  const later = new THREE.MeshBasicMaterial(); // placeholder until tiered() hands out the real ones
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });

  const col = new Colliders([DECK, DOCK_Y, ROOF]);
  const ship = new Geo(), wood = new Geo(), dock = new Geo(), rock = new Geo(true), stone = new Geo(true), glow = new Geo(), ground = new Geo(true), sway = new Geo(), launch = new Geo(), plank = new Geo();
  const halos: Halo[] = [], boatHalos: Halo[] = [], puffs: Emitter[] = [];
  buildShip(ship, wood, glow, sway, halos, col);
  buildDock(dock, wood, glow, sway, halos, col);
  buildShore(stone, rock, ground, col);
  buildBoat(launch, boatHalos, sway, halos, col);
  buildPlank(plank, col);
  buildLighthouse(dock, glow, halos);
  const temple = buildTemple(glow, halos, col);
  const greens = mergeGeometries([dress({ ship, wood, dock, sway, halos, puffs, col }), ...temple.greens], false)!;
  bounds(col);

  const solids = [ship.mesh('ship', later), wood.mesh('timber', later), dock.mesh('dock', later), stone.mesh('shore', later), rock.mesh('arch', later), ground.mesh('ground', later, false)];
  solids[5].receiveShadow = true;
  const swayMesh = sway.mesh('sway', later, false), cliffs: THREE.Mesh[] = [];
  const boatMesh = launch.mesh('boat', later, false), plankMesh = plank.mesh('plank', later, false), boatGroup = new THREE.Group();
  boatGroup.matrixAutoUpdate = false;
  const boatLights = createHalos(boatHalos);
  boatLights.matrixAutoUpdate = false;
  boatGroup.add(boatMesh, boatLights);
  root.add(...solids, swayMesh, boatGroup, plankMesh, createGreens(greens), glow.mesh('lamps', glowMat, false));
  const walls = new Map<string, THREE.BufferGeometry>();
  for (const { name, spec } of cliffSpecs()) {
    const m = new THREE.Mesh(buildCliff(spec), later);
    cliffs.push(m);
    walls.set(name, m.geometry);
    cullCliff(m.geometry);
    m.name = name;
    // The haze shader's sun window stands in for the cliffs' own shadows: far cheaper than casting them.
    m.receiveShadow = name === 'east-wall' || name === 'west-headland';
    m.matrixAutoUpdate = false;
    root.add(m);
  }

  const giant: THREE.Mesh[] = [];
  for (const [name, shape] of [['giant', giantBody()], ['giant-hand', giantHand()]] as const) {
    const m = new THREE.Mesh(shape, later);
    m.name = name;
    m.matrixAutoUpdate = false;
    giant.push(m);
    root.add(m);
    if (name === 'giant-hand') col.add(shape.clone(), 'rock');
  }

  const templeRock = new THREE.Mesh(temple.rock, later), templeStone = new THREE.Mesh(temple.stone, later);
  templeRock.name = 'temple-rock'; templeStone.name = 'temple';
  templeRock.matrixAutoUpdate = templeStone.matrixAutoUpdate = false;
  const furnace = createFurnace(furnaceFrame());
  root.add(templeRock, templeStone, createFire(temple.fires), furnace.group);

  const extra = createSpectacle(walls, [temple.fall]);
  const water = createWater(), shoreMap = bakeShoreMap([...solids, swayMesh, boatMesh, ...cliffs, ...giant].map((m) => m.geometry), extra.feet);
  tiered([solids[0], solids[2]], (lite) => createSolidMaterial('steel', tex('steel'), lite));
  tiered([solids[1], plankMesh], (lite) => createSolidMaterial('wood', tex('planks'), lite));
  tiered([solids[3], templeRock], (lite) => createRockMaterial('stone', tex('rock-stone'), lite));
  tiered([solids[4]], (lite) => createRockMaterial('arch', tex('rock-cliff'), lite));
  tiered([templeStone], (lite) => createSolidMaterial('steel', tex('rock-stone'), lite));
  tiered([solids[5]], (lite) => createGroundMaterial(tex('sand'), tex('pebbles'), lite));
  tiered([swayMesh, boatMesh], (lite) => createSolidMaterial('sway', tex('steel'), lite));
  tiered(cliffs, (lite) => createRockMaterial('cliff', tex('rock-cliff'), lite));
  const skin = giantSkin();
  tiered(giant, (lite) => createMarbleMaterial(tex('rock-stone'), skin, GIANT.yaw, lite));
  tiered([water], (lite) => createWaterMaterial(shoreMap, lite));
  later.dispose();
  puffs.push(...extra.puffs);
  root.add(createHalos(halos), createPuffs(puffs), createMotes(90));
  root.add(createSky(), water, createContact(col.feet), createMist([...MIST, ...extra.mist]), extra.group);
  const wonder = createWonder();
  const shower = createShower();
  root.add(wonder.group, shower.group);
  // Light-space box around ship, dock and shore, for a sun near 35 degrees west of the bow.
  root.add(createLightRig(ctx, { center: new THREE.Vector3(14, 5, -14), halfWidth: 45, up: 27, down: 14 }));
  // One motivated source per interior, plus the beacon.
  atmoUniforms.uPool.value.set(28.6, -31.2, 0.085, 1.3);
  const lamps = atmoUniforms.uLamp.value;
  lamps[0].set(HUT_LIGHT.x, HUT_LIGHT.y, HUT_LIGHT.z, 5);
  lamps[1].set(24.0, HUT_LIGHT.y - 0.1, 5, 1.1);
  lamps[2].set(0, ROOF + 2.2, 3.2, 3);
  lamps[3].set(BEACON.x, BEACON.y, BEACON.z, 2.5);

  // Only for judging frames: ?shot. In play the real enemies stand there.
  if (ctx.params?.shot) root.add(createStandins(STANDINS, createSolidMaterial('steel', tex('steel'), true), glowMat));
  root.updateMatrixWorld(true);

  const turn = new THREE.Matrix4(), beacon = new THREE.Vector3();
  // Out at sea the player only flies: the rock towers there collide with their own shape.
  for (const name of ['arch', 'dock', 'east-wall']) root.traverse((o) => { if (o instanceof THREE.Mesh && o.name === name) outAtSea(o.geometry, col); });

  return {
    root,
    colliders: col.list,
    ...createLayout(),
    airspace: { minX: -56, maxX: 41, minZ: -150, maxZ: 78 },
    heroViews: HERO_VIEWS,
    boat: {
      move(at) {
        plankMesh.visible = !at;
        const m = boatGroup.matrix.identity();
        if (at) m.makeTranslation(at.x, 0, at.z).multiply(turn.makeRotationY(at.yaw - BOAT.yaw)).multiply(turn.makeTranslation(-BOAT.x, 0, -BOAT.z));
        boatGroup.updateMatrixWorld(true);
        beacon.copy(BEACON).applyMatrix4(m);
        lamps[3].set(beacon.x, beacon.y, beacon.z, 2.5);
      },
    },
    update(t, dt) {
      updateMist(ctx.quality?.tier ?? 'medium', dt);
      wonder.update(ctx, dt);
      furnace.update(ctx, dt);
      shower.update(ctx, dt);
      atmoUniforms.uDrift.value = 0.006 * Math.sin(t * 0.012);
    },
    dispose() {
      disposeVariants();
      atmoUniforms.uGap.value.w = 0;
      atmoUniforms.uPool.value.w = 0;
      atmoUniforms.uLamp.value.forEach((l) => l.set(0, 0, 0, 0));
      root.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.Points) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
    },
  };
}

/** A broad plank from the rocks to the boat's side. */
function buildPlank(g: Geo, col: Colliders): void {
  const x0 = 18.6, z0 = -55.9, x1 = 15.7, z1 = -57.9, y0 = groundY('shore', x0, z0) + 0.04, y1 = 1.05;
  const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0), at = new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const m = new THREE.Matrix4().lookAt(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1), new THREE.Vector3(0, 1, 0));
  const e = new THREE.Euler().setFromRotationMatrix(m, 'YXZ');
  // Three boards and four battens underneath.
  for (const s of [-0.33, 0, 0.33]) {
    const o = new THREE.Vector3(s, 0, 0).applyMatrix4(m);
    g.add(new THREE.BoxGeometry(0.31, 0.07, len + 0.5).rotateX(e.x).rotateY(e.y), [0.34, 0.25, 0.16], { x: at.x + o.x, y: at.y, z: at.z + o.z });
  }
  const solid = new THREE.BoxGeometry(1, 0.1, len + 0.5).applyMatrix4(m).translate(at.x, at.y, at.z);
  col.add(solid, 'wood');
}

const at = (area: 'foredeck' | 'dock' | 'shore', x: number, z: number, yaw: number, crouch = false): StandIn => ({ x, y: groundY(area, x, z), z, yaw, crouch });
const STANDINS: StandIn[] = [
  at('foredeck', 1.85, -20.1, Math.PI - 0.2), at('foredeck', -2.2, -24.6, Math.PI - 0.4), at('foredeck', 4.2, -24, Math.PI + 0.1),
  at('dock', 20.45, 9.0, Math.PI + 0.4), at('dock', 23.2, 5.3, Math.PI + 1.2), at('dock', 20.9, -1.2, Math.PI + 0.3),
  at('shore', 30.1, -30.0, Math.PI + 0.45), at('shore', 25.6, -40.5, Math.PI + 0.5), at('shore', 29.0, -35.6, Math.PI + 0.1),
];

/** Adds the triangles past the shore, and above the water, as a collider. */
function outAtSea(geometry: THREE.BufferGeometry, col: Colliders): void {
  const p = geometry.getAttribute('position'), index = geometry.getIndex(), out: number[] = [];
  const count = index ? index.count : p.count;
  for (let i = 0; i + 2 < count; i += 3) {
    const t = [0, 1, 2].map((k) => (index ? index.getX(i + k) : i + k));
    const x = p.getX(t[0]), z = p.getZ(t[0]);
    if (z > -61 || z < -165 || x < -70 || x > 60 || Math.max(...t.map((v) => p.getY(v))) < -1) continue;
    for (const v of t) out.push(p.getX(v), p.getY(v), p.getZ(v));
  }
  if (out.length === 0) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  col.add(g, 'rock');
}

/**
 * Simple stand-ins for cliffs and sea. The way over the water is open: the player flies, and the sea throws
 * them back up. The only invisible limit left keeps them out of the scree at the foot of the east wall.
 */
function bounds(col: Colliders): void {
  col.wall([[38.6, -57], [35.6, -50], [36.4, -40], [36.4, -2], [41.4, -2]], -1, 12, 'rock', true, 0.3);
  col.wall(EAST_FOOT.map(([x, z]) => [x - 1, z]), -2, 112, 'rock', false, 1);
  col.wall([[-31, 62], [-31, 0], [-34, -16], [-60, -40]], -2, 112, 'rock', false, 1);
  col.wall([[-31, 62], [0, 96], [47, 60]], -2, 112, 'rock', false, 1);
  const sea = new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2).translate(0, -0.02, -60);
  col.add(sea, 'water');
}
export type { HeroViewId };
