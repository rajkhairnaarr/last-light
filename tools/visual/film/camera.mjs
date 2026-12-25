/**
 * Page side: the set, the actors and the camera of one shot. `installDirector` is sent into the game as it stands, so it
 * may use nothing from outside itself. It leaves `window.__film.frame(i, samples, draw)`; see lens.mjs for the exposure.
 */
export async function installDirector({ s, FPS, RW, RH }) {
  const { ctx, engine } = window.__game, p = ctx.player, V = p.position.constructor, Q = ctx.camera.quaternion.constructor, M = ctx.camera.matrix.constructor, E = ctx.camera.rotation.constructor;
  cancelAnimationFrame(engine.raf);
  ctx.quality.pixelScale = 1; engine.resize();
  // The film's own grain goes on after the exposure.
  ctx.look.grain = 0;
  document.head.insertAdjacentHTML('beforeend', '<style>#ui{display:none!important}</style>');
  const slow = s.slow ?? 1;
  const clamp = (x) => Math.max(0, Math.min(1, x)), ramp = (x, a, b) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };

  /** A curve through values (`dim` 1) or points (`dim` 3), smooth in time. Holds its ends. */
  const track = (spec, dim) => {
    if (dim === 1 && typeof spec === 'number') return () => spec;
    if (dim === 3 && typeof spec[0] === 'number') return () => spec;
    const flat = spec.map((q) => (Array.isArray(q) ? q : [q])), keyed = flat[0].length > dim;
    const keys = flat.map((q, i) => (keyed ? q : [flat.length > 1 ? (i / (flat.length - 1)) * s.sec : 0, ...q])), n = keys.length - 1;
    const slope = (i, c) => { const a = keys[Math.max(0, i - 1)], b = keys[Math.min(n, i + 1)], d = i === 0 || i === n ? 2 * (b[0] - a[0]) : b[0] - a[0]; return d ? (b[c] - a[c]) / d : 0; };
    return (t) => {
      let i = 0;
      while (i < n - 1 && t >= keys[i + 1][0]) i++;
      const a = keys[i], b = keys[Math.min(n, i + 1)], h = b[0] - a[0] || 1, f = clamp((t - a[0]) / h), f2 = f * f, f3 = f2 * f;
      const out = Array.from({ length: dim }, (_, c) => (2 * f3 - 3 * f2 + 1) * a[c + 1] + (f3 - 2 * f2 + f) * h * slope(i, c + 1) + (3 * f2 - 2 * f3) * b[c + 1] + (f3 - f2) * h * slope(Math.min(n, i + 1), c + 1));
      return dim === 1 ? out[0] : out;
    };
  };
  const eased = (t) => {
    if (!s.ease || t <= 0 || t >= s.sec) return t;
    const u = t / s.sec;
    return s.sec * (s.ease === 'in' ? u * u : s.ease === 'out' ? u * (2 - u) : u * u * (3 - 2 * u));
  };

  const real = ctx.pipeline.render.bind(ctx.pipeline), none = () => {};
  ctx.pipeline.render = none; ctx.enemies.clear(); ctx.run.stage = 'idle';
  const w = ctx.enemies.world; if (!w.nav.ready) w.nav.build();
  const eye = s.eye ?? [2.9, 4.85, 28.6], place = () => { p.teleport(new V(eye[0], eye[1] - 1.65, eye[2]), s.yaw ?? 0, s.pitch ?? 0); if (s.air) p.soar(); };
  place();
  for (let i = 0; i < 40; i++) engine.step(1 / 30);
  place();

  const mind = !!(s.fight || s.shoot), bots = [];
  for (const [x, z, yaw, high] of s.robots ?? []) {
    const at = new V(x, high ?? 3.2, z), y = w.nav.nodeY(w.nav.nearest(at)), id = ctx.enemies.spawn({ position: new V(x, y, z), yaw, area: 'dock' }, { alerted: mind });
    const a = w.agents.find((o) => o.id === id); if (!a) { bots.push(null); continue; }
    bots.push({ a, id, x, y, z, yaw, died: null });
    a.pose.position.set(x, y, z); a.pose.yaw = a.wantYaw = yaw; a.pose.aim = a.wantAim = s.aim ?? 1; a.pose.run = 0;
    const c = Math.cos(yaw), n = Math.sin(yaw);
    a.pose.feet[0].set(x - c * 0.15 - n * 0.18, y, z + n * 0.15 - c * 0.18); a.pose.feet[1].set(x + c * 0.15 + n * 0.18, y, z - n * 0.15 + c * 0.18);
    if (!mind) a.thinkAt = 1e9; else if (s.shoot) a.thinkAt = 0;
  }
  if (s.leave) { ctx.enemies.clear(); ctx.state.setPhase('extraction'); for (let i = 0; i < s.leave * 30; i++) engine.step(1 / 30); }

  /** A robot no mind moves, at game time `g`: marching in step, or standing and looking about. Planted feet stay put. */
  const CYCLE = 1.2, DUTY = 0.6;
  const actor = (b, i, g) => {
    const { a } = b, pose = a.pose, dead = b.died === null ? -1 : Math.max(0, g - b.died), now = dead < 0 ? g : b.died;
    const yaw = b.yaw + (s.march || dead >= 0 ? 0 : 0.05 * Math.sin(now * 0.9 + i * 2.1) + 0.02 * Math.sin(now * 2.3 + i));
    const fx = -Math.sin(b.yaw), fz = -Math.cos(b.yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw), gone = (s.march ?? 0) * now;
    const x = b.x + fx * gone, z = b.z + fz * gone;
    pose.position.set(x, w.nav.height(x, b.y, z), z); pose.yaw = a.wantYaw = yaw;
    pose.aim = a.wantAim = s.aim ?? 1; pose.run = pose.crouch = 0;
    pose.aimPitch = a.wantPitch = s.march ? 0 : 0.04 * Math.sin(now * 0.7 + i * 1.7);
    pose.dead = dead; pose.fade = dead < 0 ? 1 : 1 - clamp((dead - 6) / 1.2);
    for (let f = 0; f < 2; f++) {
      const side = f ? 0.15 : -0.15;
      let along = f ? 0.18 : -0.18, up = 0;
      if (s.march) {
        const c = gone / CYCLE + f * 0.5, n = Math.floor(c), phase = c - n, k = phase <= DUTY ? 0 : (phase - DUTY) / (1 - DUTY);
        along = (n - f * 0.5 + DUTY / 2 + k * k * (3 - 2 * k)) * CYCLE - gone;
        up = 0.13 * Math.sin(Math.PI * k);
      }
      const px = x + fx * along + rx * side, pz = z + fz * along + rz * side;
      pose.feet[f].set(px, w.nav.height(px, b.y, pz) + up, pz);
    }
  };

  // The lone sword, only when the shot has one.
  let lone = null, blade = null;
  if (s.sword) {
    lone = await window.__game.loneSword();
    const o = s.sword, path = track(o.path, 3), dir = track(o.dir, 3), roll = track(o.roll ?? 0, 1), heat = track(o.heat ?? 1, 1);
    const Y = new V(), X = new V(), Z = new V(), flatZ = new V(), basis = new M(), turn = new Q(), mid = new V();
    lone.sword.scale.setScalar(o.scale ?? 1);
    blade = {
      mid, at: (t) => new V(...path(t)),
      pose(t, dt) {
        Y.set(...dir(t)).normalize();
        // The flat keeps facing as it did, carried along with the blade: no flips on the way.
        if (flatZ.lengthSq() === 0) flatZ.set(Math.abs(Y.z) > 0.95 ? 1 : 0, 0, Math.abs(Y.z) > 0.95 ? 0 : 1);
        flatZ.addScaledVector(Y, -flatZ.dot(Y)).normalize();
        Z.copy(flatZ).applyQuaternion(turn.setFromAxisAngle(Y, roll(t))); X.crossVectors(Y, Z);
        lone.sword.position.set(...path(t));
        lone.sword.quaternion.setFromRotationMatrix(basis.makeBasis(X, Y, Z));
        if (o.spin) lone.sword.quaternion.multiply(turn.setFromAxisAngle(Z.set(0, 0, 1), o.spin * t * slow * Math.PI * 2));
        mid.set(0, 0.6 * (o.scale ?? 1), 0).applyQuaternion(lone.sword.quaternion).add(lone.sword.position);
        lone.update(dt, heat(t), Number(o.trailing ?? 1));
      },
    };
  }

  // The camera.
  const curve = (spec, dim) => (spec === undefined || spec === 'sword' ? null : track(spec, dim));
  const cam = curve(s.cam, 3), look = curve(s.look, 3), fov = curve(s.fov, 1), roll = curve(s.roll, 1), lens = curve(s.lens ?? 0, 1);
  const focus = s.focus === undefined || s.focus === 'sword' ? null : track(s.focus, (Array.isArray(s.focus) && (typeof s.focus[0] === 'number' ? s.focus.length === 3 : s.focus[0].length > 2)) ? 3 : 1);
  const camera = ctx.camera, base = { at: new V(), turn: new Q(), fov: 60, focus: 12, lens: 0 }, right = new V(), up = new V(), ahead = new V(), aimAt = new V(), kick = new Q(), euler = new E();
  const seed = [...s.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 1000;
  const noise = (t, k) => 0.6 * Math.sin(t * 6.283 * (1 + 0.13 * k) + seed + k * 2.4) + 0.28 * Math.sin(t * 6.283 * (2.17 + 0.09 * k) + seed * 1.7 + k) + 0.12 * Math.sin(t * 6.283 * (4.3 - 0.11 * k) + k * 5.1);
  /** Where the camera stands at film time `t`, before the lens opens. */
  const stand = (t) => {
    const u = eased(t);
    if (cam) {
      camera.position.set(...cam(u)); camera.up.set(0, 1, 0);
      aimAt.copy(s.look === 'sword' ? blade.mid : aimAt.set(...look(u)));
      camera.lookAt(aimAt);
    }
    if (fov) camera.fov = fov(u);
    if (roll) camera.rotateZ((roll(u) * Math.PI) / 180);
    base.focus = cam ? aimAt.distanceTo(camera.position) : 12;
    const sh = s.shake;
    if (sh) {
      const T = t * (sh.hz ?? 1.5), pos = sh.pos ?? 0, deg = sh.deg ?? 0;
      let hit = 0, jolt = 0;
      for (const [at, power] of sh.hits ?? []) if (t >= at) { const k = power * Math.exp(-(t - at) * 7); hit += k * Math.sin((t - at) * 55 + 1.2); jolt += k * Math.sin((t - at) * 43); }
      right.set(1, 0, 0).applyQuaternion(camera.quaternion); up.set(0, 1, 0).applyQuaternion(camera.quaternion);
      camera.position.addScaledVector(right, pos * noise(T, 0) + 0.09 * jolt).addScaledVector(up, pos * noise(T, 1) + 0.15 * hit);
      const rad = Math.PI / 180;
      camera.quaternion.multiply(kick.setFromEuler(euler.set((deg * noise(T, 2) + 1.2 * hit) * rad, (deg * noise(T, 3) + 0.6 * jolt) * rad, (0.5 * deg * noise(T, 4) + 0.7 * jolt) * rad)));
    }
    base.at.copy(camera.position); base.turn.copy(camera.quaternion); base.fov = camera.fov;
    base.lens = lens(u);
    ahead.set(0, 0, -1).applyQuaternion(camera.quaternion);
    const to = (q) => Math.max(0.3, right.copy(q).sub(camera.position).dot(ahead));
    if (s.focus === 'sword') base.focus = to(blade.mid);
    else if (focus) { const f = focus(u); base.focus = Array.isArray(f) ? to(up.set(...f)) : f; }
    const sword = ctx.scene.getObjectByName('sword-view');
    if (cam && sword) sword.visible = false;
  };
  /** Moves the camera to a point (x, y) of the lens disc and a fraction of a pixel aside; the focal plane stays put. */
  const open = (x, y, px, py) => {
    camera.position.copy(base.at); camera.quaternion.copy(base.turn); camera.fov = base.fov;
    const dx = x * base.lens, dy = y * base.lens;
    camera.position.addScaledVector(right.set(1, 0, 0).applyQuaternion(base.turn), dx).addScaledVector(up.set(0, 1, 0).applyQuaternion(base.turn), dy);
    camera.updateProjectionMatrix();
    const e = camera.projectionMatrix.elements;
    e[8] += (-e[0] * dx) / base.focus + (2 * px) / RW; e[9] += (-e[5] * dy) / base.focus + (2 * py) / RH;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
  };

  // What happens, and when.
  const bolts = [...(s.bolt ?? [])], swings = [...(s.swing ?? [])], kills = [...(s.kill ?? [])].sort((a, b) => a[0] - b[0]);
  const held = ctx.input.held.bind(ctx.input), consume = ctx.input.consume.bind(ctx.input);
  let tap = false, next = 0.35, now = -0.5;
  ctx.input.held = (a) => (a === 'fire' ? false : held(a)); ctx.input.consume = (a) => { if (a === 'fire') { const f = tap; tap = false; return f; } return consume(a); };
  const cast = (t) => { if (!mind) bots.forEach((b, i) => { if (b) actor(b, i, t * slow); }); ctx.enemies.redraw(); };
  const strikeDown = ([at, index, angle]) => {
    const b = bots[index]; if (!b) return;
    cast(at);
    const from = new V(), way = new V();
    if (blade) way.copy(blade.at(at + 0.04)).sub(blade.at(at - 0.04));
    from.copy(way);
    if (from.lengthSq() < 1e-6) from.copy(b.a.points.chest).sub(camera.position);
    const chest = b.a.points.chest.clone();
    ctx.enemies.damage(b.id, 1e5, false, chest, from.normalize());
    b.died = at * slow;
    if (!lone) return;
    const on = way.lengthSq() > 1e-6 ? Math.atan2(way.dot(up.set(0, 1, 0).applyQuaternion(camera.quaternion)), way.dot(right.set(1, 0, 0).applyQuaternion(camera.quaternion))) : 0.35;
    lone.cut(chest, angle ?? on);
  };
  const step = (t) => {
    const dt = (t - now) * slow;
    ctx.input.move.set(0, 0);
    if (s.drift) ctx.input.move.set(s.drift[0], s.drift[1]);
    if (s.fly) { ctx.input.sprint = true; const i = s.fly.findIndex((q) => q[0] > t), a = s.fly[Math.max(0, (i < 0 ? s.fly.length : i) - 1)], b = s.fly[i < 0 ? s.fly.length - 1 : i]; p.yaw = s.yaw + a[1] + (b[1] - a[1]) * ramp(t, a[0], b[0] + 1e-3); p.pitch = 0.04 + 0.16 * ramp(t, 1.4, 3.4); }
    if (s.fight && t >= next && !p.charging) { tap = true; next = t + s.fight; }
    if (swings.length && t >= swings[0]) { swings.shift(); tap = true; }
    // With its own camera the player looks the same way, so that what turns to face them faces the lens.
    if (cam) { euler.setFromQuaternion(base.turn, 'YXZ'); p.yaw = euler.y; p.pitch = euler.x; }
    p.health = 100; ctx.run.stage = 'idle';
    while (bolts.length && t >= bolts[0][0]) { const [, a, k] = bolts.shift(); ctx.scene.getObjectByName('apocalypse').userData.strike(a, k); }
    engine.step(dt);
    now = t;
    stand(t);
    cast(t);
    while (kills.length && t >= kills[0][0]) { strikeDown(kills.shift()); cast(t); }
    blade?.pose(t, dt);
    // A camera that follows the sword looks again, now that it has moved.
    if (s.look === 'sword' || s.focus === 'sword') stand(t);
  };
  const advance = (t) => { const from = now, n = Math.max(1, Math.ceil(((t - from) * slow) / 0.034)); for (let i = 1; i <= n; i++) step(from + ((t - from) * i) / n); };

  stand(now);
  lone?.reset();
  // Half a second of run-up.
  for (let i = 29; i >= 0; i--) advance(-i / 60);

  const halton = (i, b) => { let f = 1, r = 0; for (; i > 0; i = Math.floor(i / b)) { f /= b; r += f * (i % b); } return r; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  window.__film = {
    /** Film frame `i` with `samples` exposures through a half-open shutter; not drawn, the world only moves on. */
    async frame(i, samples, draw) {
      if (!draw) { advance((i + 0.5) / FPS); return; }
      const lensBox = window.__lens;
      let stride = Math.max(1, Math.round(samples * 0.62)); while (gcd(stride, samples) > 1) stride++;
      lensBox.clear();
      for (let k = 0; k < samples; k++) {
        advance((i + ((k + 0.5) / samples) * 0.5) / FPS);
        // The order over the disc is shuffled against the order in time, or movement and blur would lean together.
        const j = (k * stride + i) % samples, r = Math.sqrt((j + 0.5) / samples), a = j * 2.39996 + i * 1.7;
        const q = ((k * stride) % samples) + 1;
        open(r * Math.cos(a), r * Math.sin(a), halton(q, 2) - 0.5, halton(q, 3) - 0.5);
        real();
        lensBox.add(1 / samples);
      }
      camera.updateProjectionMatrix();
      await lensBox.develop(s.grade ?? {});
    },
  };
}
