import * as THREE from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createGyroMapper } from '../../src/input/gyro';

const DEG = Math.PI / 180;

/**
 * The angles a phone reports, built from where its back points (yaw right of start,
 * pitch up) and how the screen is rolled about that line.
 */
function angles(yawRight: number, pitchUp: number, roll: number): [number, number, number] {
  const view = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitchUp * DEG, -yawRight * DEG, roll * DEG, 'YXZ'));
  // Undo the camera-out-of-the-back turn, then read the device angles.
  const device = view.multiply(new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2).invert());
  const e = new THREE.Euler().setFromQuaternion(device, 'YXZ');
  return [e.y / DEG, e.x / DEG, -e.z / DEG];
}

function move(from: [number, number], to: [number, number], roll: number, ms = 100, gain = 1) {
  const mapper = createGyroMapper();
  const out = { x: 0, y: 0 };
  mapper.sample(...angles(from[0], from[1], roll), 1000, gain, out);
  mapper.sample(...angles(to[0], to[1], roll), 1000 + ms, gain, out);
  return out;
}

describe('gyro mapping', () => {
  for (const [name, roll] of [['landscape, top to the left', 90], ['landscape, top to the right', -90], ['portrait', 0]] as const) {
    it(`turns right and up with the phone: ${name}`, () => {
      const right = move([0, 10], [3, 10], roll);
      expect(right.x).toBeCloseTo(3 * DEG, 4);
      expect(right.y).toBeCloseTo(0, 4);
      const up = move([20, 0], [20, 4], roll);
      expect(up.y).toBeCloseTo(4 * DEG, 4);
      expect(up.x).toBeCloseTo(0, 4);
    });
  }
  it('crosses the 180 degree seam without a jump', () => {
    expect(move([179, 0], [182, 0], 90).x).toBeCloseTo(3 * DEG, 4);
  });
  it('scales with the gain', () => {
    expect(move([0, 0], [2, 0], 90, 100, 0.5).x).toBeCloseTo(1 * DEG, 4);
  });
  it('swallows sensor noise for good, so nothing drifts', () => {
    const mapper = createGyroMapper();
    const out = { x: 0, y: 0 };
    // Creeping 0.005 degrees a frame (0.3 a second) for ten seconds.
    for (let i = 0; i < 600; i++) mapper.sample(...angles(i * 0.005, 0, 90), i * 16.7, 1, out);
    expect(out.x).toBe(0);
    expect(out.y).toBe(0);
  });
  it('ignores glitches and stale references', () => {
    expect(move([0, 0], [60, 0], 90).x).toBe(0);
    expect(move([0, 0], [5, 0], 90, 2000).x).toBe(0);
    const mapper = createGyroMapper();
    const out = { x: 0, y: 0 };
    mapper.sample(...angles(0, 0, 90), 0, 1, out);
    mapper.reset();
    mapper.sample(...angles(5, 0, 90), 16, 1, out);
    expect(out.x).toBe(0);
  });
});

describe('gyro permission', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });
  const ask = async (api: unknown) => {
    vi.resetModules();
    vi.stubGlobal('DeviceOrientationEvent', api);
    return (await import('../../src/input/gyro')).requestGyroPermission();
  };
  it('only a refusal refuses', async () => {
    expect(await ask(undefined)).toBe(false);
    expect(await ask({})).toBe(true);
    expect(await ask({ requestPermission: async () => 'granted' })).toBe(true);
    expect(await ask({ requestPermission: async () => 'prompt' })).toBe(true);
    expect(await ask({ requestPermission: async () => 'denied' })).toBe(false);
    expect(await ask({ requestPermission: async () => { throw new Error('no gesture'); } })).toBe(false);
  });
});
