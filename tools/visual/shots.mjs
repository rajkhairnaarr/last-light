/**
 * npm run shots -- [--out shots/<label>] [--views a,b] [--port 4104] [--q high]
 *                  [--dpr 2] [--compare shots/<old>] [--no-build] [--dist dist]
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import sharp from 'sharp';
import { analyseImage, flagsFor, imageDiff, LIMITS } from './analyse.mjs';
import { bootGame, buildProject, DEFAULT_PORT, launchBrowser, parseArgs, ROOT, startServer, watchErrors } from './server.mjs';
import { makeSheets } from './sheet.mjs';

const args = parseArgs(process.argv.slice(2), {
  out: 'shots/latest', views: '', port: DEFAULT_PORT, q: 'high', dpr: 2, compare: '', dist: 'dist', 'no-build': false,
});
const out = resolve(ROOT, args.out);
const old = args.compare ? resolve(ROOT, args.compare) : null;
if (old === out) throw new Error('--compare must differ from --out, or the old shots get overwritten');
if (old && !existsSync(old)) throw new Error(`--compare folder not found: ${old}`);
const SLOW = 600_000; // software rendering on a shared machine
const KEY_NOTE = 'warmSide is where warm colour sits, not where the light comes from: judge the key by eye.';

/** Same random numbers every run, default settings, no fps readout (it would be emulated anyway). */
function pinPage() {
  let seed = 0x9e3779b9;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  try { localStorage.setItem('last-light:settings:v1', JSON.stringify({ showFps: false })); } catch { /* fine */ }
}

const frames = (page, n) => page.evaluate((count) => new Promise((done) => {
  const next = (left) => (left ? requestAnimationFrame(() => next(left - 1)) : done());
  next(count);
}), n);

if (!args['no-build']) buildProject();
await mkdir(out, { recursive: true });
const server = await startServer(resolve(ROOT, args.dist), args.port);
let browser;
let errors = [];
let failure = null;
const results = [];
try {
  browser = await launchBrowser();
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: args.dpr, hasTouch: true, isMobile: true,
    serviceWorkers: 'block',
  });
  await context.addInitScript(pinPage);
  const page = await context.newPage();
  page.setDefaultTimeout(SLOW);
  const watch = watchErrors(page);
  errors = watch.errors;
  let pending = 0, quietSince = Date.now();
  page.on('request', () => { pending++; });
  const settle = () => { pending--; quietSince = Date.now(); };
  page.on('requestfinished', settle);
  page.on('requestfailed', settle);

  const wanted = args.views.split(',').filter(Boolean);
  // Any non-empty ?shot freezes the game; the real view is set below with setView.
  await bootGame(page, watch, `${server.url}?shot=${encodeURIComponent(wanted[0] ?? 'first')}&q=${args.q}`, SLOW);
  // Let streamed assets arrive so the first view matches the last.
  const giveUp = Date.now() + 120_000;
  while (pending > 0 || Date.now() - quietSince < 1000) {
    if (Date.now() > giveUp) throw new Error(`${pending} request(s) still loading after 120 s`);
    await page.waitForTimeout(200);
  }

  const all = await page.evaluate(() => window.__game.ctx.level.heroViews.map(
    ({ id, title, subject }) => ({ id, title, subject })));
  const unknown = wanted.filter((id) => !all.some((v) => v.id === id));
  if (unknown.length) throw new Error(`Unknown view ${unknown.join(', ')}. Known: ${all.map((v) => v.id).join(', ')}`);
  const views = wanted.length ? all.filter((v) => wanted.includes(v.id)) : all;

  const hideUi = await page.addStyleTag({ content: '#ui{visibility:hidden!important}' });
  const setUiHidden = (hidden) => hideUi.evaluate((el, h) => { el.disabled = !h; }, hidden);

  for (const view of views) {
    const started = Date.now();
    await page.evaluate((id) => window.__game.setView(id), view.id);
    await frames(page, 3);
    const stats = await page.evaluate(() => window.__game.stats());
    const clean = join(out, `${view.id}.png`);
    await setUiHidden(true);
    await page.screenshot({ path: clean, timeout: SLOW });
    await setUiHidden(false);
    await page.screenshot({ path: join(out, `${view.id}.hud.png`), timeout: SLOW });
    await sharp(clean).resize({ width: 160 }).png().toFile(join(out, `${view.id}.160.png`));
    await sharp(clean).greyscale().png().toFile(join(out, `${view.id}.grey.png`));
    const metrics = await analyseImage(clean);
    const result = { ...view, metrics, stats, flags: flagsFor(metrics, stats) };
    if (old && existsSync(join(old, `${view.id}.png`))) result.diff = await imageDiff(join(old, `${view.id}.png`), clean);
    results.push(result);
    console.log(`  ${view.id} (${((Date.now() - started) / 1000).toFixed(1)} s)`);
  }

  await writeFile(join(out, 'report.json'), JSON.stringify({
    note: `Metrics are hints for a human eye, not a pass or fail. ${KEY_NOTE}`,
    quality: args.q, dpr: args.dpr, viewport: [844, 390], limits: LIMITS,
    errors, views: results,
  }, null, 2));
  await makeSheets(out, views, old);
} catch (e) {
  failure = e;
} finally {
  await browser?.close();
  await server.close();
}
if (failure) {
  console.error(`\nshots FAILED: ${failure.message}`);
  if (errors.length) console.error(`\n${errors.length} error(s):\n${errors.join('\n')}`);
  process.exit(1);
}

const pct = (v) => `${(v * 100).toFixed(1)}%`;
console.log('\nMetrics are hints for a human eye, not a pass or fail.');
console.log(`${KEY_NOTE}\n`);
console.table(Object.fromEntries(results.map((r) => [r.id, {
  loud: pct(r.metrics.loud.loudShare), strong: pct(r.metrics.loud.strongShare),
  black: pct(r.metrics.dark.blackShare), shadowDetail: r.metrics.dark.darkContrast ?? '-',
  'fg/mid/bg': [r.metrics.depth.foreground, r.metrics.depth.midground, r.metrics.depth.background].map(Math.round).join('/'),
  warmSide: r.metrics.key.side, edges: pct(r.metrics.clutter.edgeShare),
  calls: r.stats.calls, tris: r.stats.triangles,
}])));
for (const r of results) if (r.flags.length) console.log(`${r.id}: ${r.flags.join(' · ')}`);
if (old) {
  console.log(`\nAgainst ${relative(ROOT, old)} (pixels differing by more than 8 levels):`);
  for (const r of results) {
    if (!r.diff) { console.log(`  ${r.id}: no comparable shot`); continue; }
    let before = '';
    try {
      const prev = JSON.parse(await readFile(join(old, 'report.json'), 'utf8')).views.find((v) => v.id === r.id);
      if (prev) before = `, loud ${pct(prev.metrics.loud.loudShare)} -> ${pct(r.metrics.loud.loudShare)}`;
    } catch { /* the old folder may hold only images */ }
    console.log(`  ${r.id}: ${pct(r.diff.changedShare)} changed, mean ${r.diff.meanDiff}${before}`);
  }
}
console.log(`\nWritten to ${out}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n${errors.join('\n')}`);
  process.exitCode = 1;
}
