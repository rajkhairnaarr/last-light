/** Flies from the foredeck to the temple in the sky with the stick, lands on its lawn, walks in, and flies through the furnace ring from both sides. node tools/visual/temple-e2e.mjs */
import { resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, startServer, watchErrors } from './server.mjs';
const server = await startServer(resolve(ROOT, 'dist-link'), 4197), browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
const watch = watchErrors(page);
await bootGame(page, watch, `${server.url}?touch=1&menu=0&q=medium`);
const r = await page.evaluate(() => {
  const { ctx, engine } = window.__game, p = ctx.player, V = p.position.constructor, out = {};
  cancelAnimationFrame(engine.raf); ctx.enemies.clear(); ctx.run.stage = 'idle';
  const render = ctx.pipeline.render; ctx.pipeline.render = () => {};
  const at = { x: -34, y: 24, z: -82, yaw: 0.6 }, spot = (z) => ({ x: at.x + Math.sin(at.yaw) * z, z: at.z + Math.cos(at.yaw) * z });
  const keys = { jump: false, crouch: false }, held = ctx.input.held.bind(ctx.input);
  ctx.input.held = (a) => (a in keys ? keys[a] : held(a));
  p.teleport(new V(2.2, 3.2, -14), 0.4, 0); p.soar();
  const go = (to, seconds, near, f) => { for (let i = 0; i < seconds * 60; i++) {
    const dx = to.x - p.position.x, dz = to.z - p.position.z, d = Math.hypot(dx, dz);
    if (d < near) return i / 60;
    p.yaw = Math.atan2(-dx, -dz); p.pitch = 0; ctx.input.move.set(0, Math.min(1, d / 6)); f?.(); engine.step(1 / 60);
  } return -1; };
  out.flight = go(spot(9), 40, 0.8, () => { keys.jump = p.position.y < at.y + 5; });
  keys.jump = false; keys.crouch = true; ctx.input.move.set(0, 0);
  for (let i = 0; i < 600 && !p.grounded; i++) engine.step(1 / 60);
  keys.crouch = false; for (let i = 0; i < 40; i++) engine.step(1 / 60);
  out.lawn = +(p.position.y - at.y).toFixed(2); out.landed = p.grounded;
  out.walk = go(spot(-4.6), 20, 0.4); out.floor = +(p.position.y - at.y).toFixed(2); out.standing = p.grounded;
  // Through the ring: 5 m above the lawn, 9.4 m behind its middle. Then hands off for three seconds.
  const through = (from, look) => {
    const s = spot(from); p.teleport(new V(s.x, at.y + 4.1, s.z), look, 0); p.soar();
    for (let i = 0; i < 240 && Math.hypot(p.velocity.x, p.velocity.y, p.velocity.z) < 30; i++) { ctx.input.move.set(0, 1); engine.step(1 / 60); }
    const v = Math.hypot(p.velocity.x, p.velocity.y, p.velocity.z), a = p.position.clone(); let top = 0, stuck = 0;
    ctx.input.move.set(0, 0);
    for (let i = 0; i < 180; i++) { engine.step(1 / 60); top = Math.max(top, p.position.y); if (i < 40 && Math.hypot(p.velocity.x, p.velocity.y, p.velocity.z) < 12) stuck++; }
    return { speed: +v.toFixed(1), far: +p.position.distanceTo(a).toFixed(1), top: +top.toFixed(1), stuck, flying: !p.grounded };
  };
  out.out = through(-3, at.yaw); out.back = through(-16, at.yaw + Math.PI);
  ctx.input.move.set(0, 0); ctx.pipeline.render = render; engine.step(1 / 60);
  const g = ['temple', 'temple-rock'].map((n) => ctx.level.root.getObjectByName(n).geometry.index.count / 3);
  out.triangles = g; return out;
});
const ok = r.flight > 0 && r.landed && Math.abs(r.lawn) < 0.3 && r.walk > 0 && Math.abs(r.floor - 0.9) < 0.1 && r.standing && [r.out, r.back].every((t) => t.speed > 30 && t.far > 30 && !t.stuck && t.flying) && !watch.errors.length;
console.log(ok ? 'TEMPLE OK' : 'TEMPLE FAILED', JSON.stringify(r), watch.errors);
await browser.close(); await server.close();
process.exit(ok ? 0 : 1);
