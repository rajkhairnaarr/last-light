import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { sunDirection } from '../core/look';
import type { Collider, GameContext, LevelData, Surface, TargetProvider, TargetView } from '../core/types';

/** A flat grey-box gym for tuning movement and shooting. 40 m, facing -Z from spawn. */
export function createTestRoom(ctx: GameContext): LevelData {
  const root = new THREE.Group();
  const colliders: Collider[] = [];
  const parts = new Map<number, THREE.BufferGeometry[]>();
  const edges: THREE.BufferGeometry[] = [];
  const disposables: { dispose(): void }[] = [];

  function add(geometry: THREE.BufferGeometry, color: number, surface: Surface | null, playerOnly = false): void {
    if (surface) colliders.push({ geometry, surface, playerOnly });
    let list = parts.get(color);
    if (!list) parts.set(color, (list = []));
    list.push(geometry.index ? geometry.toNonIndexed() : geometry.clone());
    edges.push(new THREE.EdgesGeometry(geometry, 30));
  }
  /** Box by centre x/z and bottom y. */
  function box(x: number, y: number, z: number, w: number, h: number, d: number, color: number, surface: Surface = 'concrete', yaw = 0): void {
    add(new THREE.BoxGeometry(w, h, d).rotateY(yaw).translate(x, y + h / 2, z), color, surface);
  }
  /** Wedge rising towards -Z from its foot at `z`. */
  function ramp(x: number, z: number, width: number, height: number, degrees: number, color: number): number {
    const length = height / Math.tan(THREE.MathUtils.degToRad(degrees));
    const g = new THREE.BoxGeometry(width, height, length).translate(x, height / 2, z - length / 2);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) if (p.getY(i) > height / 2 && p.getZ(i) > z - length / 2) p.setY(i, 0);
    g.computeVertexNormals();
    add(g, color, 'metal');
    return z - length;
  }
  /** `fixed` labels keep the same size on screen however far away they are. */
  function label(text: string, x: number, y: number, z: number, scale = 1, fixed = false): void {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const g = c.getContext('2d')!;
    g.font = '600 36px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(11,18,20,0.75)';
    const w = Math.min(256, g.measureText(text).width + 28);
    g.fillRect(128 - w / 2, 6, w, 52);
    g.fillStyle = '#d8cca8';
    g.fillText(text, 128, 34);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.SpriteMaterial({ map, depthWrite: false, sizeAttenuation: !fixed });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(x, y, z);
    sprite.scale.set(2 * scale, 0.5 * scale, 1).multiplyScalar(fixed ? 0.17 : 1);
    root.add(sprite);
    disposables.push(map, material);
  }

  const WALL = 0x567080, BLOCK = 0x5d6f79, RAMP = 0x6b7a80, ACCENT = 0x8a5a44, PLATFORM = 0x4a6470;

  /* floor with a metre grid */
  const tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  const paint = tile.getContext('2d')!;
  paint.fillStyle = '#46565f';
  paint.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 500; i++) {
    paint.fillStyle = i % 2 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.035)';
    paint.fillRect((i * 53) % 127, (i * 97) % 131, 2, 2);
  }
  paint.strokeStyle = '#718590';
  paint.lineWidth = 3;
  paint.strokeRect(0, 0, 128, 128);
  const grid = new THREE.CanvasTexture(tile);
  grid.colorSpace = THREE.SRGBColorSpace;
  grid.wrapS = grid.wrapT = THREE.RepeatWrapping;
  grid.repeat.set(40, 41);
  grid.anisotropy = 8;
  const floorGeometry = new THREE.BoxGeometry(40, 1, 41).translate(0, -0.5, -0.5);
  colliders.push({ geometry: floorGeometry, surface: 'concrete' });
  const floorMaterial = new THREE.MeshLambertMaterial({ map: grid });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 41).rotateX(-Math.PI / 2).translate(0, 0, -0.5), floorMaterial);
  root.add(floor);
  disposables.push(grid, floorMaterial, floor.geometry);

  /* walls, with an invisible lid on top so nothing gets out */
  for (const [x, z, w, d] of [[0, -21.25, 41, 0.5], [0, 20.25, 41, 0.5], [-20.25, -0.5, 0.5, 41], [20.25, -0.5, 0.5, 41]]) {
    box(x, 0, z, w, 2.6, d, WALL);
    colliders.push({ geometry: new THREE.BoxGeometry(w, 24, d).translate(x, 14.6, z), surface: 'concrete', playerOnly: true });
  }

  /* one patch of each surface */
  const patches: [Surface, number][] = [
    ['metal', 0x8a98a2], ['rock', 0x5a5650], ['wood', 0x7a5a3c], ['concrete', 0x8b8a84],
    ['water', 0x1d5560], ['flesh', 0x8c4a45], ['glass', 0x8fc0c8],
  ];
  patches.forEach(([surface, color], i) => {
    const x = (i - 3) * 2.4;
    box(x, 0, 11.5, 2, 0.012, 2, color, surface);
    label(surface, x, 0.22, 10.3, 0.5);
  });

  /* ramps, west */
  [15, 30, 44, 50].forEach((degrees, i) => {
    const x = -18 + i * 3.6;
    const top = ramp(x, 5, 2.6, 1.6, degrees, degrees > 45 ? ACCENT : RAMP);
    box(x, 0, top - 1, 2.6, 1.6, 2, PLATFORM, 'metal');
    label(`${degrees}°`, x, 2.5, top - 1);
  });

  /* steps, east */
  [0.2, 0.35, 0.5].forEach((h, i) => {
    const x = 7.5 + i * 3.8;
    for (let n = 1; n <= 3; n++) box(x, 0, 5 - n * 1.3, 2.6, h * n, 1.3, h > 0.4 ? ACCENT : BLOCK, 'wood');
    label(`step ${h} m`, x, h * 3 + 0.8, 1.7);
  });

  /* low ceiling: 1.35 m clear, so only a crouch fits */
  box(6.4, 0, -8, 0.4, 1.35, 5, WALL);
  box(9.6, 0, -8, 0.4, 1.35, 5, WALL);
  box(8, 1.35, -8, 3.6, 0.6, 5, BLOCK, 'metal');
  label('crouch', 8, 2.4, -5.4);

  /* 0.8 m gap */
  box(12.8, 0, -8, 3, 2.2, 0.6, BLOCK, 'rock');
  box(17.6, 0, -8, 5, 2.2, 0.6, BLOCK, 'rock');
  label('0.8 m', 14.7, 2.7, -8);

  /* corners: a square one and a sharp one */
  box(16, 0, -18, 6, 2, 0.5, BLOCK);
  box(18.75, 0, -15.5, 0.5, 2, 5.5, BLOCK);
  box(9, 0, -16, 6, 2, 0.5, BLOCK);
  box(9.9, 0, -14.2, 6, 2, 0.5, BLOCK, 'concrete', -Math.PI / 5);
  label('corners', 13, 2.7, -16);

  /* jump gap: two 0.6 m decks, 2 m apart */
  box(-15.5, 0, -10, 4, 0.6, 3, PLATFORM, 'wood');
  box(-9.5, 0, -10, 4, 0.6, 3, PLATFORM, 'wood');
  box(-18, 0, -10, 1, 0.3, 3, BLOCK, 'wood');
  box(-7, 0, -10, 1, 0.3, 3, BLOCK, 'wood');
  label('2 m jump', -12.5, 1.7, -10);

  /* something to hide behind on the far side */
  box(-13, 0, -17, 2, 1.1, 2, BLOCK, 'wood');
  box(-8, 0, -15, 1.2, 2.4, 1.2, WALL, 'metal');

  /* firing line and moving targets */
  box(0, 0, 19.3, 8, 0.008, 0.15, 0xb5a98a);
  /* a wall in the 20 m lane: the target passes behind it */
  box(2.4, 0, 2, 1.8, 2.4, 0.4, WALL, 'metal');
  label('wall', 2.4, 2.7, 2.2);

  const range = createTargets(ctx, root, disposables, [10, 20, 40].map((distance) => 19.3 - distance));
  [10, 20, 40].forEach((distance) => label(`${distance} m`, -4.6, 2.3, 19.3 - distance, 1, true));
  ctx.targets.push(range.provider);

  /* merge everything by colour */
  for (const [color, list] of parts) {
    for (const g of list) g.deleteAttribute('uv');
    const geometry = mergeGeometries(list)!;
    const material = new THREE.MeshLambertMaterial({ color, flatShading: true });
    root.add(new THREE.Mesh(geometry, material));
    disposables.push(geometry, material, ...list);
  }
  const lines = mergeGeometries(edges)!;
  const lineMaterial = new THREE.LineBasicMaterial({ color: 0xb5a98a, transparent: true, opacity: 0.35 });
  root.add(new THREE.LineSegments(lines, lineMaterial));
  disposables.push(lines, lineMaterial, ...edges);

  /* dusk light */
  root.add(new THREE.HemisphereLight(0xa4c4d8, 0x4a4844, 2.4));
  const sun = new THREE.DirectionalLight(0xffa060, 2.4);
  sunDirection(ctx.look, sun.position);
  sun.position.y = 0.55; // higher than the level's sun so the floor still catches light
  root.add(sun);
  ctx.scene.background = new THREE.Color(0x2b4150);
  ctx.scene.fog = new THREE.Fog(0x2b4150, 30, 110);

  const at = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  return {
    root,
    colliders,
    playerSpawn: { position: at(0, 0, 16), yaw: 0, area: 'aft' },
    checkpoints: [], enemySpawns: [], coverPoints: [], patrolRoutes: [], pickupPoints: [],
    extraction: { position: at(0, 0, -18), radius: 3 },
    heroViews: [{ id: 'spawn', title: 'Test room', position: [0, 1.65, 17], target: [-1, 1.2, 0], subject: 'Test room' }],
    update(time, dt) {
      range.update(time, dt);
    },
    dispose() {
      const i = ctx.targets.indexOf(range.provider);
      if (i >= 0) ctx.targets.splice(i, 1);
      for (const d of disposables) d.dispose();
    },
  };
}

