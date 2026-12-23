import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import type { Collider, GameContext } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer, fly, PLAYER } from '../../src/player/createPlayer';

const box = (x: number, y: number, z: number, w: number, h: number, d: number): Collider => ({
  geometry: new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), surface: 'metal',
});

function setup(extra: Collider[] = []) {
  const events = createEventBus();
  const collision = createCollisionWorld();
  collision.build([box(0, -1, 0, 60, 1, 60), ...extra]);
  const input = createInputState();
  const ctx = {
    events, collision, input, look: { ...DEFAULT_LOOK },
    camera: new THREE.PerspectiveCamera(), state: { phase: 'playing', paused: false },
    settings: { values: DEFAULT_SETTINGS },
  } as unknown as GameContext;
  const { state, system } = createPlayer(ctx);
  state.teleport(new THREE.Vector3(0, 0, 0), 0);
  const log: string[] = [];
  events.on('player:footstep', (e) => log.push(`step:${e.surface}`));
  events.on('player:jump', () => log.push('jump'));
  events.on('player:land', () => log.push('land'));
  const run = (seconds: number) => {
    for (let i = 0; i < Math.round(seconds * 60); i++) {
      system.fixedUpdate!(1 / 60);
      system.update!(1 / 60);
    }
  };
  return { state, system, ctx, input, run, log };
}
/** A long ramp rising towards -Z from z = 0, `height` tall, with a flat top. */
function ramp(degrees: number, height = 5): Collider[] {
  const length = height / Math.tan(THREE.MathUtils.degToRad(degrees));
  const g = new THREE.BoxGeometry(6, height, length).translate(0, height / 2, -length / 2);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) if (p.getY(i) > height / 2 && p.getZ(i) > -length / 2) p.setY(i, 0);
  return [{ geometry: g, surface: 'metal' }, box(0, 0, -length - 5, 6, height, 10)];
}
const speed = (v: THREE.Vector3) => Math.hypot(v.x, v.z);

