import * as THREE from 'three';
import type { LevelData, CapsuleMove, GameContext, PlayerState, RayHit, SpawnPoint, System } from '../core/types';

export const PLAYER = {
  radius: 0.32,
  standHeight: 1.8,
  crouchHeight: 1.15,
  /** Eye below the top of the capsule. */
  eyeDrop: 0.15,
  walk: 4.2,
  sprint: 6.5,
  crouch: 2.1,
  aim: 2.6,
  gravity: 22,
  /** High on purpose: the client wants jumping to be fun. */
  jumpHeight: 2.2,
  /** Within this vertical speed of the top of a jump, gravity is scaled by apexGravity: the float. */
  apexBand: 2.5,
  apexGravity: 0.5,
  /** Down is quicker than up. */
  fallGravity: 1.5,
  maxFall: 30,
  coyote: 0.1,
  buffer: 0.12,
  slideTime: 0.7,
  slideStart: 8,
  slideEnd: 4.5,
  /** Flying: hold jump this long while off the ground, or press it again in the air. */
  flyDelay: 0.2,
  /** Free flight follows the view and stays up by itself. The stick at its edge goes fast. */
  flySpeed: 15,
  flyFast: 27,
  flyAimSpeed: 4,
  /** Up on jump, down on crouch. */
  flyUp: 11,
  /** How quickly speed is gathered and lost, per second: a soft, gliding feel. */
  flyEase: 2.6,
  /** Height above the sea that upward speed fades out towards: over the masts and halfway up the cliffs. */
  ceiling: 62,
  /** The sea lifts whoever falls in back up into flight at this speed. */
  seaLift: 7,
  /** Speed left per metre from the edge of the airspace: the headwind. */
  headwind: 1.6,
  /** Kept along the way when a charge ends. */
  chargeExit: 9,
  /** Nothing hurts this long after a charge. */
  chargeGrace: 0.25,
  /** A charge from the ground ending higher than this goes on as flight. */
  chargeLift: 1.2,
  /** A step of a charge that makes less than this share of its way has hit something. */
  chargeBlocked: 0.5,
  /** How high a charge rides up over what is in its way (rails, crates, ledges). Anything taller stops it. */
  chargeClimb: 4,
} as const;

export const HEALTH = {
  max: 100,
  /** Seconds without damage before it comes back, and how fast it does. */
  regenDelay: 5,
  regenPerSecond: 25,
  /** From death to standing at the checkpoint. */
  respawn: 2.2,
  /** Nothing hurts this long after coming back. */
  protection: 2,
} as const;

/** Where a death sends the player: the last checkpoint reached, else the start. Waves (Batch 3) refine this. */
export function respawnPoint(ctx: GameContext): SpawnPoint {
  const { checkpoints, playerSpawn } = ctx.level;
  return checkpoints[Math.min(ctx.save?.data.checkpoint ?? -1, checkpoints.length - 1)] ?? playerSpawn;
}

/** Take-off speed that tops out exactly `height` up, float included. */
const takeOff = (height: number) => Math.sqrt(2 * PLAYER.gravity * height - PLAYER.apexBand ** 2 * (1 / PLAYER.apexGravity - 1));
const JUMP_SPEED = takeOff(PLAYER.jumpHeight);
/** A press while falling waits for the ground only if the landing comes inside the jump buffer. */
const LANDING_TIME = PLAYER.buffer - 0.02;

/** The headwind at the edge of the airspace: the further out, the less outward speed is left. No wall to bump into. */
function holdInside(space: LevelData['airspace'], p: THREE.Vector3, v: THREE.Vector3): void {
  if (!space) return;
  const top = PLAYER.headwind;
  v.x = Math.min(Math.max(v.x, (space.minX - p.x) * top), (space.maxX - p.x) * top);
  v.z = Math.min(Math.max(v.z, (space.minZ - p.z) * top), (space.maxZ - p.z) * top);
}

/**
 * Vertical flight for `dt` seconds, solved exactly through the changes of gravity,
 * so jumps reach the same height whatever the step. Returns the new speed and writes the rise into `out`.
 */
