import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { PlayerState, TargetProvider, TargetView } from '../../src/core/types';
import { createInputState } from '../../src/input/inputState';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createAimAssist, MAGNET_RATE, SLOWDOWN } from '../../src/weapons/aimAssist';

function setup(x = 0.6, wall = false) {
  const collision = createCollisionWorld();
  collision.build(wall ? [{ geometry: new THREE.BoxGeometry(20, 6, 0.3).translate(0, 3, -5), surface: 'metal' }] : []);
  const chest = new THREE.Vector3(x, 1.3, -10);
  const target = { id: 1, chest, head: new THREE.Vector3(x, 1.65, -10), velocity: new THREE.Vector3(), alive: true } as TargetView;
  const providers = [{ targets: [target] }] as unknown as TargetProvider[];
  const player = { eye: new THREE.Vector3(0, 1.45, 0), yaw: 0, pitch: 0, recoil: new THREE.Vector2() } as PlayerState;
  const input = createInputState('touch');
  const assist = createAimAssist();
  const apply = (dt = 1 / 60) => assist.apply(dt, input, collision, providers, player, 62);
  return { input, apply, target, player, assist, collision, providers };
}

describe('aim assist', () => {
  it('never moves a still view', () => {
    const t = setup();
    for (let i = 0; i < 100; i++) t.apply();
    expect(t.input.look.length()).toBe(0);
  });
  it('slows the look near a target and pulls a little while looking', () => {
    const t = setup(0.3);
    t.input.look.set(0.02, 0);
    t.apply();
    expect(t.input.look.x).toBeLessThan(0.02);
    expect(t.input.look.x).toBeGreaterThan(0.02 * (1 - SLOWDOWN) - MAGNET_RATE / 60 - 1e-9);
  });
  it('pulls towards the target while moving, never more than its slow rate, and never past it', () => {
    const t = setup(0.5);
    t.input.move.set(0, 1);
    let turned = 0;
    for (let i = 0; i < 120; i++) {
      t.input.look.set(0, 0);
      t.apply();
      // Target on the right: look.x turns right.
      expect(t.input.look.x).toBeGreaterThanOrEqual(0);
      expect(t.input.look.length()).toBeLessThanOrEqual(MAGNET_RATE / 60 + 1e-9);
      t.player.yaw -= t.input.look.x;
      turned += t.input.look.x;
    }
    expect(turned).toBeGreaterThan(0.02);
    expect(turned).toBeLessThanOrEqual(Math.atan(0.5 / 10) + 1e-6);
  });
  it('does nothing through a wall, for the dead, or far from the crosshair', () => {
    for (const t of [setup(0.3, true), setup(6), setup(0.3)]) {
      if (t.target.chest.x === 0.3 && t.collision.lineOfSight(t.player.eye, t.target.chest)) t.target.alive = false;
      t.input.look.set(0.02, 0.01);
      t.input.move.set(1, 0);
      t.apply();
      expect([t.input.look.x, t.input.look.y]).toEqual([0.02, 0.01]);
    }
  });
  it('turns the view the same way through a drag at 60, 30 or with 70 ms frames', () => {
    const drag = (clock: number[]) => {
      const t = setup(0.3);
      t.input.move.set(0, 1);
      for (const dt of clock) {
        // A thumb flicking across the target at a steady 1.2 rad/s.
        t.input.look.set(1.2 * dt, 0);
        t.apply(dt);
        t.player.yaw -= t.input.look.x;
      }
      return t.player.yaw;
    };
    const at60 = drag(Array(21).fill(1 / 60));
    for (const clock of [[...Array(10).fill(1 / 30), 1 / 60], [0.07, 0.07, 0.07, 0.07, 0.07]]) {
      expect(Math.abs(drag(clock) - at60)).toBeLessThan(0.004);
    }
  });
  it('never pulls down off a head', () => {
    const t = setup(0.05);
    const up = Math.atan2(t.target.head.y - t.player.eye.y, 10);
    t.player.pitch = up;
    t.input.move.set(1, 0);
    for (let i = 0; i < 60; i++) {
      t.input.look.set(0, 0);
      t.apply();
      expect(Math.abs(t.input.look.y)).toBeLessThan(1e-4);
      t.player.yaw -= t.input.look.x;
      t.player.pitch += t.input.look.y;
    }
    expect(t.player.pitch).toBeCloseTo(up, 3);
  });
});
