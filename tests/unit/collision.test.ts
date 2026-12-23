import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { CapsuleMove, Collider, RayHit } from '../../src/core/types';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';

const box = (x: number, y: number, z: number, w: number, h: number, d: number, extra: Partial<Collider> = {}): Collider => ({
  geometry: new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), surface: 'concrete', ...extra,
});
const floor = () => box(0, -1, 0, 100, 1, 100);
/** Ramp rising towards -Z from z = 0. */
function ramp(degrees: number, height = 3): Collider {
  const length = height / Math.tan(THREE.MathUtils.degToRad(degrees));
  const g = new THREE.BoxGeometry(4, height, length).translate(0, height / 2, -length / 2);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) if (p.getY(i) > height / 2 && p.getZ(i) > -length / 2) p.setY(i, 0);
  return { geometry: g, surface: 'metal' };
}
function setup(colliders: Collider[], x = 0, y = 0, z = 5) {
  const world = createCollisionWorld();
  world.build(colliders);
  const body: CapsuleMove = {
    position: new THREE.Vector3(x, y, z), velocity: new THREE.Vector3(), radius: 0.32, height: 1.8,
    grounded: true, groundNormal: new THREE.Vector3(0, 1, 0), groundSurface: 'concrete',
  };
  /** Holds a horizontal velocity under gravity. */
  const run = (vx: number, vz: number, seconds: number, dt = 1 / 60) => {
    for (let t = 0; t < seconds - 1e-9; t += dt) {
      body.velocity.x = vx;
      body.velocity.z = vz;
      if (!body.grounded) body.velocity.y -= 18 * dt;
      world.moveCapsule(body, dt);
    }
  };
  return { world, body, run };
}

