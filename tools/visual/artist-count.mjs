// Private helper of visual-artist. Triangles per mesh, scene and shadow pass: node tools/visual/artist-count.mjs [--q medium]. Needs the dev server on 4101.
import { chromium } from 'playwright';
const i = process.argv.indexOf('--q'), q = i < 0 ? 'high' : process.argv[i + 1];
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 422, height: 195 } });
p.setDefaultTimeout(300000);
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto(`http://localhost:4101/?shot=spawn&q=${q}`);
await p.waitForFunction(() => window.__game?.ready);
const r = await p.evaluate(() => {
  const g = window.__game, rows = [];
  cancelAnimationFrame(g.engine.raf);
  g.ctx.scene.traverse((o) => {
    if (!o.isMesh) return;
    const G = o.geometry, n = (G.index ? G.index.count : G.attributes.position?.count ?? 0) / 3 * (o.isInstancedMesh ? o.count : G.instanceCount ?? 1);
    rows.push([o.name || o.parent?.name, Math.round(n), o.castShadow ? Math.round((G.userData.castCount ?? n * 3) / 3) : 0]);
  });
  const views = g.ctx.level.heroViews.map((v) => {
    g.setView(v.id); g.engine.step(0); g.engine.step(0);
    const plain = g.stats();
    const a = g.ctx.look.sunAzimuth; g.ctx.look.sunAzimuth = a + 0.2; g.engine.step(0); const sh = g.stats(); g.ctx.look.sunAzimuth = a; g.engine.step(0);
    return [v.id, plain.triangles, plain.calls, sh.triangles, sh.calls];
  });
  return { rows, views };
});
console.log('mesh, triangles, casting'); for (const x of r.rows.sort((a, c) => c[1] - a[1])) console.log(x[0].padEnd(18), String(x[1]).padStart(7), String(x[2]).padStart(7));
console.log('view, triangles, calls, with shadow redraw'); for (const x of r.views) console.log(x[0].padEnd(20), ...x.slice(1));
await b.close();
