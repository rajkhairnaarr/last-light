/**
 * Plays the whole game with a bot: menu, five waves, a death, the boat, the results, play again.
 * The simulation runs as fast as it can with drawing switched off; pictures are drawn on the way.
 * The bot plays with the controls a person has (stick, jump, flight, attack): it turns to a robot it can
 * see and taps, and flies to where there is a clear line when there is none. It knows where the robots are.
 *   node tools/visual/playthrough.mjs [--port 4190] [--dir dist-link] [--shots shots/play] [--die] [--skill low] [--seconds 900]
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT, bootGame, launchBrowser, parseArgs, startServer, watchErrors } from './server.mjs';

const args = parseArgs(process.argv.slice(2), { dir: 'dist-link', shots: 'shots/play', port: 4190, skill: 'high', die: false, seconds: 900, q: 'medium', pictures: false });
if (!['high', 'low'].includes(args.skill)) throw new Error('--skill is high or low');
const out = resolve(ROOT, args.shots);
mkdirSync(out, { recursive: true });
const server = await startServer(resolve(ROOT, args.dir), args.port);
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 750, height: 346 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const watch = watchErrors(page);
const log = (...a) => console.log(...a);
const began = Date.now();
let bad = null;
try {
  await bootGame(page, watch, `${server.url}?touch=1&q=${args.q}`);
  await page.evaluate((skill) => {
    const { ctx, engine } = window.__game;
    const real = ctx.pipeline.render.bind(ctx.pipeline);
    const bot = (window.__bot = { fire: false, tap: false, jump: false, crouch: false, on: false, events: [], damage: 0, swings: 0, charges: 0, cuts: 0, low: 100, waves: [] });
    // How well it plays: wobble in radians, seconds to react, seconds between taps.
    const SKILL = skill === 'low' ? { wobble: (6 * Math.PI) / 180, react: 0.6, every: 0.9 } : { wobble: 0.02, react: 0.25, every: 0.35 };
    window.__stop = () => { cancelAnimationFrame(engine.raf); ctx.pipeline.render = () => {}; };
    window.__draw = () => { ctx.pipeline.render = real; engine.step(1 / 60); ctx.pipeline.render = () => {}; };
    const held = ctx.input.held.bind(ctx.input);
    ctx.input.held = (a) => (bot.on && a in bot ? bot[a] : held(a));
    const consume = ctx.input.consume.bind(ctx.input);
    let jumpWas = false;
    ctx.input.consume = (a) => {
      if (!bot.on) return consume(a);
      if (a === 'fire') { const t = bot.tap; bot.tap = false; return t; }
      if (a === 'jump') { const press = bot.jump && !jumpWas; jumpWas = bot.jump; return press; }
      return consume(a);
    };
    for (const e of ['wave', 'player:death', 'player:respawn', 'pickup', 'state']) ctx.events.on(e, (d) => bot.events.push([Math.round(ctx.run.time), e, JSON.stringify(d)]));
    let from = null;
    ctx.events.on('wave', (d) => {
      if (d.status === 'start') { from = { wave: d.index + 1, time: ctx.run.time, damage: bot.damage, deaths: ctx.run.deaths }; bot.low = ctx.player.health; }
      else if (from) bot.waves.push({ wave: d.index + 1, seconds: Math.round(ctx.run.time - from.time), damage: Math.round(bot.damage - from.damage), deaths: ctx.run.deaths - from.deaths, low: Math.round(bot.low), hp: Math.round(ctx.player.health) });
    });
    ctx.events.on('player:damage', (d) => { bot.damage += d.amount; bot.low = Math.min(bot.low, ctx.player.health); });
    ctx.events.on('sword:swing', (d) => { bot.swings++; if (d.charge) bot.charges++; });
    ctx.events.on('sword:hit', (d) => { if (d.killed) bot.cuts++; });

    const V = ctx.player.position.constructor, d = new V(), q = new V(), up = new V(0, 1, 0);
    const ray = { hit: false, distance: 0, point: new V(), normal: new V(), surface: 'concrete' };
    const sees = (a, b) => ctx.collision.lineOfSight(a, b);
    const openSky = (p, to) => to <= p.y || !ctx.collision.raycast(p, up, to - p.y, ray);
    let t = 0, tapAt = 0, seenFor = 0, seenId = -1, spot = null, spotFor = -1, spotAt = -9, checked = -9, shake = -9;
    const last = new V();

    /** A place to see `goal` from: open sky above it if there is one, near the player. `skip` of the best are passed over. */
    function vantage(goal, skip) {
      const p = ctx.player.eye, found = [];
      for (const h of [0.6, 3, 7]) for (const r of [4, 8, 14, 22]) for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6;
        q.set(goal.x + Math.sin(a) * r, goal.y + h, goal.z + Math.cos(a) * r);
        if (q.y < 1.6 || !sees(q, goal) || ctx.collision.raycast(q, d.set(0, -1, 0), 1.2, ray)) continue;
        const sky = openSky(q, Math.min(58, q.y + 14));
        found.push({ cost: q.distanceTo(p) + h + (sky ? 0 : 60), at: q.clone() });
      }
      found.sort((a, b) => a.cost - b.cost);
      return found.length ? found[(skip * 7) % found.length].at : goal.clone().setY(goal.y + 6);
    }

    /** Somewhere close with nothing overhead, to get out from under a roof. */
    function wayOut() {
      const p = ctx.player.eye;
      for (const r of [2, 3.5, 5, 7, 10, 14]) for (let k = 0; k < 16; k++) {
        const a = (k * Math.PI) / 8 + Math.floor(t / 4);
        q.set(p.x + Math.sin(a) * r, p.y, p.z + Math.cos(a) * r);
        if (sees(p, q) && openSky(q, p.y + 12)) return q.clone();
      }
      return null;
    }

    const face = (to, pitch) => {
      d.subVectors(to, ctx.player.eye);
      ctx.player.yaw = Math.atan2(-d.x, -d.z);
      ctx.player.pitch = pitch ?? Math.atan2(d.y, Math.hypot(d.x, d.z));
    };

    /** A corner to go round by when the straight way is shut, or null. */
    function corner(to) {
      const p = ctx.player.eye;
      let pick = null, cost = 1e9;
      for (const h of [1.8, p.y, to.y, to.y + 9, to.y + 18]) for (const r of [6, 12, 20]) for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6;
        q.set((p.x + to.x) / 2 + Math.sin(a) * r, Math.min(56, h), (p.z + to.z) / 2 + Math.cos(a) * r);
        const c = p.distanceTo(q) + q.distanceTo(to);
        if (c < cost && p.distanceTo(q) > 3 && sees(p, q) && sees(q, to)) { cost = c; pick = q.clone(); }
      }
      return pick;
    }
    let via = null, viaUntil = 0;

    /** Flies (or walks, when it is close and open) until the eye is at `dest`: up, over, down. */
    function travel(dest) {
      const p = ctx.player, eye = p.eye;
      const flat = Math.hypot(dest.x - eye.x, dest.z - eye.z), rise = dest.y - eye.y;
      bot.jump = bot.crouch = false;
      if (flat < 6 && Math.abs(rise) < 1.2 && sees(eye, dest)) {
        face(dest, 0);
        ctx.input.move.set(0, flat > 1 ? 0.7 : 0);
        return flat <= 1;
      }
      // Height to cross at: over whatever stands between.
      const cruise = Math.min(56, Math.max(dest.y, 2) + (flat > 2.5 ? 7 : 0));
      if (!openSky(eye, Math.max(cruise, eye.y + 3))) {
        const exit = wayOut();
        if (exit) { face(exit, 0); ctx.input.move.set(0, 1); return false; }
      }
      if (flat > 2.5) {
        const over = new V(dest.x, Math.max(cruise, Math.min(eye.y, 56)), dest.z);
        if (via && (t > viaUntil || via.distanceTo(eye) < 2.5)) via = null;
        if (!via && !sees(eye, over)) { via = corner(over); viaUntil = t + 4; }
        if (via) {
          bot.jump = via.y > eye.y + 0.5 && !(p.grounded && Math.floor(t * 4) % 3 === 0);
          bot.crouch = via.y < eye.y - 2;
          face(via, 0);
          ctx.input.move.set(0, 1);
          return false;
        }
        // Let go and press again to take off, if standing.
        bot.jump = eye.y < cruise && !(p.grounded && Math.floor(t * 4) % 3 === 0);
        face(dest, 0);
        ctx.input.move.set(0, eye.y < cruise - 3 ? 0 : Math.min(1, flat / 10));
      } else {
        bot.crouch = rise < -0.6;
        bot.jump = rise > 0.6 && Math.floor(t * 4) % 3 !== 0;
        face(dest, rise < -2 ? -1 : 0);
        ctx.input.move.set(0, Math.min(0.3, flat / 8));
      }
      return false;
    }

    let attempt = 0;
    window.__think = (dt) => {
      const p = ctx.player, run = ctx.run;
      t += dt;
      bot.tap = false;
      // Carried by the sword: nothing to steer until it lands.
      if (p.charging) { bot.jump = bot.crouch = false; ctx.input.move.set(0, 0); return; }
      let best = null, near = 1e9;
      for (const e of ctx.enemies.targets) if (e.alive) {
        const far = e.chest.distanceTo(p.eye), open = far < 44 && sees(p.eye, e.chest);
        const score = far + (open ? 0 : 1000);
        if (score < near) { near = score; best = { e, far, sees: open }; }
      }
      // Time to react to whoever has just come into sight.
      if (best?.sees) { if (seenId !== best.e.id) { seenId = best.e.id; seenFor = 0; } seenFor += dt; }
      else seenFor = Math.max(0, seenFor - dt);
      const escape = run.stage === 'escape';
      const engage = best?.sees && !escape;

      if (engage) {
        const wob = SKILL.wobble;
        face(best.e.chest);
        p.yaw += Math.sin(t * 2.1) * wob * Math.sin(t * 0.7 + 1);
        p.pitch += Math.sin(t * 2.9) * wob * Math.cos(t * 0.9);
        if (seenFor >= SKILL.react && t >= tapAt) { bot.tap = true; tapAt = t + SKILL.every; }
        // Keep moving while the arm comes back.
        const side = Math.floor(t / 1.6) % 2 ? 1 : -1;
        bot.jump = bot.crouch = false;
        ctx.input.move.set(side * 0.9, best.far < 4 ? -0.5 : 0.3);
        spot = null;
        return;
      }

      // Short of health: fetch some, as a player would.
      const boxes = ctx.scene.getObjectByName('pickups').children;
      const want = p.health < 45 ? boxes.slice(0, 4) : [];
      let box = null;
      for (const b of want) if (b.visible && (!box || b.position.distanceTo(p.eye) < box.position.distanceTo(p.eye))) box = b;

      if (escape) {
        // Stuck on the way: back off, climb and come again.
        if (t - checked > 4) { if (p.position.distanceTo(last) < 1.5) shake = t; last.copy(p.position); checked = t; }
        if (t - shake < 1.5) { bot.jump = Math.floor(t * 4) % 3 !== 0; bot.crouch = false; ctx.input.move.set(Math.sin(shake) > 0 ? 1 : -1, -0.5); return; }
        const e = ctx.level.extraction.position;
        travel(new V(e.x, e.y + 1.6, e.z));
        return;
      }
      if (box && (!best || box.position.distanceTo(p.eye) < 30)) { travel(box.position.clone().setY(box.position.y + 0.6)); return; }
      const goal = best ? best.e.chest : run.area;
      const id = best ? best.e.id : -2 - run.wave;
      // Stuck: get up and try another place.
      if (t - checked > 3) {
        if (spot && p.position.distanceTo(last) < 1 && spot.distanceTo(p.eye) > 2) { shake = t; attempt++; spot = null; }
        last.copy(p.position);
        checked = t;
      }
      if (t - shake < 1.2) {
        bot.jump = Math.floor(t * 4) % 3 !== 0;
        bot.crouch = false;
        ctx.input.move.set(Math.sin(shake) > 0 ? 1 : -1, -0.6);
        return;
      }
      if (!spot || spotFor !== id || t - spotAt > 6) {
        if (spotFor !== id) attempt = 0;
        spot = vantage(goal.clone(), attempt);
        spotFor = id;
        spotAt = t;
      }
      if (travel(spot)) {
        // There: look at where it should be. Still nothing: try the next place.
        face(goal);
        if (best) { attempt++; spot = null; }
      }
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
      return { ran: n, phase: ctx.state.phase, stage: r.stage, wave: r.wave + 1, left: r.left, kills: r.kills, deaths: r.deaths, time: Math.round(r.time), hp: Math.round(ctx.player.health), dmg: Math.round(bot.damage), swings: bot.swings, charges: bot.charges, cuts: bot.cuts, at: ctx.player.position.toArray().map((v) => Math.round(v)), live: ctx.enemies.debug().filter((a) => a.alive).map((a) => `${a.state}@${a.x | 0},${a.y | 0},${a.z | 0}`), events: e };
    };
  }, args.skill);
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
    const now = `${s.phase} ${s.stage} w${s.wave} left ${s.left} kills ${s.kills} t${s.time} hp ${s.hp} dmg ${s.dmg} swings ${s.swings} charges ${s.charges} cuts ${s.cuts} at ${s.at}`;
    if (now !== last) log(now, s.live.join(' '));
    last = now;
    if (watch.errors.length) throw new Error(watch.errors.join('\n'));
    if (s.stage === 'fight' && s.wave > wavePictured && s.live.length) { wavePictured = s.wave; await picture(`wave${s.wave}`); }
    if (!killed && s.wave === 2 && s.stage === 'fight') {
      killed = true;
      // Nothing hurts during a charge: wait for a moment when it can.
      for (let i = 0; i < 100 && !(await page.evaluate(() => { const p = window.__game.ctx.player; p.hurt(500, p.position); return !p.alive; })); i++) await page.evaluate(() => window.__run(0.1));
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
  for (const w of await page.evaluate(() => window.__bot.waves)) log(`wave ${w.wave}: ${w.seconds} s, damage ${w.damage}, deaths ${w.deaths}, lowest health ${w.low}, health at end ${w.hp}`);
  log('totals:', JSON.stringify(await page.evaluate(() => { const b = window.__bot; return { swings: b.swings, charges: b.charges, cuts: b.cuts, damage: Math.round(b.damage) }; })));
  log('results:', await page.locator('.menu-results').innerText());
  log('save:', await page.evaluate(() => JSON.stringify(window.__game.ctx.save.data)));
  await page.getByText('Play again').tap();
  const again = await page.evaluate(() => window.__run(9));
  log('again:', again.phase, again.stage, 'wave', again.wave, 'kills', again.kills, 'time', again.time);
  if (again.phase !== 'playing' || again.wave !== 1 || again.time > 9.5 || again.kills >= 14) throw new Error('play again did not start over');
} catch (e) { bad = e; }
log('took', Math.round((Date.now() - began) / 1000), 's');
log(bad ? `FAILED: ${bad.message}` : 'PLAYTHROUGH OK', 'errors:', watch.errors.length);
await browser.close();
await server.close();
process.exit(bad ? 1 : 0);
