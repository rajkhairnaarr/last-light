/**
 * Plays the whole game with a simple bot: menu, five waves, a death, the boat, the results, play again.
 * The simulation runs as fast as it can with drawing switched off; pictures are drawn on the way.
 *   node tools/visual/playthrough.mjs [--dir dist-link] [--shots shots/play] [--die] [--seconds 900]
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, parseArgs, startServer, watchErrors } from './server.mjs';

const args = parseArgs(process.argv.slice(2), { dir: 'dist-link', shots: 'shots/play', die: false, seconds: 700, q: 'medium', pictures: false });
const out = resolve(ROOT, args.shots);
mkdirSync(out, { recursive: true });
const server = await startServer(resolve(ROOT, args.dir), 4190);
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 750, height: 346 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const watch = watchErrors(page);
const log = (...a) => console.log(...a);
let bad = null;
try {
  await bootGame(page, watch, `${server.url}?touch=1&q=${args.q}`);
  await page.evaluate(() => {
    const { ctx, engine } = window.__game;
    const real = ctx.pipeline.render.bind(ctx.pipeline);
    const bot = (window.__bot = { fire: false, aim: false, jump: false, crouch: false, on: false, events: [], damage: 0, shots: 0 });
    window.__real = real;
    window.__stop = () => { cancelAnimationFrame(engine.raf); ctx.pipeline.render = () => {}; };
    window.__draw = () => { ctx.pipeline.render = real; engine.step(1 / 60); ctx.pipeline.render = () => {}; };
    const held = ctx.input.held.bind(ctx.input);
    ctx.input.held = (a) => (bot.on && a in bot ? bot[a] : held(a));
    const consume = ctx.input.consume.bind(ctx.input);
    // The pistol wants a press for every shot.
    ctx.input.consume = (a) => (bot.on && a === 'fire' ? bot.fire && Math.random() < 0.3 : consume(a));
    for (const e of ['wave', 'player:death', 'player:respawn', 'pickup', 'state']) ctx.events.on(e, (d) => bot.events.push([Math.round(ctx.run.time), e, JSON.stringify(d)]));
    ctx.events.on('player:damage', (d) => { bot.damage += d.amount; });
    ctx.events.on('weapon:fire', (d) => { if (d.byPlayer) bot.shots++; });
    const V = ctx.player.position.constructor, d = new V(), eye = new V();
    let t = 0, side = 1;
    window.__think = (dt) => {
      const p = ctx.player, run = ctx.run;
      t += dt;
      let best = null, near = 1e9;
      for (const e of ctx.enemies.targets) if (e.alive) {
        const far = e.chest.distanceTo(p.eye), sees = ctx.collision.lineOfSight(p.eye, e.chest);
        const score = far + (sees ? 0 : 60);
        if (score < near) { near = score; best = { e, far, sees }; }
      }
      const goal = run.stage === 'escape' ? ctx.level.extraction.position : best ? best.e.chest : run.area;
      if (Math.floor(t / 2.2) % 2) side = 1; else side = -1;
      const engage = best && best.sees && best.far < 38 && run.stage !== 'escape';
      d.subVectors(engage ? best.e.chest : goal, eye.copy(p.eye));
      if (engage) d.y -= 0.1;
      // About a degree of wobble: a person, not a machine.
      const wob = engage ? 0.012 : 0;
      p.yaw = Math.atan2(-d.x, -d.z) + Math.sin(t * 2.1) * wob;
      p.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)) + Math.sin(t * 2.9) * wob;
      bot.fire = !!engage && Math.sin(t * 5) > -0.6;
      bot.aim = !!engage && best.far > 14;
      const height = p.position.y - goal.y;
      const flat = Math.hypot(d.x, d.z);
      bot.jump = run.stage !== 'escape' ? height < 7 : flat > 8 && height < 6;
      bot.crouch = run.stage === 'escape' && flat < 6;
      ctx.input.move.set(engage ? side * 0.9 : 0, engage ? (best.far < 12 ? -0.5 : 0.1) : flat > 2 ? 1 : 0);
      // Low on ammunition: fetch some, as a player would.
      const box = ctx.weapons.list[0].reserve < 60 && ctx.scene.getObjectByName('pickups').children.slice(4).find((o) => o.visible);
      if (box && run.stage !== 'escape' && !engage) {
        d.subVectors(box.position, p.eye); p.yaw = Math.atan2(-d.x, -d.z); p.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
        ctx.input.move.set(0, 1); bot.jump = false; return;
      }
      if (run.stage !== 'escape' && !engage) p.pitch = Math.max(p.pitch, -0.35);
    };
    window.__run = (seconds) => {
      const dt = 1 / 15, end = performance.now() + 9000;
      let n = 0;
      while (n < seconds && performance.now() < end && ctx.state.phase !== 'won') {
        if (bot.on && ctx.state.phase === 'playing') window.__think(dt);
        engine.step(dt);
        n += dt;
      }
      const e = bot.events.splice(0), r = ctx.run;
      return { ran: n, phase: ctx.state.phase, stage: r.stage, wave: r.wave + 1, left: r.left, kills: r.kills, deaths: r.deaths, time: Math.round(r.time), hp: Math.round(ctx.player.health), dmg: bot.damage, shots: bot.shots, ammo: ctx.weapons.list.map((w) => w.magazine + w.reserve), at: ctx.player.position.toArray().map((v) => Math.round(v)), live: ctx.enemies.debug().filter((a) => a.alive).map((a) => `${a.state}@${a.x | 0},${a.y | 0},${a.z | 0}`), events: e };
    };
  });
  let shot = 0;
  const picture = async (name) => {
    if (!args.pictures) return;
    await page.evaluate(() => window.__draw());
    await page.screenshot({ path: join(out, `${String(shot++).padStart(2, '0')}-${name}.png`) });
  };
  await page.getByText('Play', { exact: true }).first().tap();
  await page.evaluate(() => { window.__stop(); window.__bot.on = true; });
  let played = 0, killed = !args.die, last = '', wavePictured = 0;
  for (;;) {
    const s = await page.evaluate((n) => window.__run(n), 10);
    played += s.ran;
    for (const e of s.events) log('  ', ...e);
    const now = `${s.phase} ${s.stage} w${s.wave} left ${s.left} kills ${s.kills} t${s.time} hp ${s.hp} dmg ${s.dmg} shots ${s.shots} ammo ${s.ammo} at ${s.at}`;
    if (now !== last) log(now);
    last = now;
    if (watch.errors.length) throw new Error(watch.errors.join('\n'));
    if (s.stage === 'fight' && s.wave > wavePictured && s.live.length) { wavePictured = s.wave; await picture(`wave${s.wave}`); }
    if (!killed && s.wave === 2 && s.stage === 'fight') {
      killed = true;
      await page.evaluate(() => window.__game.ctx.player.hurt(500, window.__game.ctx.player.position));
      const d = await page.evaluate(() => window.__run(1));
      await picture('dead');
      if (d.phase !== 'dead') throw new Error(`expected a death, got ${d.phase}`);
    }
    if (s.phase === 'extraction') {
      for (const n of [2, 3, 3]) { await page.evaluate((k) => window.__run(k), n); await picture('leaving'); }
    }
    if (s.phase === 'won') break;
    if (played > args.seconds) throw new Error('ran out of time');
  }
  await picture('won');
  log('results:', await page.locator('.menu-results').innerText());
  log('save:', await page.evaluate(() => JSON.stringify(window.__game.ctx.save.data)));
  await page.getByText('Play again').tap();
  const again = await page.evaluate(() => window.__run(9));
  log('again:', again.phase, again.stage, 'wave', again.wave, 'kills', again.kills, 'time', again.time);
  if (again.phase !== 'playing' || again.wave !== 1 || again.kills > 2) throw new Error('play again did not start over');
} catch (e) { bad = e; }
log(bad ? `FAILED: ${bad.message}` : 'PLAYTHROUGH OK', 'errors:', watch.errors.length);
await browser.close();
await server.close();
process.exit(bad ? 1 : 0);
