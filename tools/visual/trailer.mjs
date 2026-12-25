/**
 * Films the trailer from the game itself, frame by frame, with a film camera: a 180-degree shutter, a lens with depth
 * of field, halation and grain, 2.39:1. The shots are in film/shots.mjs.
 * node tools/visual/trailer.mjs [--stills] [--only a,b] [--at 0.5,1.2] [--samples n] [--render width] [--msaa] [--port n] [--used] [--dist folder]
 *   frames go to shots/trailer/<shot>/; --stills (half size, five a shot) and --at (chosen seconds) to shots/trailer/stills/
 *   --used films only the frames the cut shows
 * node tools/visual/trailer.mjs --cut     joins them by trailer-cut.json to shots/trailer/last-light.mp4
 *   an entry: [shot, from, to, speed?], or a number of seconds of black.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { installDirector } from './film/camera.mjs';
import { finish } from './film/finish.mjs';
import { installLens, withoutMultisampling } from './film/lens.mjs';
import { SHOTS } from './film/shots.mjs';
import { createWords } from './film/words.mjs';
import { ROOT, bootGame, launchBrowser, startServer, watchErrors } from './server.mjs';

const has = (n) => process.argv.includes('--' + n), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FPS = 24, out = resolve(ROOT, 'shots/trailer'), stills = has('stills');
const W = stills ? 960 : 1920, H = stills ? 402 : 804;

/** The cut: take, from, to in seconds, and how fast. A bare number is black for that long. `cues`: when the score does what (see trailer-score.py). */
const { cut: CUT, cues } = JSON.parse(readFileSync(resolve(ROOT, 'tools/visual/trailer-cut.json')));
const frameOf = (from, speed, i) => Math.floor(from * FPS + i * speed + 1e-6), lengthOf = ([, from, to, speed = 1]) => Math.round(((to - from) * FPS) / speed);
const used = new Set(CUT.filter(Array.isArray).flatMap((c) => Array.from({ length: lengthOf(c) }, (_, i) => `${c[0]}/${frameOf(c[1], c[3] ?? 1, i)}`)));

if (has('cut')) {
  const black = join(out, 'black.jpg'), frames = [], hits = [];
  mkdirSync(out, { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: '#000' } }).jpeg().toFile(black);
  for (const c of CUT) {
    hits.push([frames.length / FPS, typeof c === 'number' ? 'black' : c[0]]);
    if (typeof c === 'number') { for (let i = 0; i < Math.round(c * FPS); i++) frames.push(black); continue; }
    const [id, from, , speed = 1] = c;
    for (let i = 0; i < lengthOf(c); i++) frames.push(join(out, id, `${String(frameOf(from, speed, i)).padStart(4, '0')}.jpg`));
  }
  const gone = frames.find((f) => !existsSync(f)); if (gone) throw new Error(`missing ${gone}`);
  const file = join(out, 'list.txt'), sound = join(out, 'score.wav');
  writeFileSync(file, frames.map((f) => `file '${f}'\nduration ${1 / FPS}`).join('\n'));
  writeFileSync(join(out, 'hits.json'), JSON.stringify({ length: frames.length / FPS, hits, cues }));
  const score = spawnSync('python3', [resolve(ROOT, 'tools/visual/trailer-score.py'), join(out, 'hits.json'), sound], { stdio: 'inherit' }); if (score.status) process.exit(score.status);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', file, '-i', sound, '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(out, 'last-light.mp4')], { stdio: 'inherit' });
  process.exit(r.status);
}

const samples = Number(arg('samples', stills ? 4 : 8));
// The picture is drawn at this width and scaled up to the frame.
const RW = Number(arg('render', stills ? W : 1440)), RH = Math.round((RW * H) / W);
const times = arg('at', '').split(',').filter(Boolean).map(Number);
const only = arg('only', '').split(',').filter(Boolean), todo = SHOTS.filter((s) => !only.length || only.includes(s.id));
const server = await startServer(resolve(ROOT, arg('dist', 'dist-link')), Number(arg('port', 4195)));
let browser;
try {
  browser = await launchBrowser();
  const words = await createWords(browser, resolve(ROOT, 'tools/visual/fonts'), W, H);
  for (const shot of todo) {
    const began = Date.now(), some = stills || times.length > 0, dir = join(out, some ? 'stills' : shot.id);
    if (!some) rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const page = await browser.newPage({ viewport: { width: RW, height: RH } }), watch = watchErrors(page);
    let pixels = null;
    await page.route('**/__frame', (r) => { pixels = r.request().postDataBuffer(); return r.fulfill({ status: 204 }); });
    if (!has('msaa')) await page.addInitScript(withoutMultisampling);
    await bootGame(page, watch, `${server.url}?menu=0&q=high`);
    await page.evaluate(installDirector, { s: shot, FPS, RW, RH });
    await page.evaluate(installLens);
    const total = Math.round(shot.sec * FPS);
    const want = new Set((times.length ? times.map((t) => Math.round(t * FPS)) : stills ? [0.15, 0.35, 0.55, 0.75, 0.95].map((k) => Math.round(k * total)) : Array.from({ length: total }, (_, i) => i)).filter((i) => i < total));
    if (has('used')) for (const i of [...want]) if (!used.has(`${shot.id}/${i}`)) want.delete(i);
    if (!want.size) { await page.close(); continue; }
    const last = Math.max(...want);
    let exposed = 0, developed = 0;
    const n = shot.samples && !has('samples') && !stills ? shot.samples : samples;
    for (let i = 0; i <= last; i++) {
      const draw = want.has(i), t0 = Date.now();
      await page.evaluate(([i, n, draw]) => window.__film.frame(i, n, draw), [i, n, draw]);
      if (watch.errors.length) throw new Error(watch.errors[0]);
      if (!draw) continue;
      const t1 = Date.now();
      const t = i / FPS, ramp = (a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
      const fade = 1 - Math.max(shot.fadeIn ? 1 - ramp(0, shot.fadeIn) : 0, shot.fadeOut ? ramp(shot.sec - shot.fadeOut, shot.sec - 0.15) : 0);
      const name = some ? `${shot.id}-${String(i).padStart(4, '0')}.jpg` : `${String(i).padStart(4, '0')}.jpg`;
      await finish(pixels, { rw: RW, rh: RH, W, H, overlay: await words.overlay(shot, t), fade, grain: shot.grain ?? 1, seed: i, file: join(dir, name) });
      exposed += (t1 - t0) / 1000; developed += (Date.now() - t1) / 1000;
    }
    console.log(`${shot.id}: ${want.size} of ${total} frames, ${((exposed + developed) / want.size).toFixed(1)} s a frame (${(exposed / want.size).toFixed(1)} exposing, ${(developed / want.size).toFixed(1)} finishing; ${n} samples at ${RW}x${RH}), ${((Date.now() - began) / 1000).toFixed(0)} s in all`);
    await page.close();
  }
  await words.close();
} finally {
  await browser?.close();
  await server.close();
}