describe('player', () => {
  it('walks, sprints, crouches and aims at the briefed speeds, and stops quickly', () => {
    const { state, input, run, log } = setup();
    input.move.set(0, 1);
    run(0.15);
    expect(speed(state.velocity)).toBeCloseTo(PLAYER.walk, 2);
    expect(state.position.z).toBeLessThan(0);
    input.sprint = true;
    run(0.3);
    expect(state.sprinting).toBe(true);
    expect(speed(state.velocity)).toBeCloseTo(PLAYER.sprint, 2);
    input.sprint = false;
    run(0.2);
    input.toggle('crouch');
    run(0.5);
    expect(speed(state.velocity)).toBeCloseTo(PLAYER.crouch, 2);
    input.toggle('crouch');
    input.toggle('aim');
    state.aim = 1; // the weapon system owns it
    run(0.5);
    expect(speed(state.velocity)).toBeCloseTo(PLAYER.aim, 2);
    input.move.set(0, 0);
    run(0.1);
    expect(speed(state.velocity)).toBe(0);
    expect(log).toContain('step:metal');
  });
  it('walks analogue', () => {
    const { state, input, run } = setup();
    input.move.set(0.5, 0);
    run(0.3);
    expect(state.velocity.x).toBeCloseTo(PLAYER.walk / 2, 2);
  });
  /** Highest point reached while running, sampled every fixed step. */
  const peak = (t: ReturnType<typeof setup>, seconds: number, fps = 60, press?: (frame: number) => boolean) => {
    let top = 0;
    let acc = 0;
    for (let i = 0; i < Math.round(seconds * fps); i++) {
      if (press?.(i)) t.input.press('jump'); t.input.release('jump');
      for (acc += 1 / fps; acc >= 1 / 60 - 1e-9; acc -= 1 / 60) {
        t.system.fixedUpdate!(1 / 60);
        top = Math.max(top, t.state.position.y);
      }
      t.system.update!(1 / fps);
    }
    return top;
  };

  it('jumps 2.2 m, the same at 30 and 60 fps, and is down again in about a second', () => {
    for (const fps of [30, 60]) {
      const t = setup();
      expect(peak(t, 1.5, fps, (i) => i === 0)).toBeCloseTo(PLAYER.jumpHeight, 2);
      expect(t.state.position.y).toBeCloseTo(0, 2);
      expect(t.log.filter((l) => l !== 'step:metal')).toEqual(['jump', 'land']);
    }
    const t = setup();
    t.input.press('jump'); t.input.release('jump');
    t.run(0.9);
    expect(t.state.grounded).toBe(false);
    t.run(0.25);
    expect(t.state.grounded).toBe(true);
  });

  it('solves flight exactly whatever the step', () => {
    const at = (dt: number) => {
      const out = { rise: 0 };
      let v = 9.5;
      let y = 0;
      for (let t = 0; t < 0.9 - 1e-9; t += dt) {
        v = fly(v, dt, true, out);
        y += out.rise;
      }
      return [y, v];
    };
    expect(at(0.9)[0]).toBeCloseTo(at(1 / 120)[0], 6);
    expect(at(0.9)[1]).toBeCloseTo(at(1 / 60)[1], 6);
  });

  it('keeps a press made just before landing for the ground', () => {
    const t = setup();
    peak(t, 1, 60, (i) => i === 0);
    while (t.state.position.y > 0.3) t.run(1 / 60);
    t.log.length = 0;
    t.input.press('jump'); t.input.release('jump');
    t.run(0.3);
    expect(t.log).toEqual(['land', 'jump']);
    expect(peak(t, 1.5)).toBeCloseTo(PLAYER.jumpHeight, 1);
  });

  const sprint = () => {
    const t = setup();
    t.input.move.set(0, 1);
    t.input.sprint = true;
    t.run(0.5);
    return t;
  };

  it('slides from a sprint at 8 m/s for 0.7 s, then stands up by itself', () => {
    const t = sprint();
    t.input.sprint = false; // the touch router and the keyboard both drop sprint here
    t.input.toggle('crouch');
    t.run(2 / 60);
    expect(speed(t.state.velocity)).toBeGreaterThan(7.7);
    t.run(0.6);
    expect(speed(t.state.velocity)).toBeGreaterThan(PLAYER.slideEnd - 0.1);
    expect(t.ctx.camera.position.y).toBeLessThan(1.1);
    t.run(0.6);
    expect(t.input.held('crouch')).toBe(false);
    expect(t.state.crouching).toBe(false);
    expect(speed(t.state.velocity)).toBeCloseTo(PLAYER.walk, 2);
  });

  it('jumps out of a slide keeping the speed', () => {
    const t = sprint();
    t.input.sprint = false;
    t.input.toggle('crouch');
    t.run(0.1);
    const before = speed(t.state.velocity);
    t.input.press('jump'); t.input.release('jump');
    t.run(0.5);
    expect(t.state.grounded).toBe(false);
    expect(t.state.crouching).toBe(false);
    expect(speed(t.state.velocity)).toBeGreaterThan(before - 0.2);
  });

  it('does not slide from a walk, and a wall ends a slide', () => {
    const t = setup();
    t.input.move.set(0, 1);
    t.run(0.3);
    t.input.toggle('crouch');
    t.run(0.1);
    expect(speed(t.state.velocity)).toBeLessThan(PLAYER.walk + 0.01);
    const w = setup([box(0, 0, -5, 10, 3, 0.5)]);
    w.input.move.set(0, 1);
    w.input.sprint = true;
    w.run(0.6);
    w.input.sprint = false;
    w.input.toggle('crouch');
    w.run(0.3);
    expect(w.input.held('crouch')).toBe(false);
    expect(w.state.position.z).toBeGreaterThan(-4.75);
  });

  it('steers fully in the air', () => {
    const t = setup();
    t.input.press('jump'); t.input.release('jump');
    t.run(0.1);
    t.input.move.set(1, 0);
    t.run(0.15);
    expect(t.state.velocity.x).toBeCloseTo(PLAYER.walk, 1);
    t.input.move.set(-1, 0);
    t.run(0.3);
    expect(t.state.velocity.x).toBeCloseTo(-PLAYER.walk, 1);
  });

  it('allows a jump just after walking off a ledge, and buffers one just before landing', () => {
    const { state, input, run } = setup([box(0, 0, 0, 2, 2, 2)]);
    state.teleport(new THREE.Vector3(0, 2, 0), 0);
    input.move.set(0, 1);
    let i = 0;
    while (state.grounded && i++ < 120) run(1 / 60);
    run(0.04);
    input.press('jump'); input.release('jump');
    run(1 / 60);
    expect(state.velocity.y).toBeGreaterThan(3);
    input.move.set(0, 0);
    while (state.velocity.y > 0 || state.position.y > 0.3) run(1 / 60);
    input.press('jump'); input.release('jump');
    run(0.12);
    expect(state.velocity.y).toBeGreaterThan(3);
  });
  it('will not stand up under a low ceiling', () => {
    const { state, ctx, input, run } = setup([box(0, 1.35, -3, 4, 0.5, 4)]);
    input.toggle('crouch');
    run(0.5);
    expect(ctx.camera.position.y).toBeCloseTo(1.0, 1);
    input.move.set(0, 1);
    run(1.4);
    input.move.set(0, 0);
    expect(state.position.z).toBeLessThan(-1.5);
    input.toggle('crouch');
    run(0.5);
    expect(state.crouching).toBe(true);
    input.move.set(0, 1);
    run(2);
    expect(state.crouching).toBe(false);
    expect(state.eye.y).toBeCloseTo(1.65, 1);
  });
  it('turns with the look input, clamps pitch and adds recoil to the camera only', () => {
    const { state, ctx, input, run } = setup();
    input.look.set(0.5, 3);
    state.recoil.set(0.01, -0.02);
    run(1 / 60);
    expect(state.yaw).toBeCloseTo(-0.5);
    expect(state.pitch).toBeCloseTo(1.5);
    expect(ctx.camera.rotation.y).toBeCloseTo(-0.49);
    expect(ctx.camera.rotation.x).toBeCloseTo(1.48);
    expect(input.look.length()).toBe(0);
  });
  it('returns to the last safe ground after falling out of the world', () => {
    const { state, ctx, input, run } = setup();
    state.teleport(new THREE.Vector3(0, 0, -28), 0);
    input.move.set(0, 1);
    run(2.5);
    input.move.set(0, 0);
    run(1);
    expect(state.position.y).toBeGreaterThan(-5);
    expect(state.position.z).toBeGreaterThan(-30.4);
    expect(ctx.camera.position.y).toBeGreaterThan(1);
  });
});

