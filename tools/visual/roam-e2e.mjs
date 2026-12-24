/**
 * Free roam in the built game on a phone-sized touch page: title, a minute of flying, walking and
 * cutting down robots, pause, quit, Continue. A bot uses the controls a person has (stick, jump, crouch, attack);
 * it knows where the robots are. Drawing is off except for pictures, and time is stepped by hand.
 *   node tools/visual/roam-e2e.mjs [--port 4196] [--dir dist-link] [--shots shots/roam]
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, parseArgs, startServer, watchErrors } from './server.mjs';

const args = parseArgs(process.argv.slice(2), { dir: 'dist-link', shots: 'shots/roam', port: 4196 });
const out = resolve(ROOT, args.shots);
mkdirSync(out, { recursive: true });
const SAVE = { version: 1, checkpoint: 2, runTime: 111, runKills: 15, bestTime: 500, totalKills: 40, completions: 1 };
const server = await startServer(resolve(ROOT, args.dir), args.port);
const browser = await launchBrowser();
const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
await context.addInitScript((save) => {
  Element.prototype.requestFullscreen = () => Promise.resolve();
  localStorage.setItem('last-light:save:v1', JSON.stringify(save));
}, SAVE);
const page = await context.newPage();
page.setDefaultTimeout(180_000);
const watch = watchErrors(page);
let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  (${detail})` : ''}`);
};

try {
  await bootGame(page, watch, `${server.url}?touch=1&q=medium`);
  await page.evaluate(() => {
    const { ctx, engine } = window.__game;
    const real = ctx.pipeline.render.bind(ctx.pipeline);
    window.__stop = () => { cancelAnimationFrame(engine.raf); ctx.pipeline.render = () => {}; };
    window.__draw = () => { ctx.pipeline.render = real; engine.step(1 / 60); engine.step(1 / 60); ctx.pipeline.render = () => {}; };
    const bot = (window.__bot = { on: false, fire: false, tap: false, jump: false, crouch: false, swings: 0, charges: 0, airSwung: false, calmAfterSwing: null, downed: 0, arrived: 0, ids: new Set(), mostAlive: 0, flown: 0, walked: 0, hurt: 0, text: new Set(), minNew: 1e9 });
    const held = ctx.input.held.bind(ctx.input), consume = ctx.input.consume.bind(ctx.input);
    ctx.input.held = (a) => (bot.on && a in bot ? bot[a] : held(a));
    let jumpWas = false;
    ctx.input.consume = (a) => {
      if (!bot.on) return consume(a);
      if (a === 'fire') { const t = bot.tap; bot.tap = false; return t; }
      if (a === 'jump') { const press = bot.jump && !jumpWas; jumpWas = bot.jump; return press; }
      return consume(a);
    };
    ctx.events.on('sword:swing', (e) => { bot.swings++; if (e.charge) bot.charges++; });
    ctx.events.on('enemy:hit', (e) => { if (e.killed) bot.downed++; });
    ctx.events.on('player:damage', () => bot.hurt++);
    const V = ctx.player.position.constructor, d = new V();
    const sees = (a, b) => ctx.collision.lineOfSight(a, b);
    const face = (to) => {
      d.subVectors(to, ctx.player.eye);
      ctx.player.yaw = Math.atan2(-d.x, -d.z);
      ctx.player.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
    };
    const last = new V();
    let t = 0, tapAt = 0, stuckAt = 0, shake = -9;
    function think() {
      const p = ctx.player;
      bot.tap = bot.jump = bot.crouch = false;
      if (p.charging) { ctx.input.move.set(0, 0); return; }
      // First a look round from the air, then down to the deck for a stroll.
      if (t < 8) {
        p.yaw = 0.2 + Math.sin(t * 0.5) * 0.5; p.pitch = -0.2; ctx.input.move.set(0, t > 3 ? 0.5 : 0);
        // One swing at the empty sky, which must not provoke anybody.
        if (t > 2 && !bot.airSwung) { p.pitch = 0.9; bot.tap = bot.airSwung = true; }
        else if (bot.airSwung && bot.calmAfterSwing === null && t > 3) bot.calmAfterSwing = ctx.enemies.world.provokedAt < 0;
        return;
      }
      // And down once more later: a charge can leave the player in flight, and a person would land.
      if (t < 16 || (t > 34 && t < 46)) {
        p.pitch = -0.15;
        p.yaw = t < 12 ? 0 : (t - 12) * 1.5;
        bot.crouch = !p.grounded;
        ctx.input.move.set(0, p.grounded ? 0.8 : 0);
        return;
      }
      let best = null, rank = 1e9;
      for (const e of ctx.enemies.targets) if (e.alive) {
        const far = e.chest.distanceTo(p.eye), open = far < 44 && sees(p.eye, e.chest);
        if (far + (open ? 0 : 1000) < rank) { rank = far + (open ? 0 : 1000); best = { e, far, open }; }
      }
      if (!best) { ctx.input.move.set(0, 0); return; }
      if (best.open) {
        face(best.e.chest);
        // A stroll between cuts: a few seconds to look around after each.
        if (t >= tapAt) { bot.tap = true; tapAt = t + 2.5; }
        ctx.input.move.set(Math.floor(t / 1.6) % 2 ? 0.8 : -0.8, best.far > 25 ? 0.6 : 0);
        return;
      }
      // Out of sight: fly over to it.
      if (t - stuckAt > 3) { if (p.position.distanceTo(last) < 1) shake = t; last.copy(p.position); stuckAt = t; }
      const at = best.e.chest, flat = Math.hypot(at.x - p.eye.x, at.z - p.eye.z);
      face(at);
      p.pitch = 0;
      const height = Math.min(50, at.y + (flat > 12 ? 16 : 7));
      bot.jump = p.eye.y < height && !(p.grounded && Math.floor(t * 4) % 3 === 0);
      bot.crouch = p.eye.y > height + 3;
      ctx.input.move.set(t - shake < 1.2 ? 1 : 0, t - shake < 1.2 ? -0.6 : Math.min(1, Math.max(0, flat - 7) / 8));
    }
    window.__run = (seconds) => {
      const dt = 1 / 15;
      for (let n = 0; n < seconds * 15; n++) {
        if (bot.on) think();
        engine.step(dt);
        t += dt;
        const p = ctx.player;
        if (p.flying) bot.flown += dt;
        else if (p.grounded && Math.hypot(p.velocity.x, p.velocity.z) > 1) bot.walked += dt;
        const live = ctx.enemies.debug().filter((a) => a.alive);
        bot.mostAlive = Math.max(bot.mostAlive, live.length);
        for (const a of live) if (!bot.ids.has(a.id)) {
          if (bot.ids.size >= 4) { bot.arrived++; bot.minNew = Math.min(bot.minNew, Math.hypot(a.x - p.position.x, a.y - p.position.y, a.z - p.position.z)); }
          bot.ids.add(a.id);
        }
        for (const s of ['.hud-wave', '.hud-marker', '.hud-note.on', '.hud-got.on']) {
          const el = document.querySelector(s);
          if (el?.checkVisibility({ visibilityProperty: true }) && (s === '.hud-marker' || el.textContent.trim())) bot.text.add(`${s}: ${el.textContent.trim()}`);
        }
      }
    };
  });
  const picture = async (name) => {
    await page.evaluate(() => window.__draw());
    await page.screenshot({ path: join(out, `${name}.png`) });
  };
  const state = () => page.evaluate(() => {
    const g = window.__game.ctx;
    return { phase: g.state.phase, paused: g.state.paused, roam: g.run.roam, stage: g.run.stage, health: g.player.health, save: { ...g.save.data }, stored: localStorage.getItem('last-light:save:v1') };
  });
  const buttons = () => page.evaluate(() => [...document.querySelectorAll('.menu-title button')].filter((b) => b.checkVisibility()).map((b) => {
    const r = b.getBoundingClientRect();
    return { label: b.textContent, top: r.top, bottom: r.bottom };
  }));

  await page.waitForTimeout(1500);
  await page.screenshot({ path: join(out, '0-title.png') });
  const list = await buttons();
  const heading = await page.evaluate(() => document.querySelector('.menu-title h1').getBoundingClientRect().top);
  check(list.map((b) => b.label).join('|') === 'Continue|Play|Free roam|Settings|Credits', 'title has five buttons, Free roam after Play', list.map((b) => b.label).join('|'));
  check(heading >= 0 && list.every((b) => b.top >= 0 && b.bottom <= 390), 'they all fit at 844x390', `heading ${Math.round(heading)}, lowest ${Math.round(Math.max(...list.map((b) => b.bottom)))}`);

  await page.getByRole('button', { name: 'Free roam' }).tap();
  await page.evaluate(() => { window.__stop(); window.__bot.on = true; });
  let s = await state();
  check(s.phase === 'playing' && s.roam && s.stage === 'roam', 'starts at once, no question', `${s.phase} ${s.stage}`);
  await page.evaluate(() => window.__run(3));
  await picture('1-start');
  await page.evaluate(() => window.__run(12));
  await picture('2-on-foot');
  for (let i = 0; i < 9; i++) {
    await page.evaluate(() => window.__run(5));
    if (i === 1 || i === 4 || i === 8) await picture(`${i === 1 ? 3 : i === 4 ? 4 : 5}-shooting`);
  }
  const b = await page.evaluate(() => { const { ids, text, ...rest } = window.__bot; return { ...rest, text: [...text], alive: window.__game.ctx.enemies.aliveCount }; });
  console.log(`     60 s: flew ${b.flown.toFixed(0)} s, walked ${b.walked.toFixed(0)} s, ${b.swings} swings, ${b.charges} charges, ${b.downed} destroyed, ${b.arrived} replacements, ${b.alive} standing`);
  check(b.flown > 5 && b.walked > 2, 'flew and walked');
  check(b.downed > 0 && b.arrived > 0, 'robots fall and are replaced');
  check(b.mostAlive === 4, 'never more than four', String(b.mostAlive));
  check(b.arrived === 0 || b.minNew >= 14, 'replacements arrive far off', `nearest ${b.minNew.toFixed(1)} m`);
  check(b.calmAfterSwing === true, 'a swing at nothing provokes nobody');
  check(b.charges > 0, 'charged at robots', String(b.charges));
  check(await page.evaluate(() => window.__game.ctx.weapons.blade && !document.querySelector('.hud-ammo, .ctl-aim, .ctl-reload, .ctl-swap')), 'no ammunition, aim, reload or swap on screen');
  check(b.text.length === 0, 'no wave line, message or marker', b.text.join('; '));
  s = await state();
  check(s.health === 100 && b.hurt === 0, 'no damage');
  check(JSON.stringify(s.save) === JSON.stringify(SAVE), 'save untouched', s.stored);

  await page.evaluate(() => { window.__bot.on = false; });
  // The control layer takes the touch for its buttons, so tap the spot.
  const spot = await page.locator('.ctl-pause').boundingBox();
  await page.touchscreen.tap(spot.x + spot.width / 2, spot.y + spot.height / 2);
  await page.evaluate(() => window.__run(0.2));
  const paused = await page.evaluate(() => [...document.querySelectorAll('.menu-pause button')].filter((x) => x.checkVisibility()).map((x) => x.textContent));
  check(paused.join('|') === 'Resume|Settings|Quit to menu', 'pause has no Restart', paused.join('|'));
  await picture('6-pause');
  await page.getByRole('button', { name: 'Quit to menu' }).tap();
  const question = await page.locator('#menu-question').innerText();
  check(question === 'Quit to the menu?', 'quit says nothing about checkpoints', question);
  await page.getByRole('button', { name: 'Quit', exact: true }).tap();
  await page.evaluate(() => window.__run(1));
  s = await state();
  check(s.phase === 'menu' && !s.roam, 'back at the title', `${s.phase} ${s.stage}`);
  check((await buttons())[0]?.label === 'Continue', 'Continue is still there');
  await picture('7-title-again');
  await page.getByRole('button', { name: 'Continue' }).tap();
  await page.evaluate(() => window.__run(5));
  const run = await page.evaluate(() => { const r = window.__game.ctx.run; return { roam: r.roam, wave: r.wave, kills: r.kills, time: r.time, line: document.querySelector('.hud-wave').textContent }; });
  check(!run.roam && run.wave === 2 && run.kills === 15 && run.time >= 111, 'Continue resumes the saved run', JSON.stringify(run));
  check(JSON.stringify((await state()).save) === JSON.stringify(SAVE), 'save as it was');
  await picture('8-continued');
} catch (e) {
  check(false, 'run', e.stack ?? e.message);
}
check(watch.errors.length === 0, 'no console errors', watch.errors.join('; '));
console.log(failures ? `ROAM FAILED: ${failures}` : 'ROAM OK', 'pictures in', out);
await browser.close();
await server.close();
process.exit(failures ? 1 : 0);
