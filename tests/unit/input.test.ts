import { describe, expect, it } from 'vitest';
import { createInputState } from '../../src/input/inputState';
import { createStick, moveStick, startStick } from '../../src/input/joystick';
import { BUTTON_IDS, buttonAt, layoutButtons, type ButtonRect } from '../../src/input/layout';
import { createTouchRouter, LOOK_PER_PIXEL } from '../../src/input/touchRouter';

const noSafe = { top: 0, right: 0, bottom: 0, left: 0 };
const inset = { top: 44, right: 44, bottom: 44, left: 44 };
const base = { buttonScale: 1, buttonOffsets: {}, leftHanded: false, sensitivity: 1, aimSensitivity: 0.5 };

describe('joystick', () => {
  const at = (dx: number, dy: number) => {
    const s = createStick();
    startStick(s, 100, 200);
    moveStick(s, 100 + dx, 200 + dy, 56);
    return s;
  };
  it('has a dead zone', () => {
    const s = at(5, -5);
    expect(Math.hypot(s.x, s.y)).toBe(0);
  });
  it('is analogue, forward is up the screen, and clamps at 1', () => {
    const half = at(0, -32);
    expect(half.y).toBeGreaterThan(0.3);
    expect(half.y).toBeLessThan(0.7);
    expect(half.x).toBeCloseTo(0);
    const full = at(56, 0);
    expect(full.x).toBeCloseTo(1);
    expect(full.sprint).toBe(false);
  });
  it('sprints only when pushed past the edge forwards, with hysteresis', () => {
    expect(at(0, -56).sprint).toBe(false);
    expect(at(0, 90).sprint).toBe(false);
    expect(at(90, 0).sprint).toBe(false);
    const s = at(0, -80);
    expect(s.sprint).toBe(true);
    moveStick(s, 100, 200 - 66, 56);
    expect(s.sprint).toBe(true);
    moveStick(s, 100, 200 - 56, 56);
    expect(s.sprint).toBe(false);
  });
  it('drags its base along when pushed very far', () => {
    const s = at(0, -300);
    expect(s.originY).toBeLessThan(200);
    moveStick(s, 100, -100 + 60, 56);
    expect(s.y).toBeGreaterThan(0.5);
  });
});

describe('layout', () => {
  const gap = (a: ButtonRect, b: ButtonRect) => {
    // Circles for round buttons, rectangles if either is the weapon pill.
    if (a.w === a.h && b.w === b.h) return Math.hypot(a.x - b.x, a.y - b.y) - (a.w + b.w) / 2;
    const dx = Math.max(0, Math.abs(a.x - b.x) - (a.w + b.w) / 2);
    const dy = Math.max(0, Math.abs(a.y - b.y) - (a.h + b.h) / 2);
    return Math.hypot(dx, dy);
  };
  for (const [w, h] of [[667, 375], [844, 390], [932, 430]]) {
    for (const safe of [noSafe, inset]) {
      for (const buttonScale of [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5]) {
        for (const leftHanded of [false, true]) {
          it(`${w}x${h} scale ${buttonScale}${leftHanded ? ' left' : ''}${safe === inset ? ' inset' : ''}`, () => {
            const list = layoutButtons(w, h, safe, { buttonScale, buttonOffsets: {}, leftHanded });
            for (const a of list) {
              expect(Math.min(a.w, a.h)).toBeGreaterThanOrEqual(48);
              expect(a.x - a.w / 2).toBeGreaterThanOrEqual(safe.left - 1e-6);
              expect(a.x + a.w / 2).toBeLessThanOrEqual(w - safe.right + 1e-6);
              expect(a.y - a.h / 2).toBeGreaterThanOrEqual(safe.top - 1e-6);
              expect(a.y + a.h / 2).toBeLessThanOrEqual(h - safe.bottom + 1e-6);
              // Nothing reaches into the stick's 40%.
              if (leftHanded) expect(a.x + a.w / 2).toBeLessThan(w * 0.6);
              else expect(a.x - a.w / 2).toBeGreaterThan(w * 0.4);
              for (const b of list) if (a !== b) expect(gap(a, b), `${a.id}-${b.id}`).toBeGreaterThanOrEqual(8);
            }
            const fire = list.find((b) => b.id === 'fire')!;
            expect(fire.w).toBeGreaterThanOrEqual(Math.min(76, 88 * buttonScale));
          });
        }
      }
    }
  }
  it('applies offsets as screen fractions and keeps buttons on screen', () => {
    const plain = layoutButtons(844, 390, noSafe, base);
    const moved = layoutButtons(844, 390, noSafe, { ...base, buttonOffsets: { pause: { x: -0.1, y: 0 }, jump: { x: 5, y: -0.4 } } });
    const get = (l: ButtonRect[], id: string) => l.find((b) => b.id === id)!;
    expect(get(moved, 'pause').x).toBeCloseTo(get(plain, 'pause').x - 84.4);
    expect(get(moved, 'jump').x).toBe(844 - 30);
    // A saved layout that would now collide sends the colliding button home.
    const clash = layoutButtons(844, 390, noSafe, { ...base, buttonOffsets: { jump: { x: 5, y: 5 } } });
    expect(get(clash, 'jump')).toEqual(get(plain, 'jump'));
    // Offsets mirror with the hand.
    const left = layoutButtons(844, 390, noSafe, { ...base, leftHanded: true, buttonOffsets: { pause: { x: -0.1, y: 0 } } });
    const leftPlain = layoutButtons(844, 390, noSafe, { ...base, leftHanded: true });
    expect(get(left, 'pause').x).toBeCloseTo(get(leftPlain, 'pause').x + 84.4);
    for (const id of BUTTON_IDS) expect(buttonAt(plain, get(plain, id).x, get(plain, id).y)).toBe(id);
  });
});