describe('over the water', () => {
  it('is lifted out of the sea into flight', () => {
    const { state, run } = setup([{ geometry: new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2).translate(50, -0.02, 0), surface: 'water' }]);
    state.teleport(new THREE.Vector3(50, 3, 0), 0);
    let top = 0;
    let bounced = false;
    for (let i = 0; i < 180; i++) {
      run(1 / 60);
      if (state.velocity.y > 3) bounced = true;
      if (bounced) top = Math.max(top, state.position.y);
    }
    expect(bounced).toBe(true);
    expect(state.flying && state.position.y > 1).toBe(true);
  });
});

describe('landing on slopes', () => {
  for (const degrees of [15, 30, 44]) {
    for (const [name, forward] of [['in place', 0], ['walking up', 1], ['walking down', -1]] as const) {
      it(`lands a jump ${name} on ${degrees} degrees, jumps again and stops`, () => {
        const { state, input, run, log } = setup(ramp(degrees));
        const z = -2.5 / Math.tan(THREE.MathUtils.degToRad(degrees));
        state.teleport(new THREE.Vector3(0, 2.5, z), 0);
        run(0.2);
        expect(state.grounded).toBe(true);
        input.move.set(0, forward);
        run(0.1);
        for (let jump = 1; jump <= 2; jump++) {
          input.press('jump'); input.release('jump');
          input.release('jump');
          run(0.1);
          expect(state.grounded).toBe(false);
          let ticks = 0;
          let below = 0;
          while (!state.grounded && ticks++ < 90) {
            run(1 / 60);
            // Ticks spent falling with the feet already at the surface.
            const surface = Math.min(5, -state.position.z * Math.tan(THREE.MathUtils.degToRad(degrees)));
            if (!state.grounded && state.velocity.y < 0 && state.position.y - surface < 0.02) below++;
          }
          expect(state.grounded, `jump ${jump}`).toBe(true);
          expect(below).toBeLessThanOrEqual(2);
          expect(log.filter((l) => l === 'jump')).toHaveLength(jump);
          run(0.05);
        }
        input.move.set(0, 0);
        const from = state.position.clone();
        run(1);
        expect(state.grounded).toBe(true);
        expect(Math.hypot(state.position.x - from.x, state.position.z - from.z)).toBeLessThan(0.3);
      });
    }
  }
  it('still slides off 50 degrees', () => {
    const { state, input, run } = setup(ramp(50));
    state.teleport(new THREE.Vector3(0, 3, -2), 0);
    input.move.set(0, 0);
    run(1 / 60);
    expect(state.grounded).toBe(false);
    run(4);
    expect(state.position.y).toBeLessThan(0.05);
  });
});

