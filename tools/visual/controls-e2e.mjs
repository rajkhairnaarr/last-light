// Drives the built game in Chromium with real multitouch (CDP). Run `npm run build` first.
//   node tools/visual/controls-e2e.mjs [screenshot-dir]
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

const PORT = Number(process.env.PORT ?? 4193);
const out = process.argv[2] ?? 'shots/controls';
mkdirSync(out, { recursive: true });

const server = await preview({ preview: { port: PORT, strictPort: true, host: '127.0.0.1' }, logLevel: 'warn' });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  (${detail})` : ''}`);
};

async function open(width, height, query, options = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://127.0.0.1:${PORT}/${query}`);
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 120000 });
  await page.evaluate(() => {
    window.__swings = 0;
    window.__game.ctx.events.on('sword:swing', () => window.__swings++);
  });
  return { context, page, errors };
}

const centre = (page, selector) => page.$eval(selector, (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
});
const read = (page) => page.evaluate(() => {
  const { input, player, state, camera, time } = window.__game.ctx;
  return {
    move: [input.move.x, input.move.y], sprint: input.sprint,
    fire: input.held('fire'), aim: input.held('aim'), crouch: input.held('crouch'),
    x: player.position.x, y: player.position.y, z: player.position.z,
    yaw: player.yaw, pitch: player.pitch, paused: state.paused, device: input.device,
    fov: camera.fov, camY: camera.position.y, time,
  };
});