export function fly(vy: number, dt: number, float: boolean, out: { rise: number }): number {
  const band = float ? PLAYER.apexBand : 0;
  out.rise = 0;
  while (dt > 1e-9) {
    if (vy <= -PLAYER.maxFall + 1e-9) {
      out.rise -= PLAYER.maxFall * dt;
      return -PLAYER.maxFall;
    }
    let g: number = PLAYER.gravity;
    let next = band;
    if (vy <= -band + 1e-9) {
      g *= PLAYER.fallGravity;
      next = -PLAYER.maxFall;
    } else if (vy <= band + 1e-9) {
      g *= PLAYER.apexGravity;
      next = -band;
    }
    const t = Math.min(dt, (vy - next) / g);
    out.rise += vy * t - (g * t * t) / 2;
    vy = t < dt ? next : vy - g * t;
    dt -= t;
  }
  return vy;
}
const PITCH_LIMIT = 1.5;

export function createPlayer(ctx: GameContext): { state: PlayerState; system: System } {
  const state: PlayerState = {
    position: new THREE.Vector3(), velocity: new THREE.Vector3(), eye: new THREE.Vector3(),
    yaw: 0, pitch: 0, grounded: true, crouching: false, sprinting: false, aim: 0,
    recoil: new THREE.Vector2(), health: HEALTH.max, maxHealth: HEALTH.max, alive: true, teleport,
    hurt, revive, charge,
    get charging() { return chargeLeft > 0; },
    soar() { chargeLeft = 0; flying = true; body.grounded = state.grounded = false; },
    fling(along, speed) {
      chargeLeft = 0;
      flying = true;
      body.grounded = state.grounded = false;
      surge.copy(along).multiplyScalar(speed);
      state.velocity.copy(surge);
      punch = 1.6;
    },
  };
  const body: CapsuleMove = {
    position: state.position, velocity: state.velocity, radius: PLAYER.radius, height: PLAYER.standHeight,
    grounded: true, groundNormal: new THREE.Vector3(0, 1, 0), groundSurface: 'concrete',
  };

  const previous = new THREE.Vector3();
  const safe = new THREE.Vector3();
  /** Seconds of charge still to run, its way and speed, whether it began in the air, and the mercy after it. */
  let chargeLeft = 0;
  let chargeSpeed = 0;
  let chargeAir = false;
  let grace = 0;
  const chargeDir = new THREE.Vector3();
  /** Height already spent riding over things in this charge. */
  let climbed = 0;
  /** What is left of a throw. */
  const surge = new THREE.Vector3();
  const rayFrom = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const down = new THREE.Vector3(0, -1, 0);
  const ray: RayHit = { hit: false, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), surface: 'concrete' };
  const footstep = { surface: body.groundSurface, sprinting: false };
  const landing = { surface: body.groundSurface, speed: 0 };
  const none = {};
  const damage = { amount: 0, from: new THREE.Vector3() };
  let sinceHurt = 0;
  let protection = 0;
  /** Seconds since death. */
  let dead = 0;

  function hurt(amount: number, from: THREE.Vector3): void {
    // Free roam: nothing hurts.
    if (ctx.state.phase !== 'playing' || !state.alive || protection > 0 || chargeLeft > 0 || grace > 0 || !(amount > 0) || ctx.run?.roam) return;
    state.health = Math.max(0, state.health - amount);
    sinceHurt = 0;
    damage.amount = amount;
    damage.from.copy(from);
    ctx.events.emit('player:damage', damage);
    if (state.health > 0) return;
    state.alive = false;
    state.sprinting = false;
    state.velocity.set(0, Math.min(0, state.velocity.y), 0);
    slide = -1;
    flying = false;
    dead = 0;
    ctx.events.emit('player:death', none);
    ctx.state.setPhase('dead');
  }

  function revive(): void {
    state.health = state.maxHealth;
    state.alive = true;
    protection = HEALTH.protection;
    sinceHurt = dead = 0;
    ctx.events.emit('player:respawn', none);
  }

  function respawn(): void {
    const at = respawnPoint(ctx);
    teleport(at.position, at.yaw);
    revive();
    ctx.weapons.reset();
    ctx.enemies.clear();
    forgetTaps();
    ctx.input.clearToggle?.('crouch');
    ctx.input.clearToggle?.('aim');
    ctx.state.setPhase('playing');
  }

  function forgetTaps(): void {
    ctx.input.consume('jump');
    ctx.input.consume('fire');
    ctx.input.consume('reload');
    ctx.input.consume('swap');
  }

  /** A body killed in mid-air comes down. */
  function drop(dt: number): void {
    if (body.grounded) return;
    const v = state.velocity;
    const vy = fly(v.y, dt, false, flight);
    v.set(0, flight.rise / dt, 0);
    ctx.collision.moveCapsule(body, dt);
    v.y = body.grounded ? 0 : vy;
    state.grounded = body.grounded;
  }

  /** Protection, regeneration and the wait after death. */
  function health(dt: number): void {
    if (ctx.state.phase === 'dead') {
      // Revived from outside (a restart from the menu): just carry on.
      forgetTaps();
      if (state.alive) return ctx.state.setPhase('playing');
      drop(dt);
      if ((dead += dt) >= HEALTH.respawn - 1e-6) respawn();
      return;
    }
    if (ctx.state.phase !== 'playing' || !state.alive) return;
    protection = Math.max(0, protection - dt);
    grace = Math.max(0, grace - dt);
    sinceHurt += dt;
    if (sinceHurt >= HEALTH.regenDelay && state.health < state.maxHealth) {
      state.health = Math.min(state.maxHealth, state.health + HEALTH.regenPerSecond * dt);
    }
  }

  let alpha = 0; // time past the last fixed step, for smooth motion on fast screens
  let coyote = 0;
  let buffered = 0;
  let safeTimer = 0;
  let stride = 0;
  let bobPhase = 0;
  let bobAmount = 0;
  let stepOffset = 0;
  let dip = 0;
  let dipSpeed = 0;
  let kick = 0;
  /** A short widening of the view for the air jump. */
  let punch = 0;
  const flight = { rise: 0 };
  /** Airborne because of a jump, not a ledge: only then does the top float. */
  let jumped = false;
  /** Seconds into a slide, -1 when not sliding. */
  let slide = -1;
  const slideDir = new THREE.Vector2();
  let crouchHeld = false;
  /** How long jump has been held off the ground. */
  let hold = 0;
  /** From the first thrust until the landing. */
  let flying = false;
  let bank = 0;
  let lastYaw = 0;

  /** Straight along `along` for `seconds`. Called again while running, it steers. No time left ends it. */
  function charge(along: THREE.Vector3, speed: number, seconds: number): void {
    if (!(seconds > 1e-9)) {
      if (chargeLeft > 0) endCharge();
      return;
    }
    if (!state.alive || ctx.state.phase !== 'playing') return;
    if (chargeLeft <= 0) {
      chargeAir = flying || !body.grounded;
      climbed = 0;
    }
    chargeLeft = seconds;
    chargeSpeed = speed;
    chargeDir.copy(along).normalize();
    state.velocity.copy(chargeDir).multiplyScalar(speed);
    surge.set(0, 0, 0);
    if (slide >= 0) endSlide();
    flying = chargeAir;
    jumped = false;
    state.sprinting = false;
    hold = buffered = coyote = 0;
    if (state.crouching && headroom(PLAYER.standHeight)) {
      body.height = PLAYER.standHeight;
      state.crouching = false;
    }
  }

  /** Carries on at an easy speed: in flight if it began there or ended well up, else on foot. */
  function endCharge(): void {
    chargeLeft = 0;
    grace = PLAYER.chargeGrace;
    state.velocity.copy(chargeDir).multiplyScalar(PLAYER.chargeExit);
    rayFrom.copy(state.position).y += 0.3;
    flying = chargeAir || !ctx.collision.raycast(rayFrom, down, 0.3 + PLAYER.chargeLift, ray);
    if (flying) body.grounded = state.grounded = false;
    else state.velocity.y = 0;
  }

  /** One step of a charge: the stick and gravity have no say, walls still do. */
  function chargeStep(dt: number): void {
    const p = state.position;
    const v = state.velocity;
    const h = Math.min(dt, chargeLeft);
    ctx.input.consume('jump');
    v.copy(chargeDir).multiplyScalar(chargeSpeed);
    holdInside(ctx.level?.airspace, p, v);
    if (v.y > 0) v.y = Math.min(v.y, Math.max(0, (PLAYER.ceiling - p.y) * 1.2));
    const x = p.x, y = p.y, z = p.z;
    // Sub-stepped by the collision world, so nothing thin is jumped over.
    ctx.collision.moveCapsule(body, h);
    state.grounded = body.grounded;
    const made = (p.x - x) * chargeDir.x + (p.y - y) * chargeDir.y + (p.z - z) * chargeDir.z;
    chargeLeft -= h;
    if (body.grounded && body.groundSurface === 'water' && p.y < 0.005) {
      endCharge();
      v.y = PLAYER.seaLift;
      flying = jumped = true;
      body.grounded = state.grounded = false;
    } else if ((made < chargeSpeed * h * PLAYER.chargeBlocked && !climb(h)) || chargeLeft <= 1e-9) endCharge();
    if (p.y < -2.5) teleport(safe, state.yaw, state.pitch);
  }

  /** Up and on, over what the charge ran into. False once it is too tall, or something is overhead. */
  function climb(h: number): boolean {
    const rise = Math.min(chargeSpeed * h, PLAYER.chargeClimb - climbed);
    if (rise < 0.05) return false;
    const y = state.position.y;
    state.velocity.set(chargeDir.x * chargeSpeed * 0.5, rise / h, chargeDir.z * chargeSpeed * 0.5);
    holdInside(ctx.level?.airspace, state.position, state.velocity);
    body.grounded = false;
    ctx.collision.moveCapsule(body, h);
    state.grounded = body.grounded;
    const gained = state.position.y - y;
    climbed += Math.max(0, gained);
    return gained > rise * 0.4;
  }

  function teleport(p: THREE.Vector3, yaw: number, pitch = 0): void {
    chargeLeft = grace = 0;
    state.position.copy(p);
    previous.copy(p);
    safe.copy(p);
    state.velocity.set(0, 0, 0);
    state.recoil.set(0, 0);
    state.yaw = yaw;
    state.pitch = pitch;
    state.grounded = body.grounded = true;
    state.crouching = state.sprinting = false;
    body.height = PLAYER.standHeight;
    surge.set(0, 0, 0);
    stepOffset = dip = dipSpeed = bobAmount = stride = coyote = buffered = alpha = punch = 0;
    jumped = crouchHeld = flying = false;
    hold = 0;
    slide = -1;
    place(1, 0);
  }

  /** Up again by yourself; under something low, as soon as there is room. */
  function endSlide(): void {
    slide = -1;
    ctx.input.clearToggle?.('crouch');
  }

  function landingSoon(vy: number): boolean {
    fly(vy, LANDING_TIME, jumped, flight);
    rayFrom.copy(state.position).y += 0.05;
    return ctx.collision.raycast(rayFrom, down, 0.05 - flight.rise, ray);
  }

  /** True when there is room to be `height` tall here. */
  function headroom(height: number): boolean {
    const r = PLAYER.radius * 0.95;
    const from = body.height - 0.1;
    for (let i = 0; i < 9; i++) {
      const a = (i * Math.PI) / 4;
      rayFrom.copy(state.position);
      rayFrom.y += from;
      if (i < 8) {
        rayFrom.x += Math.cos(a) * r;
        rayFrom.z += Math.sin(a) * r;
      }
      if (ctx.collision.raycast(rayFrom, up, height - from, ray)) return false;
    }
    return true;
  }

  function fixedUpdate(dt: number): void {
    previous.copy(state.position);
    alpha -= dt;
    health(dt);
    if (ctx.state.phase !== 'playing' || !state.alive) return;
    if (chargeLeft > 0) return chargeStep(dt);
    const input = ctx.input;
    const p = state.position;
    const v = state.velocity;

    // Sprint + crouch: a slide. state.sprinting still holds the last step's answer here.
    const wantCrouch = input.held('crouch');
    if (wantCrouch && !crouchHeld && state.sprinting && body.grounded) {
      const speed = Math.hypot(v.x, v.z);
      if (speed > PLAYER.walk) {
        slide = 0;
        slideDir.set(v.x / speed, v.z / speed);
      }
    }
    crouchHeld = wantCrouch;
    if (slide >= 0 && ((slide += dt) >= PLAYER.slideTime || !wantCrouch || !body.grounded)) endSlide();

    // Crouch height, with a ceiling check before standing. In flight, crouch means down, not small.
    let target: number = wantCrouch && !flying ? PLAYER.crouchHeight : PLAYER.standHeight;
    if (target > body.height && !headroom(target)) target = body.height;
    body.height += THREE.MathUtils.clamp(target - body.height, -(slide >= 0 ? 8 : 5) * dt, 4 * dt);
    state.crouching = body.height < PLAYER.standHeight - 0.05;

    // Jumps come before steering, so take-off keeps whatever speed there was.
    if (body.grounded) {
      coyote = PLAYER.coyote;
      jumped = false;
    } else coyote -= dt;
    const pressed = input.consume('jump');
    buffered = pressed ? PLAYER.buffer : buffered - dt;
    if (buffered > 0 && coyote > 0) {
      v.y = JUMP_SPEED;
      body.grounded = false;
      jumped = true;
      slide = -1;
      buffered = coyote = 0;
      ctx.events.emit('player:jump', none);
    } else if (pressed && !body.grounded && !flying && !(v.y < 0 && landingSoon(v.y))) {
      v.y = Math.max(v.y, PLAYER.flyUp);
      flying = true;
      buffered = 0;
      punch = 1;
      ctx.events.emit('player:jump', none);
    }

    // A tap stays a jump; holding takes off.
    const holding = input.held('jump');
    hold = holding && !body.grounded ? hold + dt : 0;
    const thrusting = hold >= PLAYER.flyDelay - 1e-6 && !wantCrouch;
    if (thrusting) flying = true;

    const mx = input.move.x;
    const my = input.move.y;
    const amount = Math.min(1, Math.hypot(mx, my));
    // Firing drops to a walk, so a shot never waits for the sprint to end. A sword swings at a run.
    state.sprinting = input.sprint && my > 0.5 && !state.crouching && state.aim < 0.5 && !input.held('aim') && !(input.held('fire') && !ctx.weapons?.blade);
    const sin = Math.sin(state.yaw);
    const cos = Math.cos(state.yaw);

    if (slide >= 0) {
      const speed = THREE.MathUtils.lerp(PLAYER.slideStart, PLAYER.slideEnd, slide / PLAYER.slideTime);
      v.x = slideDir.x * speed;
      v.z = slideDir.y * speed;
    } else if (flying) {
      // Free flight: forward is where the eye looks, up and down included. Let go and the player hangs in the air.
      state.sprinting = false;
      const top = THREE.MathUtils.lerp(input.sprint && my > 0.5 ? PLAYER.flyFast : PLAYER.flySpeed, PLAYER.flyAimSpeed, state.aim);
      const flat = Math.cos(state.pitch);
      const ease = 1 - Math.exp(-PLAYER.flyEase * dt);
      // A throw is added on top and wears off, so the stick steers all through it.
      surge.multiplyScalar(Math.exp(-0.75 * dt));
      v.x += ((mx * cos - my * sin * flat) * top + surge.x - v.x) * ease;
      v.z += ((-mx * sin - my * cos * flat) * top + surge.z - v.z) * ease;
      const climb = (holding ? PLAYER.flyUp : 0) - (wantCrouch ? PLAYER.flyUp : 0);
      v.y += (my * Math.sin(state.pitch) * top + climb + surge.y - v.y) * ease;
    } else {
      surge.set(0, 0, 0);
      const top = state.crouching ? PLAYER.crouch : state.sprinting ? PLAYER.sprint : THREE.MathUtils.lerp(PLAYER.walk, PLAYER.aim, state.aim);
      const scale = state.sprinting && amount > 0 ? top / amount : top;
      let wx = (mx * cos - my * sin) * scale;
      let wz = (-mx * sin - my * cos) * scale;
      // In the air there is full steering, and speed carried from a slide is kept while pushing along it.
      const wanted = Math.hypot(wx, wz);
      if (!body.grounded && wanted > 0) {
        const along = (v.x * wx + v.z * wz) / wanted;
        if (along > wanted) {
          wx *= along / wanted;
          wz *= along / wanted;
        }
      }
      // Quick to start and stop on the ground, drifting on when the stick is let go in the air.
      const rate = body.grounded ? (amount > 0 ? 45 : 55) : amount > 0 ? 40 : 1;
      const dx = wx - v.x;
      const dz = wz - v.z;
      const gap = Math.hypot(dx, dz);
      const change = gap > rate * dt ? (rate * dt) / gap : 1;
      v.x += dx * change;
      v.z += dz * change;
    }

    holdInside(ctx.level?.airspace, p, v);
    const was = body.grounded;
    let vy = 0;
    if (!was) {
      // The soft ceiling: the closer to it, the less upward speed there is to be had.
      const room = (PLAYER.ceiling - p.y) * 1.2;
      if (v.y > 0) v.y = Math.min(v.y, Math.max(0, room));
      // Move by the average speed of the step, then keep the speed it ends with.
      if (flying) vy = v.y;
      else {
        vy = fly(v.y, dt, jumped, flight);
        v.y = flight.rise / dt;
      }
    }
    const average = v.y;
    const fall = was ? -v.y : -vy;
    const x = p.x;
    const z = p.z;
    const y = p.y;
    ctx.collision.moveCapsule(body, dt);
    // Unless a ceiling or a wall changed it on the way.
    if (!was && !body.grounded) v.y = Math.abs(v.y - average) < 1e-9 ? vy : Math.min(v.y, 0);
    state.grounded = body.grounded;
    const hadFlight = flying;
    // Brushing a mast or a roof at speed does not end a flight: coming down does, or slowing to a stop on something.
    if (body.grounded && flying && body.groundSurface !== 'water' && !wantCrouch && (holding || amount > 0.2)) {
      body.grounded = state.grounded = false;
      v.y = Math.max(v.y, 1.5);
    }
    if (body.grounded && flying) {
      flying = false;
      // A drop must not leave the player crouching where it ends.
      input.clearToggle?.('crouch');
    }

    if (slide >= 0) {
      // Follow along walls; a head-on one ends it.
      const speed = Math.hypot(v.x, v.z);
      if (speed < 2) endSlide();
      else slideDir.set(v.x / speed, v.z / speed);
    }

    if (body.grounded && !was) {
      const speed = Math.max(0, fall);
      dipSpeed -= Math.min(3, speed * 0.3);
      landing.surface = body.groundSurface;
      landing.speed = speed;
      if (speed > 1.5) ctx.events.emit('player:land', landing);
    }
    // A step, not a slope: let the eye catch up.
    if (body.grounded && was && Math.abs(p.y - y) > 0.115) stepOffset = THREE.MathUtils.clamp(stepOffset - (p.y - y), -0.45, 0.45);

    const moved = Math.hypot(p.x - x, p.z - z);
    if (body.grounded && slide < 0 && moved > 0.2 * dt) {
      stride += moved;
      const length = state.sprinting ? 2.1 : state.crouching ? 1.2 : 1.7;
      bobPhase += (moved / length) * Math.PI;
      if (stride >= length) {
        stride %= length;
        footstep.surface = body.groundSurface;
        footstep.sprinting = state.sprinting;
        ctx.events.emit('player:footstep', footstep);
      }
    }

    // Remember solid ground to come back to after a fall.
    safeTimer += dt;
    if (body.grounded && body.groundSurface !== 'water' && safeTimer > 0.25) {
      rayFrom.copy(p).y += 0.3;
      if (ctx.collision.raycast(rayFrom, down, 0.5, ray)) {
        safe.copy(p);
        safeTimer = 0;
      }
    }
    // All real ground is above the water line, so this is the sea: it throws the player back up, ready to fly.
    if (body.grounded && body.groundSurface === 'water' && p.y < 0.005) {
      const skimming = hadFlight;
      v.y = skimming ? 1.2 : PLAYER.seaLift;
      if (!skimming) punch = 1;
      body.grounded = state.grounded = false;
      flying = true;
      jumped = true;
    } else if (p.y < -2.5) teleport(safe, state.yaw, state.pitch);
  }

  /** Puts the eye and camera between the last two fixed steps. */
  function place(t: number, dt: number): void {
    const settings = ctx.settings.values;
    stepOffset *= Math.exp(-14 * dt);
    // Landing dip: a damped spring, in small steps so a slow frame dips the same.
    for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 1 / 60) {
      const h = Math.min(left, 1 / 60);
      dipSpeed += (-140 * dip - 18 * dipSpeed) * h;
      dip = Math.max(-0.3, dip + dipSpeed * h);
    }
    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    const wanted = state.grounded && chargeLeft <= 0 ? Math.min(1.5, speed / PLAYER.walk) * (1 - 0.85 * state.aim) : 0;
    bobAmount += (wanted - bobAmount) * Math.min(1, 10 * dt);
    const side = Math.sin(bobPhase) * 0.018 * bobAmount;

    state.eye.lerpVectors(previous, state.position, t);
    state.eye.x += Math.cos(state.yaw) * side;
    state.eye.z -= Math.sin(state.yaw) * side;
    state.eye.y += body.height - PLAYER.eyeDrop + stepOffset + dip - Math.abs(Math.cos(bobPhase)) * 0.035 * bobAmount;

    // Dead: the view sinks to the ground and keels over.
    const fallen = state.alive ? 0 : THREE.MathUtils.smoothstep(dead, 0, 1.1);
    // Banks into turns and sideways drift, like a bird.
    const turn = dt > 0 ? THREE.MathUtils.euclideanModulo(state.yaw - lastYaw + Math.PI, Math.PI * 2) - Math.PI : 0;
    lastYaw = state.yaw;
    const lean = flying ? THREE.MathUtils.clamp((turn / Math.max(dt, 1 / 120)) * 0.1 * Math.min(1, speed / PLAYER.flySpeed) - ctx.input.move.x * 0.16, -0.3, 0.3) * (1 - state.aim) : 0;
    bank += (lean - bank) * (1 - Math.exp(-3.5 * dt));
    state.flying = flying;
    const camera = ctx.camera;
    camera.position.copy(state.eye);
    camera.position.y -= fallen * (body.height - PLAYER.eyeDrop - 0.35);
    camera.rotation.set(THREE.MathUtils.clamp(state.pitch + state.recoil.y, -PITCH_LIMIT, PITCH_LIMIT), state.yaw + state.recoil.x, fallen * 0.45 + bank, 'YXZ');
    const wider = chargeLeft > 0 ? 18 : flying ? 2 + 14 * Math.min(1, state.velocity.length() / PLAYER.flyFast) : slide >= 0 ? 8 : state.sprinting && speed > PLAYER.walk ? 5 : 0;
    kick += (wider - kick) * Math.min(1, 8 * dt);
    punch *= Math.exp(-6 * dt);
    const fov = THREE.MathUtils.lerp(settings.fov + kick + 5 * punch, settings.fov * 0.72, state.aim);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  function update(dt: number): void {
    const input = ctx.input;
    if (ctx.state.phase === 'playing' && state.alive) {
      state.yaw = THREE.MathUtils.euclideanModulo(state.yaw - input.look.x + Math.PI, Math.PI * 2) - Math.PI;
      state.pitch = THREE.MathUtils.clamp(state.pitch + input.look.y, -PITCH_LIMIT, PITCH_LIMIT);
    }
    input.look.set(0, 0);

    const step = 1 / 60;
    alpha = THREE.MathUtils.clamp(alpha + dt, 0, step);
    // The menu and the closing scene own the camera while they are up.
    if (ctx.state.phase !== 'menu' && ctx.state.phase !== 'extraction' && ctx.state.phase !== 'won') place(alpha / step, dt);
  }

  // A charge does not wait through a pause, or outlive play.
  const off = ctx.events.on('state', (e) => {
    if ((e.paused || e.phase !== 'playing') && chargeLeft > 0) endCharge();
  });

  return { state, system: { name: 'player', fixedUpdate, update, dispose: off } };
}
