// Private helper of visual-artist. Shading time per megapixel in the software renderer: node tools/visual/artist-cost.mjs [--q medium] [--port 4101] [--mesh]
// SwiftShader runs every shader on the CPU, so time follows shader work. Two sizes are timed and subtracted: vertices, shadows and script drop out.
// Compare numbers with each other only; they say nothing about milliseconds on a phone.
import { chromium } from 'playwright';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 750, height: 312 } });
p.setDefaultTimeout(500000);
p.on('pageerror', (e) => console.log('pageerror', e.message));
// Multisampling is nearly free on a phone's tiles and dear in software, so it is left out unless asked for.
if (!process.argv.includes('--msaa')) await p.addInitScript(() => { const c = WebGL2RenderingContext.prototype, f = c.renderbufferStorageMultisample; c.renderbufferStorageMultisample = function (t, n, ...r) { f.call(this, t, 0, ...r); }; });
await p.goto(`http://localhost:${arg('port', 4101)}/?shot=spawn&q=${arg('q', 'medium')}${arg('extra', '')}`);
await p.waitForFunction(() => window.__game?.ready);
const r = await p.evaluate(async ([perMesh, only]) => {
  const g = window.__game, { renderer, scene } = g.ctx, pipeline = g.ctx.pipeline ?? g.engine.pipeline, gl = renderer.getContext(), one = new Uint8Array(4);
  cancelAnimationFrame(g.engine.raf);
  const draw = () => { pipeline.render(); renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); };
  const ms = (scale) => { pipeline.resize(750, 312, scale); draw(); draw(); let best = 1e9; for (let i = 0; i < 5; i++) { const t = performance.now(); draw(); best = Math.min(best, performance.now() - t); } return best; };
  const slope = () => { const a = ms(0.8), c = ms(1.8); return (c - a) / (750 * 312 * (1.8 ** 2 - 0.8 ** 2) / 1e6); };
  const out = [];
  for (const v of g.ctx.level.heroViews.filter((v) => !only || only.includes(v.id))) { g.setView(v.id); g.engine.step(0); out.push([v.id, slope()]); }
  const mesh = [];
  // The frame with nothing in it: target, resolve, glow and composite.
  const drawn = []; scene.traverse((o) => { if ((o.isMesh || o.isPoints || o.isLine) && o.visible) drawn.push(o); });
  drawn.forEach((o) => (o.visible = false)); out.push(['(empty frame)', slope()]); drawn.forEach((o) => (o.visible = true));
  if (perMesh) {
    const all = []; scene.traverse((o) => { if ((o.isMesh || o.isPoints) && o.visible) all.push(o); });
    for (const id of (only || 'foredeck-entrance,dock-entrance,shore-entrance').split(',')) {
      g.setView(id); g.engine.step(0); all.forEach((o) => (o.visible = false)); const none = slope();
      // Each mesh alone, divided by the share of the frame it covers: the price of one of its pixels.
      const w = 375, h = 156;
      for (const o of all) {
        o.visible = true; const d = slope() - none;
        pipeline.resize(w, h, 1);
        const buf = new Uint8Array(w * h * 4); pipeline.render(); renderer.setRenderTarget(null); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        let n = 0; for (let i = 0; i < buf.length; i += 4) if (buf[i] + buf[i + 1] + buf[i + 2] > 150) n++;
        o.visible = false; if (n > w * h * 0.03) mesh.push([id, o.name || o.parent?.name, d, n / (w * h), d / (n / (w * h))]);
      }
      all.forEach((o) => (o.visible = true));
    }
  }
  return { out, mesh };
}, [process.argv.includes('--mesh'), arg('views', '')]);
let sum = 0; const n = r.out.length - 1; for (const [id, m] of r.out) { if (id[0] !== '(') sum += m; console.log(id.padEnd(20), m.toFixed(0).padStart(6), 'ms per megapixel'); }
console.log('mean'.padEnd(20), (sum / n).toFixed(0).padStart(6));
if (r.mesh.length) console.log('view, mesh alone, ms per megapixel of frame, share covered, ms per megapixel covered');
for (const [id, n, d, k, c] of r.mesh) console.log(id.padEnd(20), String(n).padEnd(16), d.toFixed(0).padStart(6), (k * 100).toFixed(0).padStart(4) + '%', c.toFixed(0).padStart(6));
await b.close();