try {
  const { context, page, errors } = await open(844, 390, '?room=test&q=low');
  const cdp = await context.newCDPSession(page);
  const fingers = new Map();
  const send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const all = () => [...fingers].map(([id, p]) => ({ id, x: p.x, y: p.y, radiusX: 4, radiusY: 4, force: 1 }));
  const down = async (id, x, y) => { fingers.set(id, { x, y }); await send('touchStart', all()); };
  const moveTo = async (id, x, y) => { fingers.set(id, { x, y }); await send('touchMove', all()); };
  // touchEnd lists the fingers being lifted, not the ones staying down.
  const up = async (id) => {
    const p = fingers.get(id);
    fingers.delete(id);
    await send('touchEnd', [{ id, x: p.x, y: p.y }]);
  };
  const cancel = async () => { fingers.clear(); await send('touchCancel', []); };
  const wait = (ms) => page.waitForTimeout(ms);
  /** Waits for simulated time, since software rendering can run well below real time. */
  const sim = async (seconds) => {
    const t = (await read(page)).time;
    await page.waitForFunction((end) => window.__game.ctx.time >= end, t + seconds, { timeout: 120000, polling: 50 });
  };

  /** A finger on the pause menu's Resume button. */
  const resume = async () => {
    await wait(400);
    const b = await centre(page, '.menu-pause button.primary');
    await down(1, b.x, b.y); await up(1);
    await wait(200);
  };

  const fire = await centre(page, '.ctl-fire');
  const start = await read(page);
  check(start.device === 'touch' && !start.paused, 'boots into the test room with touch', `device ${start.device}`);

  // The sword is in hand: a bigger attack button with a blade on it, and nothing to aim, reload or swap.
  const sizes = await page.$$eval('.ctl-btn', (els) => els.map((e) => [e.dataset.button, Math.round(e.getBoundingClientRect().width)]));
  check(sizes.map(([id]) => id).sort().join() === 'crouch,fire,jump,pause', 'sword: only attack, crouch, jump and pause', sizes.join(' '));
  check(sizes.find(([id]) => id === 'fire')[1] >= 99, 'the attack button is about 15% larger', sizes.join(' '));
  check((await page.$eval('.ctl-fire', (e) => e.innerHTML)).includes('M27 4v5'), 'and shows a sword');
  check(!(await page.$('.hud-gun, .hud-ammo')), 'no ammunition block');
  await down(1, fire.x, fire.y); await up(1);
  await sim(0.3);
  const once = await page.evaluate(() => window.__swings);
  check(once === 1, 'a tap swings once', String(once));
  // Where aim, reload and swap used to be: nothing is held, the view is free to look from there.
  for (const [x, y] of [[714, 176], [616, 344], [608, 260]]) { await down(1, x, y); check(!(await read(page)).aim, `no hit area at ${x},${y}`); await up(1); }
  const n = await page.evaluate(() => window.__swings);
  await down(1, fire.x, fire.y);
  await sim(1.2);
  await up(1);
  check((await page.evaluate(() => window.__swings)) >= n + 2, 'holding attack repeats');
  await sim(1);
  await page.evaluate(() => window.__game.ctx.player.teleport(window.__game.ctx.level.playerSpawn.position, 0));

  // Move + look + fire together for 3 s.
  await down(1, 140, 290);
  await moveTo(1, 140, 245);
  await down(2, 520, 130);
  await down(3, fire.x, fire.y);
  let held = 0, samples = 0, lastYaw = (await read(page)).yaw, turned = 0;
  const before = await read(page);
  const t0 = Date.now();
  for (let i = 0; Date.now() - t0 < 3000 || (await read(page)).time - before.time < 3; i++) {
    await moveTo(2, 520 + (i % 40 < 20 ? i % 20 : 20 - (i % 20)) * 8, 130);
    const s = await read(page);
    samples++;
    if (s.fire && s.move[1] > 0.4) held++;
    turned += Math.abs(s.yaw - lastYaw);
    lastYaw = s.yaw;
    await wait(40);
    if (i > 2000) break;
  }
  const during = await read(page);
  check(held === samples && samples > 3, 'move and fire stay held while looking for 3 s', `${held}/${samples}`);
  // Low on purpose: a slow machine takes few samples, and aim assist can slow the look.
  check(turned > 0.1, 'look turns the camera meanwhile', `${turned.toFixed(2)} rad over ${samples} samples`);
  check(Math.hypot(during.x - before.x, during.z - before.z) > 2, 'the player moved', `${Math.hypot(during.x - before.x, during.z - before.z).toFixed(1)} m`);
  await page.screenshot({ path: `${out}/playing-844x390.png` });

  // Lift look only, then drag from fire: looks and keeps firing.
  await up(2);
  const a = await read(page);
  await moveTo(3, fire.x - 90, fire.y - 30);
  await sim(0.1);
  const b = await read(page);
  check(b.fire && b.yaw > a.yaw && b.pitch > a.pitch, 'dragging from fire looks while firing', `yaw ${(b.yaw - a.yaw).toFixed(2)}`);
  await up(3);
  await up(1);
  const c = await read(page);
  check(!c.fire && c.move[0] === 0 && c.move[1] === 0, 'lifting releases fire and stick');

  // Sprint.
  await page.evaluate(() => window.__game.ctx.player.teleport(window.__game.ctx.level.playerSpawn.position, 0));
  await down(1, 140, 300);
  await moveTo(1, 140, 200);
  await sim(0.5);
  const s = await read(page);
  check(s.sprint && s.fov > start.fov + 2, 'pushing past the edge sprints', `fov ${s.fov.toFixed(1)}`);
  await page.screenshot({ path: `${out}/sprint-844x390.png` });
  // Crouch tapped mid-sprint sticks, even though the thumb keeps moving.
  // Crouching at a sprint is a slide, which stands up again by itself: so it is read at the tap.
  {
    const b = await centre(page, '.ctl-crouch');
    await down(4, b.x, b.y); await up(4);
    const tapped = await read(page);
    for (let i = 0; i < 6; i++) await moveTo(1, 140 + (i % 2) * 4, 200 + (i % 3) * 3);
    await sim(0.2);
    const m = await read(page);
    check(tapped.crouch && !m.sprint, 'crouch tapped mid-sprint wins while the stick keeps moving', `${tapped.crouch} then ${m.crouch}, sprint ${m.sprint}`);
    await moveTo(1, 140, 280);
    await moveTo(1, 140, 200);
    const n = await read(page);
    check(!n.crouch && n.sprint, 'pushing out again sprints and drops crouch');
  }
  await up(1);

  // Toggles.
  const crouch = await centre(page, '.ctl-crouch');
  await down(4, crouch.x, crouch.y); await up(4);
  await sim(0.5);
  const t = await read(page);
  check(t.crouch && t.camY < 1.2, 'crouch toggles on', `eye ${t.camY.toFixed(2)}`);
  await page.screenshot({ path: `${out}/crouch-844x390.png` });
  const jump = await centre(page, '.ctl-jump');
  await down(4, jump.x, jump.y); await up(4);
  await sim(0.2);
  const j = await read(page);
  check(!j.crouch && j.y > 0.2, 'jump stands up and leaves the ground', `y ${j.y.toFixed(2)}`);
  await sim(0.8);

  // Holding jump (to fly): stays held, and dragging from it looks, as from fire.
  const jumping = () => page.evaluate(() => window.__game.ctx.input.held('jump'));
  await down(4, jump.x, jump.y);
  await sim(0.5);
  check(await jumping(), 'jump stays held while the finger is down');
  const h = await read(page);
  await moveTo(4, jump.x - 120, jump.y - 40);
  await sim(0.1);
  const i = await read(page);
  check(await jumping() && i.yaw > h.yaw && i.pitch > h.pitch, 'dragging off the jump button looks and keeps holding', `yaw ${(i.yaw - h.yaw).toFixed(2)}`);
  await up(4);
  check(!(await jumping()), 'lifting releases jump');
  await down(4, jump.x, jump.y);
  await cancel();
  check(!(await jumping()), 'touchcancel releases jump');
  await down(4, jump.x, jump.y);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  check(!(await jumping()), 'blur releases jump');
  await up(4);
  await resume();
  await down(4, jump.x, jump.y);
  await page.setViewportSize({ width: 390, height: 844 });
  await wait(600);
  check(!(await jumping()), 'rotation releases jump');
  await cancel();
  await page.setViewportSize({ width: 844, height: 390 });
  await wait(600);
  await resume();
  await sim(1);

  // Cancel mid-hold.
  await down(1, 140, 290);
  await moveTo(1, 140, 230);
  await down(3, fire.x, fire.y);
  await sim(0.1);
  await cancel();
  const k = await read(page);
  check(!k.fire && k.move[1] === 0, 'touchcancel releases everything');
  await down(1, 140, 290);
  await moveTo(1, 140, 240);
  check((await read(page)).move[1] > 0.5, 'and the next touch works');
  await up(1);

  // Five fingers.
  await down(1, 140, 290); await moveTo(1, 140, 240);
  await down(2, 500, 120); await down(3, fire.x, fire.y); await down(4, jump.x, jump.y); await down(5, 200, 120);
  const five = await read(page);
  check(five.fire && five.move[1] > 0.5, 'a 5th finger drops nothing');
  await up(5); await up(4); await up(2);
  const four = await read(page);
  check(four.fire && four.move[1] > 0.5, 'nor does lifting the others');
  await up(3); await up(1);

  // Three-finger tap opens the look panel, and closes it again.
  const threeTap = async () => {
    await send('touchStart', [{ id: 7, x: 380, y: 90 }, { id: 8, x: 440, y: 90 }, { id: 9, x: 500, y: 90 }]);
    await send('touchEnd', []);
    await wait(500);
  };
  await threeTap();
  check(await page.isVisible('.dbg'), 'three-finger tap opens the look panel');
  await threeTap();
  check(!(await page.isVisible('.dbg')), 'and closes it');

  // Pause button and resume.
  const pause = await centre(page, '.ctl-pause');
  await down(1, pause.x, pause.y); await up(1);
  await wait(200);
  check((await read(page)).paused && await page.isVisible('.menu-pause'), 'pause button pauses');
  await page.screenshot({ path: `${out}/paused-844x390.png` });
  // A tap beside the menu does nothing: only Resume resumes.
  await down(1, 60, 200); await up(1);
  await wait(200);
  check((await read(page)).paused, 'a tap on the background stays paused');
  await resume();
  check(!(await read(page)).paused && !(await page.isVisible('.menu-pause')), 'Resume resumes');

  // Blur while holding.
  await down(3, fire.x, fire.y);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  const l = await read(page);
  check(l.paused && !l.fire, 'blur releases and pauses');
  await up(3);
  await resume();

  // Portrait and back, with a finger down.
  await down(3, fire.x, fire.y);
  await page.setViewportSize({ width: 390, height: 844 });
  await wait(600);
  const p = await read(page);
  check(p.paused && !p.fire && await page.isVisible('.ctl-rotate'), 'portrait shows "rotate your phone" and pauses');
  await page.screenshot({ path: `${out}/portrait.png` });
  await cancel();
  await page.setViewportSize({ width: 844, height: 390 });
  await wait(600);
  check(!(await page.isVisible('.ctl-rotate')) && await page.isVisible('.menu-pause'), 'back to landscape waits for a tap');
  await resume();
  check(!(await read(page)).paused, 'and resumes');

  // Page never scrolls or zooms.
  const view = await page.evaluate(() => [scrollX, scrollY, visualViewport.scale]);
  check(view[0] === 0 && view[1] === 0 && view[2] === 1, 'no scroll or zoom', view.join());

  // Layout at the three sizes, plus left-handed.
  for (const [w, h] of [[844, 390], [667, 375], [932, 430]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => window.__game.ctx.player.teleport(window.__game.ctx.level.playerSpawn.position, 0));
    await wait(200);
    await sim(0.2);
    await page.screenshot({ path: `${out}/layout-${w}x${h}.png` });
    const boxes = await page.$$eval('.ctl-btn', (els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    check(boxes.length === 4 && boxes.every((r) => r.width >= 48 && r.height >= 48 && r.left >= 0 && r.right <= w && r.top >= 0 && r.bottom <= h), `buttons on screen at ${w}x${h}`);
  }
  // The largest and smallest buttons.
  for (const [scale, w, h] of [[1.5, 844, 390], [1.5, 667, 375], [0.7, 667, 375]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate((v) => window.__game.ctx.settings.set('buttonScale', v), scale);
    await page.evaluate(() => window.__game.ctx.player.teleport(window.__game.ctx.level.playerSpawn.position, 0));
    await wait(200);
    await sim(0.2);
    await page.screenshot({ path: `${out}/layout-${w}x${h}-scale${scale}.png` });
    const boxes = await page.$$eval('.ctl-btn', (els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    check(boxes.every((r) => r.left >= w * 0.4 && r.right <= w && r.top >= 0 && r.bottom <= h), `scale ${scale} stays clear of the stick side at ${w}x${h}`);
  }
  await page.evaluate(() => window.__game.ctx.settings.set('buttonScale', 1));
  await page.evaluate(() => window.__game.ctx.settings.set('leftHanded', true));
  check((await centre(page, '.ctl-fire')).x < 466, 'left-handed applies live');
  await page.evaluate(() => window.__game.ctx.settings.set('leftHanded', false));
  check(errors.length === 0, 'no page errors', errors.join(' | '));
  await context.close();

  // Desktop: controls hidden, keys move, switching to touch brings them back.
  const desktop = await open(1280, 720, '?room=test&q=low', { hasTouch: false, isMobile: false });
  check(!(await desktop.page.isVisible('.ctl-fire')), 'desktop hides touch controls');
  const z = (await read(desktop.page)).z;
  await desktop.page.keyboard.down('KeyW');
  await desktop.page.waitForFunction((z0) => window.__game.ctx.player.position.z < z0 - 1, z, { timeout: 60000 });
  await desktop.page.keyboard.up('KeyW');
  check(true, 'W walks forward');
  await desktop.page.mouse.click(640, 300);
  await desktop.page.waitForTimeout(300);
  const lock = await desktop.page.evaluate(() => !!document.pointerLockElement);
  const y0 = (await read(desktop.page)).yaw;
  check(lock, 'click takes pointer lock');
  // Headless Chromium reports no movement under pointer lock, so the delta is synthesised.
  await desktop.page.evaluate(() => window.dispatchEvent(new MouseEvent('mousemove', { movementX: 120, movementY: 0 })));
  await desktop.page.waitForFunction((y) => Math.abs(window.__game.ctx.player.yaw - y) > 0.05, y0, { timeout: 60000 });
  check(true, 'mouse looks');
  const swung = await desktop.page.evaluate(() => window.__swings);
  await desktop.page.mouse.down();
  const firing = await read(desktop.page);
  await desktop.page.waitForFunction((n) => window.__swings > n, swung, { timeout: 60000 });
  await desktop.page.mouse.up();
  check(firing.fire && !(await read(desktop.page)).fire, 'left button attacks');
  await desktop.page.mouse.down({ button: 'right' });
  const aiming = await read(desktop.page);
  await desktop.page.mouse.up({ button: 'right' });
  check(!aiming.aim && !aiming.fire, 'right button does nothing');
  await desktop.page.keyboard.down('ShiftLeft');
  await desktop.page.keyboard.down('KeyW');
  check((await read(desktop.page)).sprint, 'Shift+W sprints');
  await desktop.page.keyboard.press('KeyC');
  let d = await read(desktop.page);
  check(d.crouch && !d.sprint, 'C mid-sprint crouches and ends the sprint');
  await desktop.page.keyboard.up('ShiftLeft');
  await desktop.page.keyboard.down('ShiftLeft');
  d = await read(desktop.page);
  check(!d.crouch && d.sprint, 'pressing Shift again sprints and stands up');
  await desktop.page.mouse.down({ button: 'right' });
  await desktop.page.keyboard.down('KeyD');
  d = await read(desktop.page);
  check(!d.aim && d.sprint, 'right button mid-sprint changes nothing');
  await desktop.page.mouse.up({ button: 'right' });
  for (const key of ['KeyD', 'KeyW', 'ShiftLeft']) await desktop.page.keyboard.up(key);
  const space = () => desktop.page.evaluate(() => window.__game.ctx.input.held('jump'));
  await desktop.page.keyboard.down('Space');
  await desktop.page.waitForTimeout(400);
  check(await space(), 'Space holds jump');
  await desktop.page.keyboard.up('Space');
  check(!(await space()), 'and releases it');
  await desktop.page.keyboard.down('Space');
  await desktop.page.evaluate(() => window.dispatchEvent(new Event('blur')));
  check(!(await space()), 'blur releases Space');
  await desktop.page.keyboard.up('Space');
  await desktop.page.keyboard.press('KeyP');
  await desktop.page.keyboard.press('KeyP');
  check((await read(desktop.page)).paused, 'P pauses');
  await desktop.page.keyboard.press('KeyP');
  check(!(await read(desktop.page)).paused, 'P resumes');
  check(desktop.errors.length === 0, 'no desktop errors', desktop.errors.join(' | '));
  await desktop.context.close();

  // ?guns keeps the old controls whole: aiming, reload and swap.
  const guns = await open(844, 390, '?room=test&q=low&guns');
  const gcdp = await guns.context.newCDPSession(guns.page);
  const tapAt = async (selector) => {
    const b = await centre(guns.page, selector);
    await gcdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ id: 1, x: b.x, y: b.y }] });
    await gcdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ id: 1, x: b.x, y: b.y }] });
  };
  check((await guns.page.$$('.ctl-btn')).length === 7 && !!(await guns.page.$('.hud-ammo')), '?guns: seven buttons and the ammunition');
  const fov0 = (await read(guns.page)).fov;
  await tapAt('.ctl-aim');
  await guns.page.waitForFunction((f) => window.__game.ctx.camera.fov < f - 10, fov0, { timeout: 60000 }).catch(() => {});
  const aimed = await read(guns.page);
  check(aimed.aim && aimed.fov < fov0 - 10, '?guns: aim toggles on and zooms', `fov ${aimed.fov.toFixed(1)}`);
  await tapAt('.ctl-aim');
  check(!(await read(guns.page)).aim && guns.errors.length === 0, '?guns: and off, without errors', guns.errors.join(' | '));
  await guns.context.close();

  // Sandboxed iframe: pointer lock refused, so drag to look.
  const refused = await open(1280, 720, '?room=test&q=low', { hasTouch: false, isMobile: false });
  await refused.page.evaluate(() => {
    window.__game.ctx.canvas.requestPointerLock = () => Promise.reject(new Error('refused'));
  });
  await refused.page.mouse.click(640, 300);
  const y2 = (await read(refused.page)).yaw;
  await refused.page.mouse.move(640, 300);
  await refused.page.mouse.down();
  await refused.page.mouse.move(800, 300, { steps: 5 });
  await refused.page.waitForFunction((y) => Math.abs(window.__game.ctx.player.yaw - y) > 0.05, y2, { timeout: 60000 }).catch(() => {});
  const y3 = (await read(refused.page)).yaw;
  await refused.page.mouse.up();
  check(Math.abs(y3 - y2) > 0.05, 'drag looks when pointer lock is refused', (y3 - y2).toFixed(2));
  await refused.context.close();

  // Shot mode: controls visible, never paused.
  const shot = await open(844, 390, '?room=test&q=low&shot=spawn');
  await shot.page.evaluate(() => window.dispatchEvent(new Event('blur')));
  check(await shot.page.isVisible('.ctl-fire') && !(await shot.page.isVisible('.menu-pause')), '?shot shows controls and no overlay');
  await shot.context.close();
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
  await server.close();
}
console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
