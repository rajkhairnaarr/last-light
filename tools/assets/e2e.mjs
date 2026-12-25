// node tools/assets/e2e.mjs [--no-build] [--shots <dir>]   (serves on port 4103)
// Loads generated fixtures in the real game: progress, fail state and Retry, KTX2 + GLB on screen,
// fps overlay, offline cache. Fixtures live in a temporary folder and are never shipped.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { build } from './build.mjs';
import { makeFixtures } from './fixtures/make.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const DIST = join(ROOT, 'dist');
const PORT = 4103;
const args = process.argv.slice(2);
const shotDir = args.includes('--shots') ? resolve(args[args.indexOf('--shots') + 1]) : null;
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.wasm': 'application/wasm',
};

if (!args.includes('--no-build')) execFileSync('npx', ['vite', 'build'], { cwd: ROOT, stdio: 'inherit' });

const tmp = await mkdtemp(join(tmpdir(), 'll-e2e-'));
await makeFixtures(join(tmp, 'src'));
const { entries } = await build({ src: join(tmp, 'src'), out: join(tmp, 'out'), creditsPath: join(tmp, 'CREDITS.md'), basis: null, log: () => {} });
const fixtures = new Set(['manifest.json', ...entries.map((e) => e.url)]);

let useFixtures = false;
let broken = null;
let hits = [];
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  hits.push(path);
  const name = path.startsWith('assets/') ? path.slice(7) : null;
  if (name && broken && name.startsWith(broken)) { res.writeHead(404).end(); return; }
  const file = useFixtures && name && fixtures.has(name) ? join(tmp, 'out', name) : join(DIST, path);
  try {
    const info = await stat(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'content-length': info.size });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok, fail) => server.once('error', fail).listen(PORT, '127.0.0.1', ok));

const base = `http://127.0.0.1:${PORT}/`;
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pageErrors = [];
const open = async (query = '', init) => {
  const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.setDefaultTimeout(180_000);
  page.on('pageerror', (e) => pageErrors.push(e.message));
  if (init) await page.addInitScript(init);
  await page.goto(base + query);
  return page;
};
const ready = (page) => page.waitForFunction(() => window.__game?.ready === true);
const step = (s) => console.log(`ok  ${s}`);

