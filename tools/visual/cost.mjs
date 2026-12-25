/** What each part of a frame costs: node tools/visual/cost.mjs [--q medium] [--dir other build]. Software GL, so compare the numbers only with each other. */
import { resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, startServer, watchErrors } from './server.mjs';
const q = process.argv.includes('--q') ? process.argv[process.argv.indexOf('--q') + 1] : 'medium', port = 4180 + ['low', 'medium', 'high'].indexOf(q);
const server = await startServer(resolve(ROOT, process.argv.includes('--dir') ? process.argv[process.argv.indexOf('--dir') + 1] : 'dist-link'), port), browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 750, height: 346 } });
await page.addInitScript(() => { const c = WebGL2RenderingContext.prototype, f = c.renderbufferStorageMultisample; c.renderbufferStorageMultisample = function (t, n, ...r) { f.call(this, t, 0, ...r); }; });
await bootGame(page, watchErrors(page), `${server.url}?touch=1&menu=0&q=${process.argv.includes('--q') ? q : 'medium'}`);
const r = await page.evaluate(() => {
  const { ctx, engine } = window.__game, gl = ctx.renderer.getContext(), one = new Uint8Array(4), p = ctx.player, V = p.position.constructor;
  cancelAnimationFrame(engine.raf);
  const draw = () => { ctx.pipeline.render(0); ctx.renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); };
  const time = (n) => { draw(); const t = []; for (let i = 0; i < n; i++) { const a = performance.now(); draw(); t.push(performance.now() - a); } return t.sort((a, b) => a - b)[n >> 1]; };
  const all = []; ctx.scene.traverse((o) => { if (o.isMesh || o.isPoints) all.push(o); });
  const out = [];
  for (const [name, x, y, z, yaw, pitch] of [['deck', 2.2, 3.2, -14, 0, -0.04], ['flight', 4, 18, 10, 0.2, -0.2]]) {
    p.teleport(new V(x, y, z), yaw, pitch); if (y > 6) p.soar();
    engine.step(1 / 240);
    const full = time(9); ctx.renderer.info.autoReset = false; ctx.renderer.info.reset(); draw();
    const info = { ...ctx.renderer.info.render }; ctx.renderer.info.autoReset = true;
    const t0 = performance.now(); for (let i = 0; i < 30; i++) { const f = ctx.pipeline.render; ctx.pipeline.render = () => {}; engine.step(1 / 60); ctx.pipeline.render = f; } const script = (performance.now() - t0) / 30;
    p.teleport(new V(x, y, z), yaw, pitch); if (y > 6) p.soar(); engine.step(1 / 240);
    const parts = [];
    for (const o of all) { if (!o.visible) continue; o.visible = false; const d = full - time(3); o.visible = true; if (d > full * 0.02) parts.push([o.name || o.parent?.name, Math.round((d / full) * 100)]); }
    const vis = all.map((o) => o.visible); all.forEach((o) => { o.visible = false; }); const empty = time(5); all.forEach((o, i) => { o.visible = vis[i]; });
    out.push({ name, full: Math.round(full), calls: info.calls, triangles: info.triangles, script: +script.toFixed(2), post: Math.round((empty / full) * 100), parts: parts.sort((a, b) => b[1] - a[1]).map((e) => e.join(' ')).join(', ') });
  }
  return out;
});
for (const v of r) console.log(q, JSON.stringify(v));
await browser.close(); await server.close();