describe('sprint, toggles and thumbs', () => {
  const make = () => {
    const state = createInputState();
    const router = createTouchRouter(state, () => base);
    const buttons = layoutButtons(844, 390, noSafe, base);
    router.setLayout(844, buttons);
    const tap = (id: string, t: number) => {
      const b = buttons.find((x) => x.id === id)!;
      router.down(9, b.x, b.y, t);
      router.up(9, t + 20);
    };
    return { state, router, tap };
  };
  for (const button of ['aim', 'crouch'] as const) {
    it(`${button} pressed mid-sprint wins until the stick is pushed out again`, () => {
      const { state, router, tap } = make();
      router.down(1, 120, 300, 0);
      router.move(1, 120, 200, 10);
      expect(state.sprint).toBe(true);
      tap(button, 100);
      router.move(1, 122, 198, 200);
      router.move(1, 120, 201, 210);
      expect(state.held(button)).toBe(true);
      expect(state.sprint).toBe(false);
      // Ease back, then push out: sprint returns and drops the toggle.
      router.move(1, 120, 260, 300);
      expect(state.held(button)).toBe(true);
      router.move(1, 120, 200, 310);
      expect(state.sprint).toBe(true);
      expect(state.held(button)).toBe(false);
    });
  }
  it('hands the stick to a waiting thumb when the first lifts', () => {
    const { state, router } = make();
    router.down(1, 120, 300, 0);
    router.move(1, 120, 250, 10);
    expect(router.down(2, 200, 280, 20)).toBe('spare');
    router.move(2, 200, 230, 30);
    expect(state.look.length()).toBe(0);
    router.up(1, 40);
    expect(router.owner(2)).toBe('stick');
    expect(state.move.y).toBeGreaterThan(0.5);
    router.move(2, 200, 180, 50);
    expect(state.sprint).toBe(true);
    router.up(2, 60);
    expect(state.move.length()).toBe(0);
  });
  it('does not count a three finger tap that includes the stick side', () => {
    const { state, router } = make();
    [[1, 120], [2, 450], [3, 520]].forEach(([id, x]) => router.down(id, x, 100, id * 10));
    [1, 2, 3].forEach((id) => router.up(id, 150));
    expect(state.consume('debug')).toBe(false);
    // All three on the look side, even a little ragged, does.
    [[1, 380], [2, 450], [3, 520]].forEach(([id, x]) => router.down(id, x, 100, 1000 + id * 70));
    [1, 2, 3].forEach((id) => router.up(id, 1400));
    expect(state.consume('debug')).toBe(true);
  });
});

