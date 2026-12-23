// Private helper of visual-artist. node tools/visual/artist-shots.mjs [--port 4101] [--scale 1] [--q medium] [--only a,b] [--out shots/artist] [--sheet]
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const port = arg('port', '4101'), out = arg('out', 'shots/artist'), q = arg('q', 'medium'), scale = Number(arg('scale', '1'));
const ALL = ['spawn', 'foredeck-entrance', 'foredeck-fight', 'dock-entrance', 'dock-fight', 'shore-entrance', 'shore-fight', 'extraction'];
const ids = arg('only', '') ? arg('only', '').split(',') : ALL;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: Number(arg('w', '844')), height: Number(arg('h', '390')) }, deviceScaleFactor: scale });
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(`[${m.type()}]`, m.text().slice(0, 1500)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.setDefaultTimeout(400000);
await page.goto(`http://localhost:${port}/?shot=${ids[0]}&q=${q}&touch=1`);
await page.waitForFunction(() => window.__game?.ready || window.__game?.error);
const err = await page.evaluate(() => window.__game.error);
if (err) { console.log('FAILED', err); process.exit(1); }
// Stop the loop: frames are stepped by hand, so slow software rendering stays idle in between.
await page.evaluate(() => { const e = window.__game.engine; cancelAnimationFrame(e.raf); });
// Free cameras: --cams "name:x,y,z:tx,ty,tz;..."
const cams = arg('cams', '');
if (cams) {
  await page.evaluate((c) => { for (const s of c.split(';')) { const [id, p, t] = s.split(':'); window.__game.ctx.level.heroViews.push({ id, title: id, subject: id, position: p.split(',').map(Number), target: t.split(',').map(Number) }); } }, cams);
  ids.splice(0, ids.length, ...cams.split(';').map((s) => s.split(':')[0]));
}
const extra = arg('eval', '');
if (extra) await page.evaluate(extra);
for (const id of ids) {
  const r = await page.evaluate((v) => {
    const g = window.__game; g.setView(v); g.engine.step(0); g.engine.step(0);
    cancelAnimationFrame(g.engine.raf);
    const cv = document.getElementById('view'), st = g.stats(), url = cv.toDataURL('image/png');
    // Measured without grain.
    const L = g.ctx.look, gr = L.grain; L.grain = 0; g.engine.step(0); const clean = cv.toDataURL('image/png'); L.grain = gr; g.engine.step(0);
    const c = g.ctx.camera, e = c.matrixWorld.elements, az = Math.atan2(e[8], e[10]) * 180 / Math.PI;
    return { ...st, url, clean, off: L.sunAzimuth - az };
  }, id);
  const png = Buffer.from(r.url.split(',')[1], 'base64');
  // What the player sees: canvas plus touch controls.
  await page.screenshot({ path: `${out}/${id}-ui.png` });
  const clean = Buffer.from(r.clean.split(',')[1], 'base64');
  await sharp(png).resize(844, 390, { fit: 'fill' }).png().toFile(`${out}/${id}.png`);
  await sharp(png).resize(160).png().toFile(`${out}/${id}-160.png`);
  await sharp(png).greyscale().resize(422).png().toFile(`${out}/${id}-grey.png`);
  await sharp(clean).resize(844, 390, { fit: 'fill' }).png().toFile(`${out}/${id}-clean.png`);
  const { data, info } = await sharp(clean).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let hx = 0, hy = 0, sat = 0, mauve = 0, cream = 0, n = data.length / 3;
  const where = new Float64Array(15), hist = new Uint32Array(256);
  let sum = 0;
  for (let i = 0; i < data.length; i += 3) {
    const M = Math.max(data[i], data[i + 1], data[i + 2]), m = Math.min(data[i], data[i + 1], data[i + 2]);
    const R = data[i], G = data[i + 1], B = data[i + 2], S = M ? (M - m) / M : 0;
    const lum = 0.299 * R + 0.587 * G + 0.114 * B; sum += lum; hist[Math.round(lum)]++;
    let h = M === m ? 0 : M === R ? ((G - B) / (M - m)) * 60 : M === G ? 120 + ((B - R) / (M - m)) * 60 : 240 + ((R - G) / (M - m)) * 60;
    if (h < 0) h += 360;
    if (M > 70 && S > 0.55) { sat++; hx += Math.cos(h * Math.PI / 180); hy += Math.sin(h * Math.PI / 180); const k = i / 3, x = k % info.width, y = Math.floor(k / info.width); where[Math.floor((y / info.height) * 3) * 5 + Math.floor((x / info.width) * 5)]++; }
    if (M > 45 && S > 0.06 && S <= 0.55 && (h > 235 || h < 14)) mauve++;
    if (M > 165 && S > 0.1 && S < 0.5 && h > 14 && h < 60) cream++;
  }
  const pct = (q) => { let c = 0, i = 0; while (i < 255 && (c += hist[i]) < q * n) i++; return i; };
  console.log(id.padEnd(18), `luma ${(sum / n).toFixed(0)} p2 ${pct(0.02)} p50 ${pct(0.5)} p98 ${pct(0.98)} | calls ${r.calls} tris ${r.triangles} programs ${r.programs} | sun off ${r.off.toFixed(0)} | mauve ${(100 * mauve / n).toFixed(1)} cream ${(100 * cream / n).toFixed(1)} loud ${(100 * sat / n).toFixed(1)}% hue ${(Math.atan2(hy, hx) * 180 / Math.PI).toFixed(1)} [${[0, 1, 2].map((y) => [...where.slice(y * 5, y * 5 + 5)].map((v) => (100 * v / n).toFixed(1)).join(' ')).join(' / ')}]`);
}
await browser.close();
// Contact sheets of whatever is on disk.
const sheet = async (suffix, w, h, name) => {
  const cells = [];
  for (let i = 0; i < ALL.length; i++) {
    try { cells.push({ input: await sharp(`${out}/${ALL[i]}${suffix}.png`).resize(w, h, { fit: 'fill' }).toBuffer(), left: (i % 2) * (w + 6), top: Math.floor(i / 2) * (h + 6) }); } catch { /* not rendered yet */ }
  }
  await sharp({ create: { width: w * 2 + 6, height: h * 4 + 18, channels: 3, background: '#000' } }).composite(cells).png().toFile(`${out}/${name}.png`);
};
await sheet('-ui', 844, 390, 'sheet');
await sheet('-160', 160, 74, 'sheet-160');
await sheet('-grey', 422, 195, 'sheet-grey');
