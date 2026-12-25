/**
 * Films the trailer from the game itself, frame by frame, so a slow machine still gives a smooth film.
 * node tools/visual/trailer.mjs [--stills] [--only a,b] [--port n]   frames go to shots/trailer/<shot>/
 * node tools/visual/trailer.mjs --cut                                joins them to shots/trailer/last-light.mp4
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, startServer, watchErrors } from './server.mjs';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const stills = process.argv.includes('--stills'), FPS = 24, W = stills ? 640 : 1280, H = stills ? 360 : 720, out = resolve(ROOT, 'shots/trailer');
/** Takes. cam and look: points the camera passes, smoothly. say: words, from, to. bolt: when, where. Without cam the take is seen through the player's eyes. */
const DECK = [[0.6, -20.5, 3.05], [-1.7, -22.6, 3.25], [2.9, -23.2, 2.9], [0.4, -26, 3.1]];
const SHOTS = [
  { id: 'city', sec: 3.4, fov: 38, bolt: [[0.9, 1.52, 0.3], [2.5, 1.36, 0.7]], say: ['THE WORLD ENDED', 1.0, 3.2], cam: [[-172, 9, -60], [-184, 11, -58]], look: [[-340, 48, -40], [-340, 52, -44]] },
  { id: 'machines', sec: 2.4, fov: 30, robots: DECK, cam: [[1.3, 4.4, -15.6], [1.0, 4.5, -17.4]], look: [[0.5, 4.75, -21], [0.5, 4.85, -21]] },
  { id: 'eyes', sec: 1.2, fov: 20, robots: DECK, cam: [[1.1, 4.85, -18.6], [1.0, 4.9, -19.1]], look: [[0.62, 4.92, -20.5], [0.62, 4.95, -20.5]] },
  { id: 'god', sec: 2.8, fov: 50, bolt: [[1.0, 1.15, 0.5]], cam: [[-78, 8, -76], [-82, 40, -86], [-86, 74, -92]], look: [[-216, 40, -140], [-218, 110, -140], [-222, 150, -136]] },
  { id: 'face', sec: 1.2, fov: 30, bolt: [[0.15, 1.2, 0.2]], cam: [[-118, 122, -88], [-126, 128, -92]], look: [[-216, 164, -142], [-216, 166, -142]] },
  { id: 'sword', sec: 2.2, eye: [-4, 26, -56], yaw: 1.12, pitch: 0.12, air: 1, swing: [0.3, 1.2], drift: [0, 0.5] },
  { id: 'deck', sec: 4, eye: [1, 13, 4], yaw: 0, pitch: -0.3, air: 1, robots: [[0.6, -14, 3.1], [-2.2, -19, 3.1], [2.8, -20, 3.1], [0, -26, 3.1], [2, -29, 3.1]], fight: 0.3 },
  { id: 'shore', sec: 3.4, eye: [22, 13, -14], yaw: 0, pitch: -0.4, air: 1, robots: [[23, -30, 0.2], [26, -36, 0], [21.5, -40, 0], [27, -45, 0]], fight: 0.3 },
  { id: 'fire', sec: 3.6, eye: [1.6, 5.2, -14.5], yaw: 0, pitch: 0.02, air: 1, robots: [[0.6, -21, 3.1], [-1.8, -23, 3.1], [2.8, -24, 3.1], [0.2, -27, 3.1], [-2, -29, 3.1]], shoot: 1 },
  { id: 'army', sec: 2.4, fov: 40, eye: [1, 5, 6], yaw: 0, air: 1, shoot: 1, robots: [[0.6, -26, 3.1], [-2.4, -27, 3.1], [2.8, -28, 3.1], [0.2, -30, 3.1], [-1.6, -31.5, 3.1], [1.8, -32, 3.1]], cam: [[1.4, 4.3, -15.7], [1.2, 4.3, -16.4]], look: [[0.4, 4.7, -24], [0.4, 4.7, -24]] },
  { id: 'skim', sec: 2.4, eye: [-6, 3.6, -52], yaw: 0.3, pitch: 0, air: 1, fly: [[0, 0], [1.4, 0.12], [3.6, 0.62]], drift: [0, 1] },
  { id: 'ring', sec: 1.4, fov: 56, cam: [[-26.6, 26.4, -70.6], [-34, 27.4, -81.6]], look: [[-35, 27.6, -84], [-37, 28, -87]] },
  { id: 'fingers', sec: 1.8, fov: 66, cam: [[-16, 22, -86], [-23, 38, -106], [-37, 56, -120]], look: [[-20, 40, -127], [-24, 48, -134], [-110, 60, -150]] },
  { id: 'hand', sec: 3.4, fov: 46, say: ['ONE LIGHT LEFT', 1.0, 3.3], cam: [[-13, 7, -66], [-14, 9, -71]], look: [[-19, 44, -127], [-20, 46, -127]] },
  { id: 'title', sec: 4.4, title: [0, 5], bolt: [[0.05, 1.25, 0.6]], fadeOut: 1.0, fov: 54, cam: [[-74, 40, -94], [-78, 42, -95]], look: [[-216, 78, -120], [-216, 80, -120]] },
];
/** The cut: take, from, to in seconds. A bare number is black for that long. */
const CUT = JSON.parse(readFileSync(resolve(ROOT, "tools/visual/trailer-cut.json")));
if (process.argv.includes('--cut')) {
  const black = join(out, 'black.jpg'), frames = [], hits = [];
  spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `color=black:s=${W}x${H}`, '-frames:v', '1', black]);
  for (const c of CUT) {
    hits.push([frames.length / FPS, typeof c === 'number' ? 'black' : c[0]]);
    if (typeof c === 'number') for (let i = 0; i < Math.round(c * FPS); i++) frames.push(black);
    else for (let i = Math.round(c[1] * FPS); i < Math.round(c[2] * FPS); i++) frames.push(join(out, c[0], `${String(i).padStart(4, '0')}.jpg`));
  }
  const gone = frames.find((f) => !existsSync(f)); if (gone) throw new Error(`missing ${gone}`);
  const file = join(out, 'list.txt'), sound = join(out, 'score.wav');
  writeFileSync(file, frames.map((f) => `file '${f}'\nduration ${1 / FPS}`).join('\n'));
  writeFileSync(join(out, 'hits.json'), JSON.stringify({ length: frames.length / FPS, hits }));
  const score = spawnSync('python3', [resolve(ROOT, 'tools/visual/trailer-score.py'), join(out, 'hits.json'), sound], { stdio: 'inherit' }); if (score.status) process.exit(score.status);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', file, '-i', sound, '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(out, 'last-light.mp4')], { stdio: 'inherit' });
  process.exit(r.status);
}
const only = arg('only', '').split(',').filter(Boolean), todo = SHOTS.filter((s) => !only.length || only.includes(s.id));
const server = await startServer(resolve(ROOT, 'dist-link'), Number(arg('port', 4195))), browser = await launchBrowser();
for (const shot of todo) {
  const began = Date.now(), dir = join(out, stills ? 'stills' : shot.id); if (!stills) rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: W, height: H } }), watch = watchErrors(page);
  await bootGame(page, watch, `${server.url}?menu=0&q=high`);
  await page.evaluate((s) => {
    const { ctx, engine } = window.__game, p = ctx.player, V = p.position.constructor, dt = 1 / 24;
    cancelAnimationFrame(engine.raf);
    ctx.quality.pixelScale = 1; engine.resize();
    document.head.insertAdjacentHTML('beforeend', `<style>#ui{display:none!important}
      #film{position:fixed;inset:0;z-index:99;pointer-events:none;color:#fff;font-family:Inter,sans-serif;text-align:center}
      #film i{position:absolute;inset:0;background:#000;opacity:0}#film p{position:absolute;left:0;right:0;bottom:0;margin:0;padding:9% 0 6%;background:linear-gradient(transparent,#000c);font-weight:300;font-size:3.6vw;letter-spacing:.32em;text-indent:.32em;text-shadow:0 0 1.2vw #000c,0 .1vw .4vw #000a;opacity:0}
      #film h1{position:absolute;left:0;right:0;top:34%;margin:0;font-weight:200;font-size:10.5vw;letter-spacing:.2em;text-indent:.2em;text-shadow:0 0 3vw #0009;opacity:0}#film h2{position:absolute;left:0;right:0;top:60%;margin:0;font-weight:300;font-size:2.1vw;letter-spacing:.04em;text-shadow:0 0 1vw #000c;opacity:0}</style>`);
    document.body.insertAdjacentHTML('beforeend', '<div id="film"><h1>LAST LIGHT</h1><h2>Play free in your browser</h2><p></p><i></i></div>');
    const [h1, h2, words, black] = ['h1', 'h2', 'p', 'i'].map((q) => document.querySelector('#film ' + q));
    const real = ctx.pipeline.render.bind(ctx.pipeline), none = () => {};
    ctx.pipeline.render = none; ctx.enemies.clear(); ctx.run.stage = 'idle';
    const w = ctx.enemies.world; if (!w.nav.ready) w.nav.build();
    const eye = s.eye ?? [2.9, 4.85, 28.6], place = () => { p.teleport(new V(eye[0], eye[1] - 1.65, eye[2]), s.yaw ?? 0, s.pitch ?? 0); if (s.air) p.soar(); };
    place();
    for (let i = 0; i < 40; i++) engine.step(1 / 30);
    place();
    const bots = [];
    for (const [x, z, yaw] of s.robots ?? []) {
      const at = new V(x, 3.2, z), y = w.nav.nodeY(w.nav.nearest(at)), id = ctx.enemies.spawn({ position: new V(x, y, z), yaw, area: 'dock' }, { alerted: !!(s.fight || s.shoot) });
      const a = w.agents.find((o) => o.id === id); if (!a) continue;
      bots.push(a); a.pose.position.set(x, y, z); a.pose.yaw = yaw; a.pose.aim = 1; a.pose.run = 0;
      const c = Math.cos(yaw), n = Math.sin(yaw);
      a.pose.feet[0].set(x - c * 0.15 - n * 0.18, y, z + n * 0.15 - c * 0.18); a.pose.feet[1].set(x + c * 0.15 + n * 0.18, y, z - n * 0.15 + c * 0.18);
      if (!s.fight && !s.shoot) a.thinkAt = 1e9; else if (s.shoot) a.thinkAt = 0;
    }
    if (s.leave) { ctx.enemies.clear(); ctx.state.setPhase('extraction'); for (let i = 0; i < s.leave * 30; i++) engine.step(1 / 30); }
    const bolts = [...(s.bolt ?? [])];
    let tap = false, next = 0.35, t = 0; const swings = [...(s.swing ?? [])], held = ctx.input.held.bind(ctx.input), consume = ctx.input.consume.bind(ctx.input);
    ctx.input.held = (a) => (a === 'fire' ? false : held(a)); ctx.input.consume = (a) => { if (a === 'fire') { const f = tap; tap = false; return f; } return consume(a); };
    const curve = (pts, k) => { const n = pts.length - 1, u = Math.min(k * n, n - 1e-4), i = Math.floor(u), f = u - i, g = (j) => pts[Math.max(0, Math.min(n, j))]; return [0, 1, 2].map((c) => { const [a, b, d, e] = [g(i - 1)[c], g(i)[c], g(i + 1)[c], g(i + 2)[c]]; return b + 0.5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }); };
    const ramp = (x, a, b) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
    const during = (x, a, b, f = 0.55) => ramp(x, a, a + f) * (1 - ramp(x, b - f, b));
    window.__film = (show) => {
      ctx.input.move.set(0, 0);
      if (s.drift) ctx.input.move.set(s.drift[0], s.drift[1]);
      if (s.fly) { ctx.input.sprint = true; const i = s.fly.findIndex((q) => q[0] > t), a = s.fly[Math.max(0, (i < 0 ? s.fly.length : i) - 1)], b = s.fly[i < 0 ? s.fly.length - 1 : i]; p.yaw = s.yaw + a[1] + (b[1] - a[1]) * ramp(t, a[0], b[0] + 1e-3); p.pitch = 0.04 + 0.16 * ramp(t, 1.4, 3.4); }
      if (s.fight && t >= next && !p.charging) { tap = true; next = t + s.fight; }
      if (swings.length && t >= swings[0]) { swings.shift(); tap = true; }
      p.health = 100; ctx.run.stage = 'idle';
      const sword = ctx.scene.getObjectByName('sword-view');
      ctx.pipeline.render = show ? (d) => {
        if (s.cam) {
          const k = Math.min(1, t / s.sec), c = ctx.camera; c.position.set(...curve(s.cam, k)); c.up.set(0, 1, 0); c.lookAt(...curve(s.look, k)); c.fov = s.fov; c.updateProjectionMatrix(); c.updateMatrixWorld(); if (sword) sword.visible = false;
        }
        real(d);
      } : none;
      while (bolts.length && t >= bolts[0][0]) { const [, a, k] = bolts.shift(); ctx.scene.getObjectByName('apocalypse').userData.strike(a, k); }
      engine.step(dt);
      ctx.pipeline.render = none;
      if (s.say) { words.textContent = s.say[0]; words.style.opacity = during(t, s.say[1], s.say[2]); }
      if (s.title) { h1.style.opacity = 1; h1.style.transform = `scale(${1 + 0.25 * Math.exp(-t * 9) + 0.008 * t})`; h2.style.opacity = ramp(t, 1.2, 1.9); }
      black.style.opacity = Math.max(s.fadeIn ? 1 - ramp(t, 0, s.fadeIn) : 0, s.fadeOut ? ramp(t, s.sec - s.fadeOut, s.sec - 0.15) : 0);
      t += dt;
    };
    for (let i = 0; i < 3; i++) { window.__film(false); } t = 0;
  }, shot);
  const total = Math.round(shot.sec * FPS), want = new Set(stills ? [0.15, 0.35, 0.55, 0.75, 0.95].map((k) => Math.round(k * total)) : []);
  for (let i = 0; i < total; i++) {
    const show = !stills || want.has(i);
    await page.evaluate((v) => window.__film(v), show);
    if (show) await page.screenshot({ path: join(dir, stills ? `${shot.id}-${i.toString().padStart(3, '0')}.jpg` : `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 96 });
  }
  console.log(shot.id, total, 'frames', ((Date.now() - began) / 1000).toFixed(0), 's', watch.errors.length ? watch.errors : '');
  await page.close();
}
await browser.close(); await server.close();
