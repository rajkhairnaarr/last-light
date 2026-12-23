import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { BUTTON_IDS, clearance, layoutButtons, layoutControls, stickRest } from '../../src/input/layout';
import { parseCredits } from '../../src/ui/menus/credits';
import { unavailable } from '../../src/ui/menus/device';
import { clampSpot, isClear, type Bounds, type Spot } from '../../src/ui/menus/editorRules';
import { hasSavedRun, placeRun, type RunContext } from '../../src/ui/menus/run';

const none = { top: 0, right: 0, bottom: 0, left: 0 };
const home = { top: 0, right: 0, bottom: 14, left: 0 };
const plain = { buttonScale: 1, buttonOffsets: {}, leftHanded: false };
const bounds: Bounds = { width: 750, height: 312, safe: home, leftHanded: false };
const spot = (id: string, x: number, y: number, w = 56, h = w): Spot => ({ id, x, y, w, h });

describe('button editor rules', () => {
  for (const [w, h] of [[750, 312], [667, 375], [844, 390], [932, 430], [1280, 720]]) {
    for (const leftHanded of [false, true]) {
      it(`accepts the default layout at ${w}x${h}${leftHanded ? ' left' : ''}`, () => {
        for (const buttonScale of [0.7, 1, 1.5]) {
          const settings = { ...plain, leftHanded, buttonScale };
          const spots: Spot[] = layoutButtons(w, h, home, settings);
          const rest = stickRest(w, h, home, settings);
          spots.push(spot('stick', rest.x, rest.y, rest.r * 2));
          for (const s of spots) {
            expect(isClear(s, spots), s.id).toBe(true);
            expect(s.y + s.h / 2, s.id).toBeLessThanOrEqual(h - 14 + 1e-6);
          }
        }
      });
    }
  }
  it('rejects overlaps, crowding and the toolbar', () => {
    const others = [spot('aim', 300, 100)];
    expect(isClear(spot('fire', 320, 100), others)).toBe(false);
    expect(isClear(spot('fire', 360, 100), others)).toBe(false);
    expect(isClear(spot('fire', 365, 100), others)).toBe(true);
    expect(isClear(spot('fire', 365, 100), others, { x: 390, y: 90, w: 40, h: 40 })).toBe(false);
  });
  it('keeps controls in the safe area and the stick on its side', () => {
    expect(clampSpot(spot('fire', 0, 0), 9000, 9000, bounds)).toEqual({ x: 722, y: 270 });
    expect(clampSpot(spot('fire', 0, 0), -50, -50, bounds)).toEqual({ x: 28, y: 28 });
    expect(clampSpot(spot('stick', 0, 0, 112), 700, 100, bounds).x).toBe(300);
    expect(clampSpot(spot('stick', 0, 0, 112), 20, 100, { ...bounds, leftHanded: true }).x).toBe(450);
  });
  it('rests the stick in its own zone whatever was saved', () => {
    const rest = stickRest(750, 312, none, { ...plain, buttonOffsets: { stick: { x: 1, y: 1 } } });
    expect(rest.x).toBe(300);
    expect(rest.y + rest.r).toBe(312);
  });
});

describe('device options', () => {
  const phone = { touch: true, hasOrientation: true, secure: true, hasVibrate: true, forcedQuality: null };
  it('offers everything on a capable phone', () => {
    expect(Object.values(unavailable(phone)).every((v) => v === null)).toBe(true);
  });
  it('gives a reason for what is missing', () => {
    const desktop = unavailable({ ...phone, touch: false });
    expect(desktop.gyro).toBeTruthy();
    expect(desktop.vibration).toBeTruthy();
    expect(desktop.touchControls).toBeTruthy();
    expect(unavailable({ ...phone, hasVibrate: false }).vibration).toBeTruthy();
    expect(unavailable({ ...phone, secure: false }).gyro).toContain('https');
    expect(unavailable({ ...phone, forcedQuality: 'low' }).quality).toContain('low');
  });
});