describe('capsule', () => {
  it('rests on the floor and reports the surface', () => {
    const { body, run } = setup([box(0, -1, 0, 10, 1, 10, { surface: 'wood' })], 0, 1, 0);
    body.grounded = false;
    run(0, 0, 1);
    expect(body.grounded).toBe(true);
    expect(body.position.y).toBeCloseTo(0, 3);
    expect(body.groundSurface).toBe('wood');
    expect(body.groundNormal.y).toBeCloseTo(1);
  });
  it('stops at a wall and slides along it', () => {
    const { body, run } = setup([floor(), box(0, 0, 0, 20, 3, 1)]);
    run(3, -6.5, 1.5);
    expect(body.position.z).toBeCloseTo(0.5 + 0.32, 3);
    expect(body.position.x).toBeGreaterThan(4);
  });
  it('does not tunnel a thin wall with a 100 ms frame at sprint speed', () => {
    const { body, run } = setup([floor(), box(0, 0, 0, 20, 3, 0.02)], 0, 0, 0.5);
    run(0, -6.5, 1, 0.1);
    expect(body.position.z).toBeGreaterThan(0.3);
  });
  it('does not fall through a thin floor at terminal speed', () => {
    const { body, world } = setup([box(0, -0.01, 0, 10, 0.01, 10)], 0, 4, 0);
    body.grounded = false;
    body.velocity.y = -30;
    for (let i = 0; i < 5; i++) world.moveCapsule(body, 0.1);
    expect(body.position.y).toBeCloseTo(0, 3);
    expect(body.grounded).toBe(true);
  });
  it('settles in a corner without jitter', () => {
    const { body, run } = setup([floor(), box(0, 0, -2, 10, 3, 1), box(-2, 0, 0, 1, 3, 10)], 0, 0, 0);
    run(-4, -4, 1);
    const a = body.position.clone();
    run(-4, -4, 0.1);
    expect(body.position.distanceTo(a)).toBeLessThan(1e-3);
    expect(a.x).toBeCloseTo(-1.5 + 0.32, 2);
    expect(a.z).toBeCloseTo(-1.5 + 0.32, 2);
  });
  it('holds still in a sharp corner', () => {
    const wall = box(0, 0, 0, 8, 3, 0.3);
    wall.geometry.translate(0, 0, 0).rotateY(Math.PI / 6);
    const other = box(0, 0, 0, 8, 3, 0.3);
    other.geometry.rotateY(-Math.PI / 6);
    const { body, run } = setup([floor(), wall, other], -3, 0, 0);
    run(4, 0, 1.5);
    const a = body.position.clone();
    run(4, 0, 0.2);
    expect(body.position.distanceTo(a)).toBeLessThan(0.01);
    expect(body.position.x).toBeLessThan(0);
  });
  for (const degrees of [15, 30, 44]) {
    it(`walks up and down a ${degrees} degree ramp, grounded all the way`, () => {
      const { body, run } = setup([floor(), ramp(degrees), box(0, 0, -20 - 3 / Math.tan((degrees * Math.PI) / 180), 4, 3, 40)], 0, 0, 1);
      let airborne = 0;
      for (let i = 0; i < 200; i++) {
        run(0, -4.2, 1 / 60);
        if (!body.grounded) airborne++;
      }
      expect(body.position.y).toBeCloseTo(3, 2);
      for (let i = 0; i < 200; i++) {
        run(0, 4.2, 1 / 60);
        if (!body.grounded) airborne++;
      }
      expect(body.position.y).toBeCloseTo(0, 2);
      expect(airborne).toBe(0);
    });
  }
  it('does not climb a 50 degree ramp', () => {
    const { body, run } = setup([floor(), ramp(50)], 0, 0, 2);
    run(0, -6.5, 2);
    expect(body.position.y).toBeLessThan(0.05);
    expect(body.position.z).toBeGreaterThan(-0.3);
  });
  it('slides off a 50 degree ramp when dropped on it', () => {
    const { body, world } = setup([floor(), ramp(50)], 0, 4, -1.2);
    body.grounded = false;
    for (let i = 0; i < 120; i++) {
      body.velocity.y -= 18 / 60;
      world.moveCapsule(body, 1 / 60);
    }
    expect(body.position.y).toBeCloseTo(0, 2);
    expect(body.grounded).toBe(true);
  });
  for (const [height, climbs] of [[0.2, true], [0.35, true], [0.5, false]] as const) {
    it(`${climbs ? 'steps up' : 'is stopped by'} a ${height} m ledge`, () => {
      const { body, run } = setup([floor(), box(0, 0, -3, 6, height, 6)], 0, 0, 2);
      run(0, -4.2, 1);
      expect(body.position.y).toBeCloseTo(climbs ? height : 0, 3);
      if (!climbs) {
        // The rounded bottom of the capsule rests on the edge, a little inside the radius.
        expect(body.position.z).toBeGreaterThan(0.25);
        expect(body.position.z).toBeLessThan(0.33);
      }
    });
  }
  it('snaps down steps but falls off a tall ledge', () => {
    const { body, run } = setup([floor(), box(0, 0, 0, 2, 2, 2)], 0, 2, 0);
    run(0, 4, 0.4);
    expect(body.grounded).toBe(false);
    const low = setup([floor(), box(0, 0, 0, 2, 0.35, 2)], 0, 0.35, 0);
    for (let i = 0; i < 40; i++) {
      low.run(0, 4, 1 / 60);
      expect(low.body.grounded).toBe(true);
    }
    expect(low.body.position.y).toBeCloseTo(0, 3);
  });
  it('bumps its head on a ceiling', () => {
    const { body, world } = setup([floor(), box(0, 2.1, 0, 4, 0.5, 4)], 0, 0, 0);
    body.grounded = false;
    body.velocity.y = 5.7;
    let top = 0;
    for (let i = 0; i < 60; i++) {
      body.velocity.y -= 18 / 60;
      world.moveCapsule(body, 1 / 60);
      top = Math.max(top, body.position.y);
    }
    expect(top).toBeLessThanOrEqual(0.301);
    expect(body.grounded).toBe(true);
  });
  it('is stopped by a low ceiling standing but passes crouched', () => {
    const colliders = [floor(), box(0, 1.35, -2, 4, 0.5, 4)];
    const tall = setup(colliders, 0, 0, 2);
    tall.run(0, -2, 2);
    expect(tall.body.position.z).toBeGreaterThan(0.3);
    const short = setup(colliders, 0, 0, 2);
    short.body.height = 1.15;
    short.run(0, -2, 2);
    expect(short.body.position.z).toBeCloseTo(-2, 1);
  });
  it('is blocked by playerOnly colliders, which rays ignore', () => {
    const { body, run, world } = setup([floor(), box(0, 0, 0, 10, 3, 0.2, { playerOnly: true })], 0, 0, 2);
    run(0, -4, 1);
    expect(body.position.z).toBeGreaterThan(0.4);
    expect(world.lineOfSight(new THREE.Vector3(0, 1, 2), new THREE.Vector3(0, 1, -2))).toBe(true);
  });
});