try {
  // 1. The shipped, empty manifest.
  let page = await open('?q=low');
  await ready(page);
  await page.evaluate(() => window.__game.ctx.settings.set('showFps', true)); // off by default
  await page.waitForFunction(() => /fps/.test(document.querySelector('.ll-perf')?.textContent ?? ''));
  assert.equal(await page.locator('.ll-loading').count(), 0);
  const overlay = await page.locator('.ll-perf').textContent();
  assert.match(overlay, /^\d+ fps · 1% \d+ · [\d.]+ ms · [\d.]+x low · [1-9]\d* dc · \d+k tri$/);
  await page.evaluate(() => window.__game.ctx.settings.set('showFps', false));
  assert.equal(await page.locator('.ll-perf').isVisible(), false);
  step(`empty manifest runs, overlay "${overlay}"`);
  await page.context().close();

  // 2. A missing file: fail state, then Retry.
  useFixtures = true;
  broken = 'fx_beep';
  hits = [];
  page = await open('?q=low');
  await page.locator('.ll-loading-retry').waitFor({ state: 'visible' });
  const message = await page.locator('.ll-loading-label').textContent();
  assert.match(message, /Could not download fx_beep\..*404/);
  assert.equal(hits.filter((h) => h.includes('fx_beep')).length, 3, 'two retries');
  if (shotDir) { await mkdir(shotDir, { recursive: true }); await page.screenshot({ path: join(shotDir, 'loading-fail.png') }); }
  step(`missing file shows: ${message}`);
  broken = null;
  await page.locator('.ll-loading-retry').click();
  await ready(page);
  step('Retry loads the game');

  // 3. KTX2 textures and the GLB, on screen.
  await page.waitForFunction(() => window.__game.ctx.assets.has('fx_orm'));
  const result = await page.evaluate(() => {
    const { ctx, engine } = window.__game;
    engine.frozen = true;
    const { renderer, assets } = ctx;
    // The game's pipeline encodes for the screen itself; this draws past it, so ask three to.
    renderer.outputColorSpace = 'srgb';
    const model = assets.model('fx_quad');
    let mesh;
    model.traverse((o) => { if (o.isMesh) mesh = o; });
    const gltfMap = mesh.material.map;
    const scene = new ctx.scene.constructor();
    const camera = ctx.camera.clone();
    camera.position.set(0, 0, 1.3);
    camera.rotation.set(0, 0, 0);
    camera.updateMatrixWorld(true);
    scene.add(model);
    const gl = renderer.getContext();
    const sample = (map) => {
      const m = mesh.material.clone();
      m.color.set(0, 0, 0);
      m.map = null;
      m.emissive.set(1, 1, 1);
      m.emissiveMap = map;
      m.toneMapped = false;
      mesh.material = m;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      const at = (fy) => { const p = new Uint8Array(4); gl.readPixels(w >> 1, Math.round(h * fy), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); return [...p]; };
      return { top: at(0.68), bottom: at(0.32) };
    };
    return {
      glb: sample(gltfMap),
      standalone: sample(assets.texture('fx_color')),
      compressed: [gltfMap, assets.texture('fx_color'), assets.texture('fx_normal'), assets.texture('fx_orm')].map((t) => !!t.isCompressedTexture),
      spaces: [assets.texture('fx_color').colorSpace, assets.texture('fx_normal').colorSpace],
      mips: assets.texture('fx_color').mipmaps.length,
      audio: assets.audio('fx_beep').byteLength,
      triangles: mesh.geometry.index.count / 3,
    };
  });
  const orange = ([r, g, b]) => r > 160 && g > 40 && g < 120 && b < 70;
  const teal = ([r, g, b]) => r < 80 && g > 90 && b > 100;
  assert.ok(orange(result.glb.top) && teal(result.glb.bottom), `GLB colours ${JSON.stringify(result.glb)}`);
  // Standalone textures use three's UV origin, the opposite of the glTF quad's.
  assert.ok(teal(result.standalone.top) && orange(result.standalone.bottom), `KTX2 colours ${JSON.stringify(result.standalone)}`);
  assert.deepEqual(result.compressed, [true, true, true, true]);
  assert.deepEqual(result.spaces, ['srgb', '']);
  assert.equal(result.mips, 7);
  assert.ok(result.audio > 1000);
  assert.ok(result.triangles <= 512 * 0.6, `simplify left ${result.triangles}`);
  step(`KTX2 and GLB render (${result.triangles} triangles after simplify)`);
  useFixtures = false;
  await page.context().close();

  // 4. A sandbox that forbids workers: a clear message, not a hang.
  useFixtures = true;
  page = await open('?q=low', () => { window.Worker = class { constructor() { throw new Error('blocked'); } }; });
  await page.locator('.ll-loading-retry').waitFor({ state: 'visible' });
  assert.match(await page.locator('.ll-loading-label').textContent(), /blob Web Worker is blocked/);
  step('blocked blob worker shows a clear error');
  useFixtures = false;
  await page.context().close();

  // 5. Auto quality: the setting overrides the tier live and the canvas backing follows.
  page = await open();
  await ready(page);
  const tiers = await page.evaluate(async () => {
    const { ctx } = window.__game;
    const events = [];
    ctx.events.on('quality', (e) => events.push({ ...e }));
    const read = () => ({ tier: ctx.quality.tier, auto: ctx.quality.auto, scale: ctx.quality.pixelScale, width: ctx.canvas.width, css: ctx.canvas.clientWidth });
    ctx.settings.set('quality', 'high');
    const high = read();
    ctx.settings.set('quality', 'auto');
    return { high, back: read(), events: events.map((e) => e.tier) };
  });
  assert.equal(tiers.high.tier, 'high');
  assert.equal(tiers.high.auto, true);
  assert.ok(tiers.high.scale >= 0.6 && Math.abs(tiers.high.width - tiers.high.css * tiers.high.scale) <= 1, JSON.stringify(tiers.high));
  assert.equal(tiers.high.css, 844);
  assert.equal(tiers.back.tier, 'low', 'SwiftShader is detected as low');
  assert.ok(tiers.events.includes('high') && tiers.events.includes('low'), String(tiers.events));
  step(`quality override: high ${tiers.high.scale}x, auto back to ${tiers.back.tier} ${tiers.back.scale}x`);
  await page.context().close();

  // 6. The service worker serves the shell offline.
  page = await open('?q=low');
  await ready(page);
  await page.evaluate(async () => {
    await navigator.serviceWorker.register('sw.js?v=e2e');
    const reg = await navigator.serviceWorker.ready;
    const urls = [location.href, ...performance.getEntriesByType('resource').map((r) => r.name)];
    reg.active.postMessage({ type: 'cache', urls });
  });
  await page.waitForFunction(async () => (await (await caches.open('last-light-e2e')).keys()).some((r) => /index-.*\.js$/.test(r.url)));
  await page.context().setOffline(true);
  await page.reload();
  await ready(page);
  step('service worker: game starts offline');
  await page.context().close();

  assert.deepEqual(pageErrors, []);
  console.log('asset e2e passed');
} finally {
  await browser.close();
  server.close();
  await rm(tmp, { recursive: true, force: true });
}
