// Weapons, hits, health and HUD in the test room, with real multitouch (CDP). Run `npm run build` first.
//   node tools/visual/weapons-e2e.mjs [screenshot-dir]
// The frame loop is stopped and the game stepped by hand, so shot counts are exact.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

const PORT = 4102;
const out = process.argv[2] ?? 'shots/weapons';
mkdirSync(out, { recursive: true });

const server = await preview({ preview: { port: PORT, strictPort: true, host: '127.0.0.1' }, logLevel: 'warn' });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  (${detail})` : ''}`);
};

try {
  const context = await browser.newContext({ viewport: { width: 750, height: 312 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://127.0.0.1:${PORT}/?room=test&q=low&guns`);
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 120000 });

  // Take over the clock. Rendering is skipped unless a picture is wanted.
  await page.evaluate(() => {
    const g = window.__game;
    cancelAnimationFrame(g.engine.raf);
    const render = g.ctx.pipeline.render.bind(g.ctx.pipeline);
    window.draw = false;
    g.ctx.pipeline.render = (dt) => { if (window.draw) render(dt); };
    window.log = { shots: 0, hits: [], impacts: [] };
    g.ctx.events.on('weapon:fire', () => window.log.shots++);
    g.ctx.events.on('enemy:hit', (e) => window.log.hits.push({ head: e.headshot, killed: e.killed }));
    g.ctx.events.on('impact', (e) => window.log.impacts.push(e.surface));
  });

  const cdp = await context.newCDPSession(page);
  const fingers = new Map();
  const all = () => [...fingers].map(([id, p]) => ({ id, x: p.x, y: p.y, radiusX: 4, radiusY: 4, force: 1 }));
  const send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const down = async (id, x, y) => { fingers.set(id, { x, y }); await send('touchStart', all()); };
  const moveTo = async (id, x, y) => { fingers.set(id, { x, y }); await send('touchMove', all()); };
  const up = async (id) => { const p = fingers.get(id); fingers.delete(id); await send('touchEnd', [{ id, x: p.x, y: p.y }]); };
  const centre = (selector) => page.$eval(selector, (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  const tap = async (selector, id = 9) => { const p = await centre(selector); await down(id, p.x, p.y); await up(id); };
  /** `seconds` of game time, one 60 Hz frame at a time. */
  const sim = (seconds) => page.evaluate((n) => { for (let i = 0; i < n; i++) window.__game.engine.step(1 / 60); }, Math.round(seconds * 60));
  const picture = async (name) => {
    await page.evaluate(() => { window.draw = true; window.__game.engine.step(0); window.draw = false; });
    await page.screenshot({ path: `${out}/${name}.png` });
  };
  const read = () => page.evaluate(() => {
    const { input, player, state, weapons, camera } = window.__game.ctx;
    const w = weapons.list[weapons.current];
    return {
      fire: input.held('fire'), move: input.move.y, yaw: player.yaw, pitch: player.pitch, z: player.position.z, x: player.position.x,
      aim: player.aim, fov: camera.fov, health: player.health, phase: state.phase, paused: state.paused,
      current: weapons.current, mag: w.magazine, reserve: w.reserve, reloading: weapons.reloading,
      shots: window.log.shots, hits: window.log.hits.length, impacts: [...window.log.impacts],
    };
  });
  /** Full ammo, back at the firing line, nothing held, empty log. */
  const fresh = async (x = 0, z = 16) => {
    for (const id of [...fingers.keys()]) await up(id);
    await page.evaluate(([x, z]) => {
      const c = window.__game.ctx;
      c.input.reset();
      c.player.teleport(c.player.position.clone().set(x, 0, z), 0);
      c.weapons.reset();
      for (let i = 0; i < 40; i++) window.__game.engine.step(1 / 60);
      window.log.shots = 0;
      window.log.hits.length = window.log.impacts.length = 0;
    }, [x, z]);
  };
  /** Points the crosshair at target `i` (chest or head) as it is now. */
  const aimAt = (i, part = 'chest') => page.evaluate(([i, part]) => {
    const c = window.__game.ctx;
    const t = c.targets[0].targets[i][part];
    const dx = t.x - c.player.eye.x, dy = t.y - c.player.eye.y, dz = t.z - c.player.eye.z;
    c.player.yaw = Math.atan2(-dx, -dz);
    c.player.pitch = Math.atan2(dy, Math.hypot(dx, dz));
  }, [i, part]);

  await sim(0.5);
  const fire = await centre('.ctl-fire');
  const hud = await page.$eval('.hud', (e) => e.innerText.replace(/\s+/g, ' '));
  check(/30 ?\/ 120/.test(hud) && /rifle/i.test(hud), 'HUD shows the ammo', hud);
  await picture('hip-750x312');

  // Move, look and fire at once.
  await fresh();
  const before = await read();
  await down(1, 140, 290);
  await moveTo(1, 140, 245);
  await down(2, 520, 130);
  await down(3, fire.x, fire.y);
  for (let i = 0; i < 10; i++) {
    await moveTo(2, 520 + i * 6, 130);
    await sim(0.1);
  }
  let s = await read();
  check(s.fire && s.move > 0.4 && s.yaw < before.yaw - 0.1 && s.z < before.z - 1.5 && s.shots === 10, 'move, look and fire together',
    `shots ${s.shots}, yaw ${s.yaw.toFixed(2)}, z ${s.z.toFixed(1)}`);
  await picture('firing-750x312');

  // Three seconds of fire: exactly one magazine.
  await fresh();
  await down(3, fire.x, fire.y);
  await sim(3);
  s = await read();
  check(s.shots === 30 && s.mag === 0 && s.reserve === 120, '3 s hold fires exactly 30', `shots ${s.shots}, mag ${s.mag}`);
  await sim(0.2);
  check((await read()).reloading, 'holding the trigger on empty starts the reload');
  await up(3);
  await sim(0.9);
  await picture('reloading-750x312');
  check((await page.$eval('.hud-reload', (e) => !e.classList.contains('idle'))), 'HUD shows reload progress');
  await sim(1.3);
  s = await read();
  check(!s.reloading && s.mag === 30 && s.reserve === 90, 'reload takes its rounds from the reserve', `${s.mag}/${s.reserve}`);

  // A dry gun, then a press.
  await fresh();
  await page.evaluate(() => { window.__game.ctx.weapons.list[0].magazine = 0; });
  await tap('.ctl-fire');
  await sim(0.05);
  s = await read();
  check(s.reloading && s.shots === 0, 'pressing fire on empty reloads');
  await sim(2.2);
  check((await read()).mag === 30, 'and fills the magazine');

  // Swap in the middle of a reload.
  await fresh();
  await down(3, fire.x, fire.y);
  await sim(0.5);
  await up(3);
  await tap('.ctl-reload');
  await sim(0.5);
  await tap('.ctl-swap');
  await sim(0.6);
  s = await read();
  const rifle = await page.evaluate(() => window.__game.ctx.weapons.list[0]);
  check(s.current === 1 && !s.reloading && s.mag === 12 && rifle.magazine === 25 && rifle.reserve === 120, 'swap cancels the reload and keeps the magazine', `rifle ${rifle.magazine}/${rifle.reserve}`);
  // Sidearm: one shot per press, however long it is held.
  await down(3, fire.x, fire.y);
  await sim(0.6);
  await up(3);
  check((await read()).mag === 11, 'sidearm fires once per press');
  await picture('sidearm-750x312');

  // Pause in the middle of a burst.
  await fresh();
  await down(3, fire.x, fire.y);
  await sim(0.35);
  await tap('.ctl-pause', 5);
  const at = (await read()).shots;
  await sim(1);
  s = await read();
  check(s.paused && s.shots === at && !s.fire && !(await page.isVisible('.hud')), 'pause mid-burst leaves nothing firing', `shots ${s.shots}`);
  await up(3);
  await page.evaluate(() => window.__game.ctx.state.setPaused(false));
  await sim(0.5);
  s = await read();
  check(!s.paused && s.shots === at, 'and nothing fires after resuming');
  await down(3, fire.x, fire.y);
  await sim(0.2);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await sim(0.5);
  const b = await read();
  check(b.paused && !b.fire && b.shots <= at + 2, 'blur stops the gun', `shots ${b.shots - at}`);
  await up(3);
  await page.evaluate(() => window.__game.ctx.state.setPaused(false));

  // Hits on the 10 m target: two heads kill, four in the body kill.
  for (const [part, needed] of [['chest', 4], ['head', 2]]) {
    // Earlier sections may have clipped the board: put it down, so it stands up with full health.
    await page.evaluate(() => window.__game.ctx.targets[0].damage(0, 1000, false, window.__game.ctx.targets[0].targets[0].chest, window.__game.ctx.player.eye));
    await sim(3);
    await fresh();
    await tap('.ctl-aim');
    await sim(0.4);
    for (let i = 0; i < needed; i++) {
      await aimAt(0, part);
      await tap('.ctl-fire');
      await sim(part === 'chest' ? 0.3 : 0.35);
      if (part === 'chest' && i === 0) {
        check((await page.evaluate(() => window.__game.ctx.player.aim)) === 1, 'aim button aims fully');
        check(await page.$eval('.hud-cross', (e) => Number(e.style.opacity) === 0), 'crosshair fades when aimed');
        await picture('aimed-750x312');
      }
    }
    const log = await page.evaluate(() => window.log.hits);
    check(log.length === needed && log.every((h) => h.head === (part === 'head')) && log[needed - 1].killed && !log[needed - 2].killed,
      `${needed} ${part} hits kill`, JSON.stringify(log.map((h) => (h.killed ? 'K' : 'h'))));
  }
  await picture('kill-750x312');

  // The wall stops bullets: wait for the 20 m board to be behind it.
  await fresh();
  await page.evaluate(() => {
    const t = window.__game.ctx.targets[0].targets[1];
    for (let i = 0; i < 3000 && !(t.alive && t.chest.x > 2.3 && t.chest.x < 2.8); i++) window.__game.engine.step(1 / 60);
  });
  await tap('.ctl-aim');
  await sim(0.3);
  await aimAt(1);
  await tap('.ctl-fire');
  await sim(0.05);
  s = await read();
  check(s.hits === 0 && s.impacts[0] === 'metal', 'a wall stops the bullet', s.impacts.join());
  await picture('wall-750x312');

  // Aim assist: still thumbs never move the view; a moving one is slowed and helped.
  await sim(3);
  await fresh();
  await aimAt(0);
  await down(1, 140, 290);
  await down(2, 520, 130);
  const still = await read();
  await sim(1.5);
  s = await read();
  // The player re-wraps yaw each frame, which is worth about 1e-15.
  check(Math.abs(s.yaw - still.yaw) < 1e-9 && Math.abs(s.pitch - still.pitch) < 1e-9, 'resting thumbs: the view does not move',
    `yaw ${still.yaw} -> ${s.yaw}, pitch ${still.pitch} -> ${s.pitch}`);
  const drag = async (assist) => {
    await fresh();
    await page.evaluate((v) => window.__game.ctx.settings.set('aimAssist', v), assist);
    await aimAt(0);
    const y = (await read()).yaw;
    await down(2, 520, 130);
    await moveTo(2, 524, 130);
    await sim(1 / 60);
    return Math.abs((await read()).yaw - y);
  };
  const free = await drag(false);
  const helped = await drag(true);
  check(helped < free * 0.85 && helped > 0, 'aim assist slows the look over a target', `${helped.toFixed(4)} vs ${free.toFixed(4)}`);

  // Auto-fire.
  await fresh();
  await aimAt(0);
  await sim(0.3);
  check((await read()).shots === 0, 'no auto-fire by default');
  await page.evaluate(() => window.__game.ctx.settings.set('autoFire', true));
  await aimAt(0);
  await sim(0.2);
  check((await read()).shots >= 1, 'auto-fire shoots a target under the crosshair');
  await page.evaluate(() => window.__game.ctx.settings.set('autoFire', false));

  // Damage, direction arc, death and respawn.
  await fresh(-4, 14);
  await page.evaluate(() => {
    const c = window.__game.ctx;
    c.player.hurt(40, c.player.position.clone().setX(c.player.position.x + 8));
    c.events.emit('enemy:warn', { id: 0, position: c.player.position.clone().setX(c.player.position.x - 8) });
  });
  await sim(0.2);
  const arcs = await page.$$eval('.hud-arc', (els) => els.filter((e) => Number(e.style.opacity) > 0).map((e) => `${e.classList[1]} ${e.style.rotate}`));
  check(arcs.includes('hurt 90deg') && arcs.includes('warn -90deg') && await page.isVisible('.hud-health'), 'damage and warning arcs, health bar', arcs.join(', '));
  await picture('hurt-750x312');
  await tap('.ctl-fire');
  await sim(0.2);
  await page.evaluate(() => window.__game.ctx.player.hurt(500, window.__game.ctx.player.position));
  await sim(1.2);
  await picture('dead-750x312');
  check((await read()).phase === 'dead', 'death');
  await sim(1.1);
  s = await read();
  check(s.phase === 'playing' && s.health === 100 && s.mag === 30 && Math.abs(s.z - 16) < 0.1 && Math.abs(s.x) < 0.1, 'back at the spawn with full health and ammo after 2.2 s');

  // Slow phones: 30 fps, and single 70 ms frames.
  const frames = (list) => page.evaluate((l) => {
    let most = 0;
    for (const dt of l) {
      const before = window.log.shots;
      window.__game.engine.step(dt);
      most = Math.max(most, window.log.shots - before);
    }
    return most;
  }, list);
  const clocks = { '60 fps': Array(60).fill(1 / 60), '30 fps': Array(30).fill(1 / 30), '70 ms hitches': [...Array(10).fill([0.07, 1 / 60, 1 / 60]).flat()] };
  const bursts = {};
  for (const [name, list] of Object.entries(clocks)) {
    await fresh();
    await down(3, fire.x, fire.y);
    const most = await frames(list);
    bursts[name] = { shots: (await read()).shots, most, climb: await page.evaluate(() => window.__game.ctx.player.recoil.y) };
    await up(3);
    // A tap that starts and ends between two slow frames.
    await fresh();
    await tap('.ctl-fire');
    await frames(list.slice(0, 3));
    bursts[name].tap = (await read()).shots;
  }
  const base = bursts['60 fps'];
  check(Object.values(bursts).every((b) => Math.abs(b.shots - base.shots) <= 1 && b.most === 1 && b.tap === 1 && Math.abs(b.climb - base.climb) / base.climb < 0.12),
    'one second of fire, one tap and the recoil match at 60, 30 and with 70 ms frames', JSON.stringify(bursts));

  // High jump, air jump, shooting in the air, slide.
  await fresh(-4, 14);
  await tap('.ctl-jump');
  await sim(0.55);
  const apex = await page.evaluate(() => window.__game.ctx.player.position.y);
  await tap('.ctl-jump');
  await down(3, fire.x, fire.y);
  await sim(0.2);
  await picture('airborne-750x312');
  await sim(0.2);
  const high = await page.evaluate(() => window.__game.ctx.player.position.y);
  check(apex > 2 && high > 3.4 && (await read()).shots >= 3, 'jump, air jump and shooting up there', `${apex.toFixed(2)} then ${high.toFixed(2)} m`);
  await up(3);
  await sim(1.5);
  await fresh(-4, 14);
  await down(1, 140, 250);
  await moveTo(1, 140, 140);
  await sim(0.6);
  await tap('.ctl-crouch');
  await sim(0.1);
  const slid = await page.evaluate(() => Math.hypot(window.__game.ctx.player.velocity.x, window.__game.ctx.player.velocity.z));
  await picture('slide-750x312');
  await tap('.ctl-jump');
  await sim(0.3);
  const flown = await page.evaluate(() => ({ v: Math.hypot(window.__game.ctx.player.velocity.x, window.__game.ctx.player.velocity.z), y: window.__game.ctx.player.position.y, crouch: window.__game.ctx.player.crouching }));
  check(slid > 7 && flown.v > 6.3 && flown.y > 1 && !flown.crouch, 'sprint and crouch slides; jumping out keeps the speed', `${slid.toFixed(1)} then ${flown.v.toFixed(1)} m/s`);
  await up(1);
  await sim(1.5);

  // Flying: hold jump, shoot and look from up there, let go to glide, crouch to drop.
  await fresh(-4, 14);
  const jump = await centre('.ctl-jump');
  await down(4, jump.x, jump.y);
  await sim(1.6);
  const flying = await page.evaluate(() => window.__game.ctx.player.position.y);
  await down(2, 420, 130);
  const yawUp = (await read()).yaw;
  await moveTo(2, 470, 160);
  await down(3, fire.x, fire.y);
  await sim(0.5);
  await picture('flying-750x312');
  const up1 = await read();
  check(flying > 6 && up1.shots >= 4 && Math.abs(up1.yaw - yawUp) > 0.05, 'holding jump flies, with looking and shooting', `${flying.toFixed(1)} m, ${up1.shots} shots`);
  await up(3);
  await up(2);
  await up(4);
  await sim(1.5);
  const glide = await page.evaluate(() => window.__game.ctx.player.velocity.y);
  await tap('.ctl-crouch');
  await sim(2);
  const landed = await page.evaluate(() => ({ grounded: window.__game.ctx.player.grounded, crouch: window.__game.ctx.input.held('crouch') }));
  check(Math.abs(glide + 2.5) < 0.1 && landed.grounded && !landed.crouch, 'glides when let go, drops on crouch and lands standing', `glide ${glide.toFixed(2)} m/s`);

  // The HUD stays clear of the home bar and of the buttons on a small phone.
  await fresh();
  await page.evaluate(() => { window.__game.ctx.player.hurt(10, window.__game.ctx.player.position); window.__game.ctx.weapons.list[0].magazine = 20; });
  await sim(0.1);
  const layout = await page.evaluate(() => {
    const box = (e) => e.getBoundingClientRect();
    const parts = [...document.querySelectorAll('.hud-status, .hud-gun')].map(box);
    const hits = [...document.querySelectorAll('.ctl-btn')].filter((e) => {
      const b = box(e);
      return parts.some((p) => b.left < p.right && b.right > p.left && b.top < p.bottom && b.bottom > p.top);
    }).map((e) => e.dataset.button);
    const [health, gun] = parts;
    return { healthBottom: Math.round(health.bottom), gunRight: Math.round(gun.right), gunHeight: Math.round(gun.height), hits };
  });
  check(layout.healthBottom <= 312 - 14 && layout.gunRight <= 750 - 62 && layout.gunHeight < 45 && layout.hits.length === 0,
    'ammo top right on one line, health clear of the lowest 14 px, nothing on a button', JSON.stringify(layout));
  await picture('status-750x312');

  // Cost: a frame at full effect, against the same frame with the weapon hidden.
  await fresh();
  await down(3, fire.x, fire.y);
  await sim(0.5);
  const calls = await page.evaluate(() => {
    const g = window.__game, c = g.ctx;
    const roots = c.scene.children.filter((o) => o.name === 'view-model' || o.name === 'weapon-effects');
    // Rendered directly: a step would place the weapon again and show what was just hidden.
    const frame = () => { c.renderer.info.reset(); window.draw = true; c.pipeline.render(0); window.draw = false; return g.stats(); };
    const most = { calls: 0, triangles: 0, total: 0 };
    for (let i = 0; i < 40; i++) {
      g.engine.step(1 / 60);
      const withAll = frame();
      const shown = roots.map((o) => o.visible);
      roots.forEach((o) => { o.visible = false; });
      const without = frame();
      roots.forEach((o, k) => { o.visible = shown[k]; });
      most.calls = Math.max(most.calls, withAll.calls - without.calls);
      most.triangles = Math.max(most.triangles, withAll.triangles - without.triangles);
      most.total = Math.max(most.total, withAll.calls);
    }
    return most;
  });
  check(calls.calls > 0 && calls.calls <= 6, 'weapon and effects cost at most 6 draw calls', JSON.stringify(calls));
  await up(3);
  check(errors.length === 0, 'no page errors', errors.join(' | '));

  // A shot of the scenery has no HUD and no gun in it.
  await page.goto(`http://127.0.0.1:${PORT}/?room=test&q=low&shot=spawn&guns`);
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 120000 });
  check(await page.evaluate(() => !document.querySelector('.hud') && !window.__game.ctx.scene.getObjectByName('view-model')), '?shot has no HUD and no weapon');
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
  await server.close();
}
console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
