/** Floating stick maths, in CSS pixels. Screen y grows downwards; output y is forward. */
export interface Stick {
  originX: number;
  originY: number;
  knobX: number;
  knobY: number;
  x: number;
  y: number;
  sprint: boolean;
}

export const STICK_RADIUS = 56;
const DEAD = 0.14;
/** Distances as multiples of the radius. */
const SPRINT_ON = 1.3;
const SPRINT_OFF = 1.1;
const LEASH = 1.8;

export function createStick(): Stick {
  return { originX: 0, originY: 0, knobX: 0, knobY: 0, x: 0, y: 0, sprint: false };
}

export function startStick(s: Stick, x: number, y: number): void {
  s.originX = x;
  s.originY = y;
  s.knobX = s.knobY = s.x = s.y = 0;
  s.sprint = false;
}

export function moveStick(s: Stick, x: number, y: number, radius: number): void {
  let dx = x - s.originX;
  let dy = y - s.originY;
  let d = Math.hypot(dx, dy);
  // Far past the edge the base follows, so reversing is immediate.
  if (d > radius * LEASH) {
    const pull = (d - radius * LEASH) / d;
    s.originX += dx * pull;
    s.originY += dy * pull;
    dx = x - s.originX;
    dy = y - s.originY;
    d = radius * LEASH;
  }
  const ux = d > 0 ? dx / d : 0;
  const uy = d > 0 ? dy / d : 0;
  const mag = Math.min(1, Math.max(0, (d / radius - DEAD) / (1 - DEAD)));
  s.x = ux * mag;
  s.y = -uy * mag;
  s.knobX = ux * Math.min(d, radius);
  s.knobY = uy * Math.min(d, radius);
  s.sprint = -uy > 0.7 && d > radius * (s.sprint ? SPRINT_OFF : SPRINT_ON);
}

export function endStick(s: Stick): void {
  s.knobX = s.knobY = s.x = s.y = 0;
  s.sprint = false;
}