const HEALTH = 100;
/** How long a downed target lies before it stands up again. */
const DOWN_TIME = 2;

/** Sliding boards with a body and a head that can be shot, flinch, fall and stand up again. */
function createTargets(ctx: GameContext, root: THREE.Object3D, disposables: { dispose(): void }[], lanes: number[]) {
  const torso = new THREE.BoxGeometry(0.55, 1.15, 0.08).translate(0, 0.85, 0);
  const head = new THREE.BoxGeometry(0.28, 0.28, 0.08).translate(0, 1.62, 0);
  const mark = new THREE.CircleGeometry(0.11, 20).translate(0, 1.1, 0.045);
  const markMaterial = new THREE.MeshBasicMaterial({ color: 0x0b1214 });
  disposables.push(torso, head, mark, markMaterial);
  // Pale, so the orange sprint indicator never sits on orange.
  const pale = new THREE.Color(0xd8cca8);
  const struck = new THREE.Color(0xff5a1e);

  const boards = lanes.map((z, i) => {
    const material = new THREE.MeshBasicMaterial({ color: pale.clone() });
    const group = new THREE.Group();
    group.add(new THREE.Mesh(torso, material), new THREE.Mesh(head, material), new THREE.Mesh(mark, markMaterial));
    group.position.set(0, 0, z);
    // The plate with the damage done.
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 64;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const plateMaterial = new THREE.SpriteMaterial({ map, depthWrite: false, depthTest: false, sizeAttenuation: false });
    const plate = new THREE.Sprite(plateMaterial);
    plate.scale.set(0.11, 0.055, 1);
    plate.visible = false;
    root.add(group, plate);
    disposables.push(material, map, plateMaterial);
    const view: TargetView = {
      id: i, alive: true, chest: new THREE.Vector3(0, 1.1, z), head: new THREE.Vector3(0, 1.62, z), velocity: new THREE.Vector3(),
    };
    return {
      group, material, plate, map, paint: canvas.getContext('2d')!, view, z,
      speed: 0.9 - i * 0.18, phase: i * 2.1, clock: i * 2.1 / (0.9 - i * 0.18),
      health: HEALTH, total: 0, shown: 0, down: 0, flinch: 0, fall: 0,
    };
  });
  type Board = (typeof boards)[number];

  function write(b: Board, amount: number, headshot: boolean): void {
    const g = b.paint;
    g.clearRect(0, 0, 128, 64);
    g.fillStyle = 'rgba(11,18,20,0.8)';
    g.fillRect(4, 4, 120, 56);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = b.view.alive ? (headshot ? '#ff8a4a' : '#f4f1e8') : '#ff5a1e';
    g.font = '700 32px system-ui, sans-serif';
    g.fillText(String(Math.round(amount)), 64, 24);
    g.font = '500 16px system-ui, sans-serif';
    g.fillStyle = '#b5a98a';
    g.fillText(b.view.alive ? `${headshot ? 'head  ' : ''}total ${Math.round(b.total)}` : 'down', 64, 48);
    b.map.needsUpdate = true;
  }

  const box = new THREE.Box3();
  const ray = new THREE.Ray();
  const at = new THREE.Vector3();
  const hitEvent = { id: 0, headshot: false, killed: false, point: new THREE.Vector3() };

  const provider: TargetProvider = {
    targets: boards.map((b) => b.view),
    raycast(origin, dir, maxDistance, out) {
      ray.origin.copy(origin);
      ray.direction.copy(dir);
      let best = maxDistance;
      let found = false;
      for (let i = 0; i < boards.length; i++) {
        const b = boards[i];
        if (!b.view.alive) continue;
        const x = b.group.position.x;
        for (let part = 0; part < 2; part++) {
          if (part === 0) {
            box.min.set(x - 0.275, 0.275, b.z - 0.04);
            box.max.set(x + 0.275, 1.425, b.z + 0.04);
          } else {
            box.min.set(x - 0.14, 1.48, b.z - 0.04);
            box.max.set(x + 0.14, 1.76, b.z + 0.04);
          }
          if (!ray.intersectBox(box, at)) continue;
          const distance = at.distanceTo(origin);
          if (distance >= best) continue;
          best = distance;
          found = true;
          out.id = i;
          out.distance = distance;
          out.point.copy(at);
          out.normal.set(0, 0, dir.z < 0 ? 1 : -1);
          out.headshot = part === 1;
        }
      }
      return found;
    },
    damage(id, amount, headshot, point) {
      const b = boards[id];
      if (!b || !b.view.alive) return;
      b.health -= amount;
      b.total += amount;
      b.flinch = 1;
      b.shown = 1.4;
      if (b.health <= 0) {
        b.view.alive = false;
        b.down = DOWN_TIME;
        b.view.velocity.set(0, 0, 0);
      }
      write(b, amount, headshot);
      hitEvent.id = id;
      hitEvent.headshot = headshot;
      hitEvent.killed = !b.view.alive;
      hitEvent.point.copy(point);
      ctx.events.emit('enemy:hit', hitEvent);
    },
  };

  function update(_time: number, dt: number): void {
    for (const b of boards) {
      if (b.view.alive) {
        // A clock of its own, so a board carries on from where it fell.
        b.clock += dt;
        const x = Math.sin(b.clock * b.speed) * 3.2;
        b.view.velocity.x = Math.cos(b.clock * b.speed) * 3.2 * b.speed;
        b.group.position.x = b.view.chest.x = b.view.head.x = x;
      } else if ((b.down -= dt) <= 0) {
        b.view.alive = true;
        b.health = HEALTH;
        b.total = 0;
      }
      b.fall = THREE.MathUtils.clamp(b.fall + (b.view.alive ? -dt : dt) * 4, 0, 1);
      b.flinch = Math.max(0, b.flinch - dt * 6);
      // Over backwards, away from the firing line.
      b.group.rotation.x = -b.fall * b.fall * 1.5 - b.flinch * 0.16;
      b.material.color.lerpColors(pale, struck, b.flinch);
      b.shown -= dt;
      b.plate.visible = b.shown > 0;
      b.plate.position.set(b.group.position.x, 2.15, b.z);
    }
  }

  return { provider, update };
}
