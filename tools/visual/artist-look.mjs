// Private helper of visual-artist: proves every LookParams field changes the picture. Also checks the low tier. Needs the preview on --port 4101.
import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let failed = false;
for (const q of ['medium', 'low']) {
  const p = await b.newPage({ viewport: { width: 422, height: 195 } });
  p.on('pageerror', (e) => { failed = true; console.log('pageerror', e.message); });
  p.on('console', (m) => { if (m.type() === 'error') { failed = true; console.log('error', m.text()); } });
  p.setDefaultTimeout(300000);
  await p.goto(`http://localhost:4101/?shot=foredeck-entrance&q=${q}`);
  await p.waitForFunction(() => window.__game?.ready);
  const r = await p.evaluate(() => {
    const g = window.__game, L = g.ctx.look, cv = document.getElementById('view');
    cancelAnimationFrame(g.engine.raf);
    const c = document.createElement('canvas'); c.width = 211; c.height = 98;
    const x = c.getContext('2d', { willReadFrequently: true });
    const grab = () => { g.engine.step(0); x.drawImage(cv, 0, 0, 211, 98); return x.getImageData(0, 0, 211, 98).data; };
    const diff = (a, d) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - d[i]); return s / a.length; };
    const base = grab(), out = { repeat: diff(base, grab()) };
    const alt = { exposure: 1.6, contrast: 1.4, saturation: 0.2, shadowTint: 0x301010, highlightTint: 0x60a0ff, hazeColor: 0x806040, haze: 0.2, grain: 1, halation: 2, vignette: 1, sunAzimuth: 40, sunElevation: 20 };
    for (const k of Object.keys(L)) { const o = L[k]; L[k] = alt[k]; out[k] = diff(base, grab()); L[k] = o; }
    grab();
    const s = g.ctx.settings; const o = s.values.brightness; s.set('brightness', 1.4); out['settings.brightness'] = diff(base, grab()); s.set('brightness', o);
    out.restored = diff(base, grab());
    return { out, stats: g.stats(), unhandled: Object.keys(L).filter((k) => !(k in alt)) };
  });
  console.log(q, r.stats, r.unhandled);
  for (const [k, v] of Object.entries(r.out)) { const ok = k === 'repeat' || k === 'restored' ? v < 0.01 : v > 0.25; if (!ok) failed = true; console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${k.padEnd(20)} ${v.toFixed(3)}`); }
  await p.close();
}
await b.close();
process.exit(failed ? 1 : 0);