describe('rays', () => {
  const hit: RayHit = { hit: false, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), surface: 'concrete' };
  it('returns the closest hit with its surface and a normal facing the ray', () => {
    const world = createCollisionWorld();
    // Enough boxes for a tree several levels deep.
    const many = Array.from({ length: 60 }, (_, i) => box(0, 0, -3 * i - 3, 1, 2, 1, { surface: i === 0 ? 'rock' : 'metal' }));
    world.build(many);
    expect(world.raycast(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1), 500, hit)).toBe(true);
    expect(hit.distance).toBeCloseTo(2.5);
    expect(hit.surface).toBe('rock');
    expect(hit.normal.z).toBeCloseTo(1);
    expect(world.raycast(new THREE.Vector3(5, 1, -120), new THREE.Vector3(-1, 0, 0), 500, hit)).toBe(true);
    expect(hit.distance).toBeCloseTo(4.5);
    expect(hit.surface).toBe('metal');
    expect(world.raycast(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1), 2, hit)).toBe(false);
    expect(hit.hit).toBe(false);
  });
  it('lineOfSight is blocked by geometry between the points only', () => {
    const world = createCollisionWorld();
    world.build([box(0, 0, 0, 2, 2, 0.5)]);
    expect(world.lineOfSight(new THREE.Vector3(0, 1, 3), new THREE.Vector3(0, 1, -3))).toBe(false);
    expect(world.lineOfSight(new THREE.Vector3(0, 1, 3), new THREE.Vector3(0, 1, 1))).toBe(true);
    expect(world.lineOfSight(new THREE.Vector3(3, 1, 3), new THREE.Vector3(3, 1, -3))).toBe(true);
  });
});

describe('low ceilings', () => {
  /** Floor, a ledge from z = 0 back, and a ceiling `clearance` above the ledge. */
  const course = (step: number, clearance: number) => [
    floor(),
    ...(step ? [box(0, 0, -3, 6, step, 6)] : []),
    box(0, step + clearance, -3, 6, 0.5, 6),
  ];
  for (const step of [0, 0.2, 0.35]) {
    for (const height of [1.75, 1.8]) {
      it(`keeps a ${height} m body out from under anything lower, over a ${step} m step`, () => {
        for (let clearance = 1.4; clearance < height - 0.005; clearance += 0.01) {
          for (const speed of [4.2, 6.5]) {
            const { body, run } = setup(course(step, clearance), 0, 0, 1.5);
            body.height = height;
            run(0, -speed, 0.8);
            const rest = body.position.clone();
            let moved = 0;
            for (let i = 0; i < 30; i++) {
              const y = body.position.y;
              run(0, -speed, 1 / 60);
              moved = Math.max(moved, Math.abs(body.position.y - y));
            }
            const where = `clearance ${clearance.toFixed(2)} speed ${speed}`;
            expect(body.position.z, where).toBeGreaterThan(0);
            expect(body.position.distanceTo(rest), where).toBeLessThan(0.01);
            expect(moved, where).toBeLessThan(0.01);
            expect(body.grounded, where).toBe(true);
            // And it can still walk away.
            run(0, speed, 0.3);
            expect(body.position.z, where).toBeGreaterThan(rest.z + 0.5);
          }
        }
      });
    }
    it(`lets a crouched body under 1.35 m over a ${step} m step`, () => {
      const { body, run } = setup(course(step, 1.35), 0, 0, 1.5);
      body.height = 1.15;
      run(0, -2.1, 1.5);
      expect(body.position.z).toBeLessThan(-1);
      expect(body.position.y).toBeCloseTo(step, 3);
    });
  }
  it('does not let an angled approach through, but slides along the edge', () => {
    const { body, run } = setup(course(0, 1.6), 0, 0, 1);
    run(1.5, -4, 0.8);
    expect(body.position.z).toBeGreaterThan(0);
    expect(body.position.x).toBeGreaterThan(0.8);
  });
});