describe('starting a run', () => {
  const at = (z: number) => ({ position: new THREE.Vector3(0, 0, z), yaw: z, area: 'aft' as const });
  const make = (checkpoint: number) => {
    const teleport = vi.fn();
    const calls = { revive: vi.fn(), reset: vi.fn(), clear: vi.fn(), input: vi.fn() };
    const ctx = {
      level: { playerSpawn: at(1), checkpoints: [at(2), at(3)] },
      player: { teleport, revive: calls.revive },
      weapons: { reset: calls.reset }, enemies: { clear: calls.clear }, input: { reset: calls.input },
      save: { data: { checkpoint } },
    } as unknown as RunContext;
    return { ctx, teleport, calls };
  };
  it('goes to the spawn, fresh', () => {
    const { ctx, teleport, calls } = make(1);
    placeRun(ctx, false);
    expect(teleport.mock.calls[0][1]).toBe(1);
    for (const fn of Object.values(calls)) expect(fn).toHaveBeenCalledOnce();
  });
  it('continues from the saved checkpoint, clamped to what the level has', () => {
    for (const [saved, z] of [[-1, 1], [0, 2], [1, 3], [9, 3]]) {
      const { ctx, teleport } = make(saved);
      placeRun(ctx, true);
      expect(teleport.mock.calls[0][1]).toBe(z);
      expect(hasSavedRun(ctx)).toBe(saved >= 0);
    }
  });
});

describe('credits', () => {
  it('reads assets and libraries from the markdown', () => {
    const md = '## Assets\n\n| Asset | Author | Licence | Source |\n|---|---|---|---|\n| sky | A B | CC0 | u |\n\n## Libraries\n\n- three.js (and more), MIT. Copyright x. https://y\n\n## Other\n- no';
    expect(parseCredits(md)).toEqual({ assets: [{ name: 'sky', author: 'A B', licence: 'CC0' }], libraries: ['three.js, MIT'] });
  });
});

describe('saved layouts never put a button on the stick', () => {
  const screens = [[568, 320], [640, 360], [667, 375], [750, 312], [780, 360], [812, 375], [844, 390], [932, 430], [1024, 600], [1280, 720]];
  const clear = (w: number, h: number, settings: Parameters<typeof layoutControls>[3]) => {
    const { buttons, stick } = layoutControls(w, h, home, settings);
    const circle = { x: stick.x, y: stick.y, w: stick.r * 2, h: stick.r * 2 };
    for (const b of buttons) {
      expect(clearance(b, circle), `${b.id} on the stick at ${w}x${h}`).toBeGreaterThanOrEqual(0);
      for (const o of buttons) if (o !== b) expect(clearance(b, o), `${b.id} on ${o.id} at ${w}x${h}`).toBeGreaterThanOrEqual(0);
    }
  };
  it('holds for random offsets, sizes, hands and ten screens', () => {
    let seed = 7;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let n = 0; n < 400; n++) {
      const buttonOffsets: Record<string, { x: number; y: number }> = {};
      for (const id of [...BUTTON_IDS, 'stick']) {
        if (random() < 0.5) buttonOffsets[id] = { x: random() * 1.6 - 0.8, y: random() * 1.6 - 0.8 };
      }
      const settings = { buttonOffsets, leftHanded: n % 2 === 1, buttonScale: 0.7 + random() * 0.8 };
      for (const [w, h] of screens) clear(w, h, settings);
    }
  });
  it('sends a button home when a bigger size would push it into the stick', () => {
    const base = layoutControls(750, 312, home, plain);
    const reload = base.buttons.find((b) => b.id === 'reload')!;
    const x = base.stick.x + base.stick.r + reload.w / 2 + 8;
    const buttonOffsets = { reload: { x: (x - reload.x) / 750, y: (base.stick.y - reload.y) / 312 } };
    const at = (buttonScale: number) => layoutControls(750, 312, home, { ...plain, buttonScale, buttonOffsets });
    expect(at(1).buttons.find((b) => b.id === 'reload')!.x).toBeCloseTo(x);
    const big = at(1.2);
    expect(big.buttons.find((b) => b.id === 'reload')).toEqual(
      layoutControls(750, 312, home, { ...plain, buttonScale: 1.2 }).buttons.find((b) => b.id === 'reload'));
    clear(750, 312, { ...plain, buttonScale: 1.2, buttonOffsets });
  });
});
