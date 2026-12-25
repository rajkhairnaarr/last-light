// Every screen and every way through the game in the built game, on a phone-sized touch page. Run `npm run build` first.
//   node tools/visual/flow-e2e.mjs [screenshot-dir]
// Rendering is off except for pictures, and time is stepped by hand: this machine has no GPU.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

const PORT = Number(process.env.PORT ?? 4193);
const out = process.argv[2] ?? 'shots/flow';
mkdirSync(out, { recursive: true });
/** Robots per wave, as in waveData.ts. */
const TOTALS = [14, 18, 22, 26, 32];
/** A notched phone held sideways. */
const NOTCH = { sal: 47, sar: 47, sab: 21, sat: 0 };

const server = await preview({ preview: { port: PORT, strictPort: true, host: '127.0.0.1' }, logLevel: 'warn' });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
let size = '';
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${size} ${label}${detail && !ok ? `  (${detail})` : ''}`);
};

async function run(width, height) {
  size = `${width}x${height}`;
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  // A fullscreen window cannot be resized, and rotating is part of the test.
  await context.addInitScript(() => { Element.prototype.requestFullscreen = () => Promise.resolve(); });
  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${m.text()} ${m.location().url}`));
  await page.goto(`http://127.0.0.1:${PORT}/`);
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 300000 });
  await page.evaluate(() => {
    const p = window.__game.ctx.pipeline;
    window.__render = p.render.bind(p);
    p.render = () => {};
  });

  const read = () => page.evaluate(() => {
    const g = window.__game.ctx;
    const shown = (s) => !!document.querySelector(s)?.checkVisibility({ visibilityProperty: true });
    return {
      phase: g.state.phase, paused: g.state.paused, screen: g.ui.dataset.screen ?? 'none',
      stage: g.run.stage, wave: g.run.wave, left: g.run.left, kills: g.run.kills, time: g.run.time, deaths: g.run.deaths,
      checkpoint: g.save.data.checkpoint, health: g.player.health, pos: g.player.position.toArray(),
      camera: g.camera.position.toArray(), perf: shown('.ll-perf'), pause: shown('.ctl-pause'), fire: shown('.ctl-fire'),
      note: shown('.hud-note') && document.querySelector('.hud-note').classList.contains('on') ? document.querySelector('.hud-note').innerText : '',
      rotate: shown('.ctl-rotate'),
    };
  });
  const step = (seconds) => page.evaluate((s) => { for (let i = 0; i < s * 60; i++) window.__game.engine.step(1 / 60); }, seconds);
  /** Steps until the phase is `phase`, at most `seconds`. */
  const until = (phase, seconds) => page.evaluate(([p, s]) => {
    for (let i = 0; i < s * 60 && window.__game.ctx.state.phase !== p; i++) window.__game.engine.step(1 / 60);
    return window.__game.ctx.state.phase === p;
  }, [phase, seconds]);
  async function shot(name) {
    await page.evaluate(() => { window.__game.ctx.pipeline.render = window.__render; });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/${size}-${name}.png`, timeout: 120000 });
    await page.evaluate(() => { window.__game.ctx.pipeline.render = () => {}; });
  }
  /** A real finger on the middle of an element. Fails if something else is on top of it. */
  async function tap(selector) {
    const el = page.locator(selector).first();
    // Screens fade in.
    await page.waitForTimeout(350);
    const b = await el.boundingBox();
    if (!b) throw new Error(`${selector} is not shown`);
    const on = await el.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return e === hit || e.contains(hit) || (e.matches('.ctl-btn') && hit?.matches('.ctl-root'));
    });
    if (!on) throw new Error(`${selector} is covered`);
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(150);
  }
  const hidden = (value) => page.evaluate((v) => {
    if (v) Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    else delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event(v ? 'blur' : 'focus'));
  }, value);
  async function rotate(portrait) {
    await page.setViewportSize(portrait ? { width: height, height: width } : { width, height });
    await page.waitForTimeout(500);
  }
  const notch = (on) => page.evaluate(([n, on]) => {
    for (const [k, v] of Object.entries(n)) {
      if (on) document.documentElement.style.setProperty(`--${k}`, `${v}px`);
      else document.documentElement.style.removeProperty(`--${k}`);
    }
    window.dispatchEvent(new Event('resize'));
  }, [NOTCH, on]);
  /** Leaves through the pause menu and comes back in with Continue, at the given checkpoint. */
  async function continueFrom(checkpoint) {
    await tap('.ctl-pause');
    await page.evaluate((c) => window.__game.ctx.save.update({ checkpoint: c, runTime: 100, runKills: 6 }), checkpoint);
    await tap('.menu-pause button:has-text("Quit")');
    await tap('.menu-confirm button.primary');
    const s = await read();
    check(s.screen === 'title' && !s.note && s.checkpoint === checkpoint, `checkpoint ${checkpoint}: Quit reaches a clean title and keeps it`, `${s.screen} "${s.note}" ${s.checkpoint}`);
    await tap('.menu-title button:has-text("Continue")');
    await step(0.2);
    return read();
  }
  async function dieAndReturn(label) {
    // Past the protection a fresh start gives.
    await step(2.5);
    const before = await read();
    await page.evaluate(() => { const g = window.__game.ctx; g.player.health = 1; g.player.hurt(1000, g.player.position.clone()); });
    await step(0.5);
    let s = await read();
    check(s.phase === 'dead' && /you fell/i.test(s.note), `${label}: death view with its words`, `${s.phase} "${s.note}"`);
    await tap('.ctl-pause');
    s = await read();
    await step(3);
    const frozen = await read();
    check(s.paused && frozen.paused && frozen.phase === 'dead' && frozen.screen === 'pause' && !frozen.note, `${label}: pause holds the death view`, `${frozen.phase} ${frozen.paused} ${frozen.screen}`);
    await tap('.menu-pause button:has-text("Resume")');
    check(await until('playing', 4), `${label}: comes back by itself`);
    s = await read();
    check(s.wave === before.wave && s.health === 100 && !/you fell/i.test(s.note), `${label}: same wave, full health, old words gone`, `wave ${s.wave} hp ${s.health} "${s.note}"`);
    return s;
  }
  /** Stands at the boat: the closing scene starts. */
  async function board() {
    await page.evaluate(() => {
      const g = window.__game.ctx;
      g.run.kills = 51;
      g.player.teleport(g.level.extraction.position, 0);
    });
    return until('extraction', 3);
  }

  /* ---------- Play, pause, restart ---------- */
  let s = await read();
  check(s.phase === 'menu' && s.screen === 'title' && !s.perf, 'title, with no frame-rate line');
  await shot('title');
  await tap('.menu-title button:has-text("Play")');
  s = await read();
  check(s.phase === 'playing' && !s.paused && s.screen === 'none' && s.fire && !s.perf, 'Play starts, controls up, no frame-rate line');
  await step(12);
  s = await read();
  check(s.stage === 'fight' && s.wave === 0, 'wave 1 begins', `${s.stage} ${s.wave}`);
  await tap('.ctl-pause');
  const paused = await read();
  await step(5);
  s = await read();
  check(s.paused && s.screen === 'pause' && s.time === paused.time && !s.fire, 'pause in a wave stops the clock');
  await shot('pause');
  await tap('.menu-pause button:has-text("Resume")');
  await step(0.5);
  s = await read();
  check(!s.paused && s.time > paused.time && s.stage === 'fight', 'Resume carries on');
  await page.evaluate(() => { window.__game.ctx.run.kills = 3; });
  await tap('.ctl-pause');
  await tap('.menu-pause button:has-text("Restart")');
  await tap('.menu-confirm button.primary');
  await step(0.2);
  s = await read();
  check(!s.paused && s.phase === 'playing' && s.wave === 0 && s.kills === 0 && s.time < 1 && s.stage === 'ready', 'Restart from the pause menu: wave 1, kills 0', JSON.stringify([s.phase, s.wave, s.kills, s.time, s.stage]));

  /* ---------- tab hidden, rotation in a wave ---------- */
  await step(9);
  await hidden(true);
  s = await read();
  check(s.paused && s.screen === 'pause', 'a hidden tab pauses');
  await hidden(false);
  s = await read();
  check(s.paused && s.screen === 'pause', 'and waits for a tap when shown again');
  await tap('.menu-pause button:has-text("Resume")');
  await rotate(true);
  s = await read();
  check(s.paused && s.rotate, 'portrait in a wave: rotate notice, paused');
  await rotate(false);
  s = await read();
  check(s.paused && !s.rotate && s.screen === 'pause', 'landscape again: pause menu');
  await tap('.menu-pause button:has-text("Resume")');
  check(!(await read()).paused, 'resumes after rotating');

  /* ---------- Continue ---------- */
  for (const [checkpoint, label] of [[1, 'wave 2'], [4, 'wave 5']]) {
    s = await continueFrom(checkpoint);
    check(s.phase === 'playing' && s.wave === checkpoint && s.stage === 'ready' && s.left === TOTALS[checkpoint] && s.kills === 6 && s.time >= 100 && s.time < 101,
      `Continue at ${label}`, JSON.stringify([s.phase, s.wave, s.stage, s.left, s.kills, s.time]));
    await step(4);
    s = await read();
    check(s.stage === 'fight' && s.wave === checkpoint && s.left === TOTALS[checkpoint], `${label} begins with its full count`, `${s.stage} ${s.left}`);
    s = await dieAndReturn(label);
    check(s.stage === 'ready' && s.left === TOTALS[checkpoint], `${label}: retried with the full count`, `${s.stage} ${s.left}`);
  }

  /* ---------- the boat stage ---------- */
  s = await continueFrom(5);
  check(s.stage === 'escape', 'Continue at the boat stage', s.stage);
  await step(0.5);
  const clear = await page.evaluate(() => {
    const range = document.createRange();
    const boxes = [...document.querySelectorAll('.hud-note h2, .hud-note p')].map((e) => { range.selectNodeContents(e); return range.getBoundingClientRect(); }).filter((r) => r.width);
    const parts = [...document.querySelectorAll('.hud-marker b, .hud-marker span, .hud-marker.off i')].map((e) => e.getBoundingClientRect());
    return {
      shown: !document.querySelector('.hud-marker').hidden,
      hit: parts.some((a) => boxes.some((b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top)),
    };
  });
  check(clear.shown && !clear.hit, 'the boat marker keeps out of the message', JSON.stringify(clear));
  await shot('boat-stage');
  await dieAndReturn('boat stage');
  const marker = () => page.$eval('.hud-marker', (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, e.hidden]; });
  const first = await marker();
  await step(0.3);
  const later = await marker();
  check(!first[2] && Math.hypot(first[0] - later[0], first[1] - later[1]) < 40, 'the marker is right in the first frame back', `${first} -> ${later}`);

  /* ---------- the closing scene ---------- */
  check(await board(), 'boarding starts the closing scene');
  await step(2);
  s = await read();
  check(!s.pause && !s.fire, 'no controls in the closing scene');
  check(/hand|letting go/i.test(s.note), 'the closing words show', `"${s.note}"`);
  await hidden(true);
  await hidden(false);
  s = await read();
  const held = s.camera;
  await step(3);
  s = await read();
  check(s.paused && s.screen === 'pause' && s.phase === 'extraction' && JSON.stringify(s.camera) === JSON.stringify(held), 'auto-pause holds the closing scene');
  await tap('.menu-pause button:has-text("Resume")');
  s = await read();
  check(!s.paused && s.phase === 'extraction', 'Resume carries on without skipping it', s.phase);
  await rotate(true);
  check((await read()).rotate && (await read()).paused, 'portrait in the closing scene pauses');
  await rotate(false);
  s = await read();
  check(!s.rotate && s.screen === 'pause' && s.phase === 'extraction', 'landscape again: pause menu');
  await tap('.menu-pause button:has-text("Resume")');
  await step(2);
  await shot('closing');
  await page.touchscreen.tap(width / 2, height / 2);
  await step(0.2);
  s = await read();
  check(s.phase === 'won' && !s.paused, 'a tap skips the closing scene', `${s.phase} ${s.paused}`);

  /* ---------- the win screen ---------- */
  await notch(true);
  await page.waitForTimeout(400);
  const bad = () => page.evaluate((n) => {
    const list = [];
    for (const e of document.querySelectorAll('.menu-won button, .menu-won h2, .menu-won p, .menu-won dt, .menu-won dd, .menu-won .menu-panel')) {
      const r = e.getBoundingClientRect();
      const small = e.matches('button') && (r.width < 47.5 || r.height < 47.5);
      if (!r.width || small || r.left < n.sal || r.right > innerWidth - n.sar || r.top < n.sat || r.bottom > innerHeight - n.sab || e.scrollWidth > e.clientWidth + 1 && !e.matches('dt, dd')) {
        list.push(`${e.tagName} ${e.textContent.slice(0, 20)} ${Math.round(r.left)},${Math.round(r.top)}..${Math.round(r.right)},${Math.round(r.bottom)}`);
      }
    }
    return list;
  }, NOTCH);
  let wrong = await bad();
  check(!wrong.length, 'win screen: nothing cut off or under a notch or home bar', wrong.join(' | '));
  check(/51/.test(await page.textContent('.menu-results')), 'win screen shows the kills');
  await shot('won');
  await rotate(true);
  await rotate(false);
  await hidden(true);
  await hidden(false);
  s = await read();
  check(s.screen === 'won' && !s.paused, 'rotating or leaving the tab keeps the results up', `${s.screen} ${s.paused}`);
  await notch(false);
  await tap('.menu-won button:has-text("Play again")');
  await step(0.2);
  s = await read();
  check(s.phase === 'playing' && s.wave === 0 && s.kills === 0 && s.stage === 'ready' && s.checkpoint === -1 && s.fire, 'Play again: wave 1, kills 0', JSON.stringify([s.phase, s.wave, s.kills, s.stage, s.checkpoint]));

  // Once more, watched to the end, then out by the other button.
  await continueFrom(5);
  await board();
  check(await until('won', 16), 'the closing scene ends by itself');
  await tap('.menu-won button:has-text("Main menu")');
  s = await read();
  check(s.screen === 'title' && s.phase === 'menu' && !s.note && !(await page.isVisible('.menu-title button:has-text("Continue")')), 'Main menu: title, nothing to continue', `${s.screen} "${s.note}"`);

  // A tap where the hidden pause button sits skips too, and does not pause.
  await tap('.menu-title button:has-text("Play")');
  const corner = await page.locator('.ctl-pause').boundingBox();
  await continueFrom(5);
  await board();
  await step(2);
  await page.touchscreen.tap(corner.x + corner.width / 2, corner.y + corner.height / 2);
  await step(0.2);
  s = await read();
  check(s.phase === 'won' && !s.paused, 'a tap in the pause corner skips rather than pauses', `${s.phase} ${s.paused}`);

  check(errors.length === 0, 'no console errors', errors.join(' | '));
  await context.close();
}

try {
  await run(750, 312);
  await run(844, 390);
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
  await server.close();
}
console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
