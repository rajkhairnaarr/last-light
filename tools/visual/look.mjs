/** Pictures for judging the art: node tools/visual/look.mjs robots|guns|rock [--q high]. Writes shots/look/<name>.png */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { ROOT, bootGame, launchBrowser, startServer, watchErrors } from './server.mjs';
const what = process.argv[2] ?? 'robots', q = process.argv.includes('high') ? 'high' : 'medium', W = 750, H = 346;
const out = resolve(ROOT, 'shots/look'); mkdirSync(out, { recursive: true });
const server = await startServer(resolve(ROOT, 'dist-link'), 4195), browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: W, height: H }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const watch = watchErrors(page);
await bootGame(page, watch, `${server.url}?touch=1&menu=0&q=${q}${what === 'giant' ? '&plain' : ''}`);
// eye x y z, yaw, pitch; then robots x z yaw state; aim, weapon
const SETS = {
  robots: [
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[1.4, -18.2, Math.PI, 1, 0], [3.4, -19.5, Math.PI + 0.5, 0, 0], [-0.8, -21.5, Math.PI, 1, 1]] },
    { eye: [24, 3.3, -14], yaw: 0, pitch: -0.05, bots: [[25, -30, Math.PI, 1, 0], [21.5, -33, Math.PI - 0.6, 0, 0], [29, -36, Math.PI, 1, 1]] },
    { eye: [4, 14, -4], yaw: 0, pitch: -0.55, bots: [[2, -18, Math.PI, 1, 0], [-3, -20, Math.PI - 0.6, 0, 0], [4, -26, 0, 0, 1]] },
    { eye: [18, 3.3, 9.5], yaw: -2.0, pitch: -0.03, bots: [[24, 6, 1, 1, 0], [23.5, 12.5, 1.3, 0, 0], [27, 14, 1, 1, 1]] },
  ],
  guns: [
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [] }, { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [], aim: 1 },
    { eye: [24, 3.3, -14], yaw: 0.3, pitch: 0, bots: [], gun: 1 }, { eye: [24, 3.3, -14], yaw: 0.3, pitch: 0, bots: [], gun: 1, aim: 1 },
    { eye: [2.2, 4.85, -14], yaw: 2.4, pitch: 0, bots: [], reload: 0.4 }, { eye: [2.9, 4.85, 28], yaw: 0.1, pitch: -0.1, bots: [], fire: true },
  ],
  sword: [
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[1.4, -18.2, Math.PI, 1, 0]] }, { eye: [4, 20, 10], yaw: 0.2, pitch: -0.2, bots: [] },
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[1.6, -22, Math.PI, 1, 0]], cut: [0, true, 0.15, -1] }, { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[2.2, -16.4, Math.PI, 1, 0]], cut: [0, false, 0.09, 0.07] },
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[2.2, -16.4, Math.PI, 1, 0]], cut: [1, false, 0.09, 0.10] }, { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[2.2, -16.4, Math.PI, 1, 0]], cut: [2, false, 0.09, 0.14] },
  ],
  clear: [
    { eye: [-8, 33, -40], yaw: 0.35, pitch: -0.12, bots: [], play: 1 }, { eye: [4, 20, 10], yaw: 0.2, pitch: -0.2, bots: [[1.6, -22, Math.PI, 1, 0]], play: 1 },
    { eye: [2.2, 4.85, -14], yaw: 0, pitch: -0.04, bots: [[1.6, -22, Math.PI, 1, 0]], play: 1 }, { eye: [24, 14, 6], yaw: 0.9, pitch: -0.12, bots: [], play: 1 },
  ],
  giant: [
    { eye: [2.2, 4.85, -14], yaw: 0.62, pitch: 0.2, bots: [], bare: 1 }, { eye: [-10, 22, -60], yaw: 0.75, pitch: 0.15, bots: [], bare: 1 },
    { eye: [-12, 24, -66], yaw: 0.12, pitch: 0.14, bots: [], bare: 1 }, { eye: [-54, 58, -104], yaw: 1.2, pitch: 0.28, bots: [], bare: 1 },
    { eye: [-20, 40, -118], yaw: 0, pitch: 0.05, bots: [], bare: 1 }, { eye: [4, 30, 30], yaw: 0.6, pitch: 0.1, bots: [], bare: 1 },
  ],
  deck: [
    { eye: [2.9, 4.85, 28.6], yaw: 0.1, pitch: -0.18, bots: [], bare: 1 }, { eye: [2.2, 4.85, -10], yaw: 0.2, pitch: -0.25, bots: [], bare: 1 },
    { eye: [18, 3.3, 9.5], yaw: -1.6, pitch: -0.2, bots: [], bare: 1 }, { eye: [2.9, 4.85, -6], yaw: 2.9, pitch: -0.3, bots: [], bare: 1 },
  ],
  temple: [
    { eye: [2.2, 4.85, -14], yaw: 0.25, pitch: 0.18, bots: [], bare: 1 }, { eye: [3, 22, 24], yaw: 0.3, pitch: 0, bots: [], bare: 1 },
    { eye: [-15, 29, -52], yaw: 0.55, pitch: -0.05, bots: [], bare: 1 }, { eye: [-27.2, 25.7, -72.1], yaw: 0.6, pitch: 0.12, bots: [], bare: 1 },
    { eye: [-33.1, 26.6, -80.7], yaw: 0.6, pitch: 0.08, bots: [], bare: 1 }, { eye: [-55, 27, -64], yaw: -0.9, pitch: -0.02, bots: [], bare: 1 },
    { eye: [-36.2, 27.4, -85.2], yaw: 0.6, pitch: 0.2, bots: [], bare: 1 }, { eye: [-44, 29, -98], yaw: 3.75, pitch: 0, bots: [], bare: 1 },
    { eye: [16.5, 3.2, -48], yaw: 1.0, pitch: 0.18, bots: [], bare: 1 }, { eye: [-45, 33, -106], yaw: 3.6, pitch: -0.25, bots: [], bare: 1 },
  ],
  rock: [
    { eye: [-10, 14, 20], yaw: 0.6, pitch: 0.1, bots: [], bare: 1 }, { eye: [-22, 10, -10], yaw: 0.9, pitch: 0.05, bots: [], bare: 1 },
    { eye: [24, 12, -30], yaw: -1.3, pitch: 0.1, bots: [], bare: 1 }, { eye: [0, 30, 40], yaw: 0.1, pitch: -0.1, bots: [], bare: 1 },
    { eye: [2.9, 4.85, 28.6], yaw: 0.1, pitch: -0.18, bots: [], bare: 1 }, { eye: [2.2, 4.85, -10], yaw: 0.2, pitch: -0.25, bots: [], bare: 1 },
    { eye: [18, 3.3, 9.5], yaw: -1.6, pitch: -0.2, bots: [], bare: 1 }, { eye: [-20, 26, -70], yaw: 2.6, pitch: -0.1, bots: [], bare: 1 },
  ],
};
await page.evaluate(() => {
  const { ctx, engine } = window.__game;
  cancelAnimationFrame(engine.raf);
  window.__nav = () => { const w = ctx.enemies.world; if (!w.nav.ready) w.nav.build(); };
  window.__nav();
  document.documentElement.classList.remove('peaceful');
  if (location.search.includes('plain')) document.head.insertAdjacentHTML('beforeend', '<style>#ui, .ctl-root, .hud { display: none !important }</style>');
});
const shots = [];
if (what === 'leave') {
  await page.evaluate(() => { const { ctx } = window.__game; ctx.enemies.clear(); ctx.state.setPhase('extraction'); ctx.run.stage = 'idle'; ctx.player.teleport(ctx.player.position, 0, 0); });
  for (let i = 0, was = 0; i < 6; i++) {
    const until = [0.6, 2.5, 4.5, 7.5, 10, 12.7][i], steps = Math.round((until - was) * 30); was = until;
    await page.evaluate((n) => { const { ctx, engine } = window.__game, r = ctx.pipeline.render; ctx.pipeline.render = () => {}; for (let i = 1; i < n; i++) engine.step(1 / 30); ctx.pipeline.render = r; engine.step(1 / 30); }, steps);
    shots.push(await page.screenshot());
  }
}
for (const s of SETS[what] ?? []) {
  await page.evaluate((s) => {
    const { ctx, engine } = window.__game, p = ctx.player, V = p.position.constructor;
    ctx.enemies.clear();
    ctx.run.stage = 'idle';
    p.teleport(new V(s.eye[0], s.eye[1] - 1.65, s.eye[2]), s.yaw, s.pitch);
    if (s.eye[1] > 6) p.soar();
    ctx.weapons.current = s.gun ?? 0;
    const held = ctx.input.held; ctx.input.held = (a) => (a === 'aim' ? !!s.aim : a === 'fire' ? !!s.fire : held(a));
    const render = ctx.pipeline.render; ctx.pipeline.render = () => {};
    for (let i = 0; i < 20; i++) engine.step(1 / 30);
    p.teleport(new V(s.eye[0], s.eye[1] - 1.65, s.eye[2]), s.yaw, s.pitch);
    if (s.eye[1] > 6) p.soar();
    ctx.level.root.getObjectByName('standins');
    const w = ctx.enemies.world;
    for (const [x, z, yaw, aim, heavy] of s.bots) {
      const y = w.nav.nodeY(w.nav.nearest(new V(x, s.eye[1] > 6 ? 3.2 : s.eye[1] - 1.65, z)));
      const id = ctx.enemies.spawn({ position: new V(x, y, z), yaw, area: 'dock' }, { heavy: !!heavy });
      const a = w.agents.find((o) => o.id === id);
      a.pose.position.set(x, y, z); a.pose.yaw = yaw; a.pose.aim = aim; a.pose.run = aim ? 0 : 0.5;
      const c = Math.cos(yaw), n = Math.sin(yaw);
      a.pose.feet[0].set(x - c * 0.15 - n * 0.18, y, z + n * 0.15 - c * 0.18); a.pose.feet[1].set(x + c * 0.15 + n * 0.18, y, z - n * 0.15 + c * 0.18);
    }
    ctx.enemies.redraw();
    ctx.enemies.world.clock = 0;
    for (const a of w.agents) a.thinkAt = 1e9;
    ctx.pipeline.render = render;
    ctx.input.held = (a) => (a === 'aim' ? !!s.aim : a === 'fire' ? !!s.fire : held(a));
    engine.step(1 / 240);
    if (s.play) {
      ctx.pipeline.render = () => {};
      if (s.bots.length) ctx.run.stage = 'fight';
      const at = p.position.clone(), step = ctx.enemies.world; step.maxShooters = 0;
      for (let i = 0; i < 330; i++) { p.position.copy(at); p.velocity.set(0, 0, 0); engine.step(1 / 30); }
      ctx.pipeline.render = render; engine.step(1 / 240);
    }
    const sword = window.__sword ?? ctx.weapons.view;
    if (s.cut && sword) {
      ctx.pipeline.render = () => {};
      const go = (time) => { for (let i = 0; i < Math.round(time * 120); i++) sword.place(1 / 120); };
      sword.swing(s.cut[0], s.cut[1]); go(s.cut[2]);
      if (s.cut[3] >= 0) { sword.strike(); sword.hit(new V(s.eye[0], s.eye[1] - 0.4, s.eye[2] - 2.2), new V(0, 0, -1)); go(s.cut[3]); }
      ctx.pipeline.render = render; ctx.pipeline.render(1 / 240);
    }
    ctx.input.held = held;
  }, s);
  if (s.play) { await page.waitForTimeout(900); console.log(await page.evaluate(() => { const e = document.querySelector('.ctl-stick'); return `${document.querySelector('.ctl-root').className} | ${e.className} ${getComputedStyle(e).opacity}`; })); }
  shots.push(await page.screenshot());
}
const rows = Math.ceil(shots.length / 2);
await sharp({ create: { width: W * 2, height: H * rows, channels: 3, background: '#000' } })
  .composite(await Promise.all(shots.map(async (b, i) => ({ input: await sharp(b).resize(W).toBuffer(), left: (i % 2) * W, top: Math.floor(i / 2) * H })))).png().toFile(join(out, `${what}.png`));
await Promise.all(shots.map((b, i) => sharp(b).toFile(join(out, `${what}-${i + 1}.png`))));
console.log(what, 'errors:', watch.errors);
await browser.close(); await server.close();