describe('camera under low ceilings', () => {
  for (const step of [0.2, 0.35]) {
    for (const sprint of [false, true]) {
      it(`holds still pushing at a ${step} m ledge under a low ceiling${sprint ? ' at a sprint' : ''}`, () => {
        for (const clearance of [1.4, 1.5, 1.6, 1.7, 1.74, 1.79]) {
          const { state, ctx, input, run } = setup([box(0, 0, -3, 6, step, 6), box(0, step + clearance, -3, 6, 0.5, 6)]);
          state.teleport(new THREE.Vector3(0, 0, 1.5), 0);
          input.move.set(0, 1);
          input.sprint = sprint;
          run(1);
          let last = ctx.camera.position.y;
          let worst = 0;
          for (let i = 0; i < 40; i++) {
            run(1 / 60);
            worst = Math.max(worst, Math.abs(ctx.camera.position.y - last));
            last = ctx.camera.position.y;
          }
          expect(worst, `clearance ${clearance}`).toBeLessThan(0.01);
          expect(state.position.z, `clearance ${clearance}`).toBeGreaterThan(0);
        }
      });
    }
  }

  describe('flying', () => {
    const press = (t: ReturnType<typeof setup>) => t.input.press('jump');
    const letGo = (t: ReturnType<typeof setup>) => t.input.release('jump');

    const soar = () => {
      const t = setup();
      t.state.teleport(new THREE.Vector3(0, 20, 0), 0);
      t.state.soar!();
      return t;
    };
    it('starts on a second press or a hold, and stays up alone', () => {
      const t = setup();
      press(t);
      t.run(0.1);
      letGo(t);
      t.run(0.2);
      expect(t.state.flying).toBe(false);
      press(t);
      t.run(1);
      letGo(t);
      t.run(1.5);
      const y = t.state.position.y;
      expect(y).toBeGreaterThan(5);
      t.run(5);
      expect(t.state.position.y).toBeCloseTo(y, 0);
    });
    it('goes where the eye looks, and faster at the edge of the stick', () => {
      const t = soar();
      t.state.pitch = 0.5;
      t.input.move.set(0, 1);
      t.run(1);
      expect(t.state.position.y).toBeGreaterThan(22);
      expect(t.state.position.z).toBeLessThan(-5);
      t.state.pitch = 0;
      t.run(1);
      const slow = t.state.velocity.length();
      t.input.sprint = true;
      t.run(2);
      expect(slow).toBeLessThan(PLAYER.flySpeed + 1);
      expect(t.state.velocity.length()).toBeGreaterThan(PLAYER.flyFast - 2);
    });
    it('keeps under the ceiling, and lands on crouch, standing', () => {
      const t = soar();
      press(t);
      t.run(12);
      expect(t.state.position.y).toBeGreaterThan(PLAYER.ceiling - 3);
      expect(t.state.position.y).toBeLessThan(PLAYER.ceiling + 0.1);
      letGo(t);
      t.input.toggle('crouch');
      t.run(9);
      expect(t.state.grounded).toBe(true);
      t.run(0.5);
      expect(t.state.crouching).toBe(false);
    });
  });
});