describe('pointer ownership', () => {
  const make = (settings = base) => {
    const state = createInputState();
    const router = createTouchRouter(state, () => settings);
    const buttons = layoutButtons(844, 390, noSafe, settings);
    router.setLayout(844, buttons);
    const centre = (id: string) => buttons.find((b) => b.id === id)!;
    return { state, router, centre };
  };

  it('keeps four interleaved fingers on the controls they started on', () => {
    const { state, router, centre } = make();
    const fire = centre('fire');
    const jump = centre('jump');
    expect(router.down(1, 120, 280, 0)).toBe('stick');
    expect(router.down(2, 500, 120, 5)).toBe('look');
    expect(router.down(3, fire.x, fire.y, 10)).toBe('fire');
    expect(router.down(4, jump.x, jump.y, 15)).toBe('jump');
    expect(state.held('fire')).toBe(true);
    expect(state.consume('fire')).toBe(true);
    expect(state.consume('fire')).toBe(false);
    expect(state.consume('jump')).toBe(true);

    router.move(1, 120, 200, 30);
    router.move(2, 510, 120, 31);
    // The look finger wanders into the stick zone and over a button: still looking.
    router.move(2, 100, 120, 200);
    router.move(2, 500, 120, 900);
    expect(router.owner(2)).toBe('look');
    expect(state.move.y).toBeCloseTo(1);
    expect(state.sprint).toBe(true);
    expect(state.held('fire')).toBe(true);

    state.look.set(0, 0);
    router.move(3, fire.x - 40, fire.y, 1000);
    expect(state.look.x).toBeLessThan(0);
    expect(state.held('fire')).toBe(true);

    router.cancel(3, 1010);
    router.cancel(3, 1011); // lostpointercapture after pointercancel
    expect(state.held('fire')).toBe(false);
    expect(state.move.y).toBeCloseTo(1);
    router.up(1, 1020);
    expect(state.move.length()).toBe(0);
    expect(state.sprint).toBe(false);
    router.up(4, 1030);
    router.up(2, 1040);
    expect(router.count).toBe(0);
  });

  it('ignores a second thumb on the stick side and a 5th finger steals nothing', () => {
    const { state, router, centre } = make();
    router.down(1, 100, 300, 0);
    router.move(1, 100, 250, 10);
    router.down(2, centre('fire').x, centre('fire').y, 20);
    router.down(3, 500, 150, 30);
    router.down(4, centre('jump').x, centre('jump').y, 40);
    router.down(5, 150, 150, 50);
    expect(router.owner(1)).toBe('stick');
    expect(state.move.y).toBeGreaterThan(0.5);
    expect(state.held('fire')).toBe(true);
    router.up(5, 60);
    expect(state.move.y).toBeGreaterThan(0.5);
  });

  it('turns the same angle for the same drag however it is sampled, slower when aiming', () => {
    const slow = (steps: number, aim: boolean) => {
      const { state, router } = make();
      if (aim) state.toggle('aim');
      router.down(1, 500, 150, 0);
      for (let i = 1; i <= steps; i++) router.move(1, 500 + (100 * i) / steps, 150, (600 * i) / steps);
      return state.look.x;
    };
    expect(slow(10, false)).toBeCloseTo(100 * LOOK_PER_PIXEL);
    expect(slow(50, false)).toBeCloseTo(slow(10, false));
    expect(slow(10, true)).toBeCloseTo(slow(10, false) * 0.5);
  });

  it('toggles aim and crouch, and dragging from aim looks', () => {
    const { state, router, centre } = make();
    const aim = centre('aim');
    router.down(1, aim.x, aim.y, 0);
    router.move(1, aim.x + 30, aim.y, 100);
    expect(state.look.x).toBeGreaterThan(0);
    router.up(1, 200);
    expect(state.held('aim')).toBe(true);
    router.down(1, aim.x, aim.y, 300);
    router.up(1, 320);
    expect(state.held('aim')).toBe(false);
    const crouch = centre('crouch');
    router.down(1, crouch.x, crouch.y, 400);
    router.up(1, 420);
    expect(state.held('crouch')).toBe(true);
    router.down(2, centre('jump').x, centre('jump').y, 500);
    expect(state.held('crouch')).toBe(false);
  });

  it('holds jump while the finger is down and looks when it drags, like fire', () => {
    const { state, router, centre } = make();
    const jump = centre('jump');
    router.down(1, jump.x, jump.y, 0);
    expect(state.held('jump')).toBe(true);
    // Far off the button: still jumping, and the view turns as much as a drag from fire would.
    router.move(1, jump.x - 200, jump.y - 100, 600);
    expect(state.held('jump')).toBe(true);
    expect(router.owner(1)).toBe('jump');
    const turned = state.look.clone();
    const fire = centre('fire');
    state.look.set(0, 0);
    router.down(2, fire.x, fire.y, 1000);
    router.move(2, fire.x - 200, fire.y - 100, 1600);
    expect(turned.x).toBeCloseTo(state.look.x);
    expect(turned.y).toBeCloseTo(state.look.y);
    expect(turned.x).toBeLessThan(0);
    for (const end of [router.up, router.cancel]) {
      router.down(3, jump.x, jump.y, 2000);
      end(3, 2100);
      router.up(1, 2100);
      expect(state.held('jump')).toBe(false);
    }
    router.down(4, jump.x, jump.y, 3000);
    router.reset();
    expect(state.held('jump')).toBe(false);
  });

  it('reset releases everything', () => {
    const { state, router, centre } = make();
    router.down(1, 100, 300, 0);
    router.move(1, 100, 200, 10);
    router.down(2, centre('fire').x, centre('fire').y, 20);
    router.down(3, centre('aim').x, centre('aim').y, 30);
    router.reset();
    expect(state.held('fire') || state.held('aim') || state.consume('fire')).toBe(false);
    expect(state.move.length()).toBe(0);
    expect(router.count).toBe(0);
    router.up(2, 40);
    router.down(2, centre('fire').x, centre('fire').y, 50);
    router.up(2, 60);
    expect(state.held('fire')).toBe(false);
  });

  it('mirrors for left-handed play', () => {
    const { router } = make({ ...base, leftHanded: true });
    expect(router.down(1, 700, 300, 0)).toBe('stick');
    expect(router.down(2, 400, 100, 0)).toBe('look');
  });

  it('knows a three finger tap from three thumbs playing', () => {
    const { state, router, centre } = make();
    const tap = (ids: number[], t: number) => ids.forEach((id, i) => router.down(id, 380 + i * 60, 100, t + i * 20));
    tap([1, 2, 3], 0);
    [1, 2, 3].forEach((id) => router.up(id, 200));
    expect(state.consume('debug')).toBe(true);
    // Held too long.
    tap([1, 2, 3], 1000);
    [1, 2, 3].forEach((id) => router.up(id, 1600));
    expect(state.consume('debug')).toBe(false);
    // One finger moved.
    tap([1, 2, 3], 2000);
    router.move(2, 460, 100, 2100);
    [1, 2, 3].forEach((id) => router.up(id, 2200));
    expect(state.consume('debug')).toBe(false);
    // Arrived one after another.
    router.down(1, 100, 300, 3000);
    router.down(2, 500, 100, 3300);
    router.down(3, 600, 100, 3320);
    [1, 2, 3].forEach((id) => router.up(id, 3340));
    expect(state.consume('debug')).toBe(false);
    // One of them on a button.
    router.down(1, 400, 100, 4000);
    router.down(2, 460, 100, 4010);
    router.down(3, centre('fire').x, centre('fire').y, 4020);
    [1, 2, 3].forEach((id) => router.up(id, 4100));
    expect(state.consume('debug')).toBe(false);
  });
});
