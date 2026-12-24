// Title, pause, settings, editor and saves in the built game, with real touches. Run `npm run build` first.
//   node tools/visual/menus-e2e.mjs [screenshot-dir] [part...]     parts: settings editor flow guns desktop screens
// Rendering is switched off between screenshots: these are logic checks on a machine with no GPU.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

const PORT = Number(process.env.PORT ?? 4193);
const out = process.argv[2] ?? 'shots/menus';
const wanted = process.argv.slice(3);
mkdirSync(out, { recursive: true });
const PHONE = [750, 312];

const server = await preview({ preview: { port: PORT, strictPort: true, host: '127.0.0.1' }, logLevel: 'warn' });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  (${detail})` : ''}`);
};

/** One context, one game. `page.reload()` keeps its storage. */
async function open([width, height], options = {}, init, query = '') {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, ...options });
  if (init) await context.addInitScript(init);
  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${m.text()} ${m.location().url}`));
  await page.goto(`http://127.0.0.1:${PORT}/${query}`);
  await ready(page);
  return { context, page, errors };
}
async function ready(page) {
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 300000 });
  await page.evaluate(() => {
    const p = window.__game.ctx.pipeline;
    window.__render = p.render.bind(p);
    p.render = () => {};
  });
}
/** Renders for real just long enough for one picture. */
async function shot(page, name) {
  await page.evaluate(() => { window.__game.ctx.pipeline.render = window.__render; });
  await page.waitForTimeout(900);
  const png = await page.screenshot({ path: `${out}/${name}.png`, timeout: 120000 });
  await page.evaluate(() => { window.__game.ctx.pipeline.render = () => {}; });
  return png;
}

async function hand(page) {
  const cdp = await page.context().newCDPSession(page);
  const fingers = new Map();
  const send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const all = () => [...fingers].map(([id, p]) => ({ id, x: p.x, y: p.y, radiusX: 4, radiusY: 4, force: 1 }));
  return {
    async down(id, x, y) { fingers.set(id, { x, y }); await send('touchStart', all()); },
    async move(id, x, y) { fingers.set(id, { x, y }); await send('touchMove', all()); },
    async up(id) { const p = fingers.get(id); fingers.delete(id); await send('touchEnd', [{ id, ...p }]); },
    async drag(id, from, to, steps = 6) {
      await this.down(id, from.x, from.y);
      for (let i = 1; i <= steps; i++) await this.move(id, from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps);
      await this.up(id);
    },
  };
}

const box = (page, selector) => page.locator(selector).first().evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
});
/** A real finger on the middle of an element. Fails if something else is on top of it. */
async function tap(page, touch, selector) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  // Screens fade in; wait until the target is the thing under the finger.
  await page.waitForTimeout(350);
  const on = await el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    // The drawn game controls take no pointer events: the layer under them does.
    return e === hit || e.contains(hit) || (e.matches('.ctl-btn') && hit?.matches('.ctl-root'));
  });
  if (!on) throw new Error(`${selector} is covered`);
  const b = await box(page, selector);
  await touch.down(9, b.x, b.y);
  await touch.up(9);
  await page.waitForTimeout(120);
}
/** Touches a slider at a fraction of its travel. */
async function slide(page, touch, key, fraction) {
  const sel = `input[data-setting="${key}"]`;
  await page.locator(sel).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const b = await box(page, sel);
  const x = b.left + 15 + (b.w - 30) * fraction;
  await touch.drag(9, { x: b.x, y: b.y }, { x, y: b.y });
  await page.waitForTimeout(150);
}
const read = (page) => page.evaluate(() => {
  const g = window.__game.ctx;
  return {
    phase: g.state.phase, paused: g.state.paused, settings: { ...g.settings.values }, save: { ...g.save.data },
    screen: document.getElementById('ui').dataset.screen ?? 'none',
    pos: [g.player.position.x, g.player.position.y, g.player.position.z],
    camera: [g.camera.position.x, g.camera.position.y, g.camera.position.z], fov: g.camera.fov,
    yaw: g.player.yaw, pitch: g.player.pitch, tier: g.quality.tier, health: g.player.health,
  };
});
const step = (page, seconds) => page.evaluate((s) => { for (let i = 0; i < s * 60; i++) window.__game.engine.step(1 / 60); }, seconds);
/** Visible controls that are too small, off screen or in the lowest 14 px. Scrolled lists are checked for their frame. */
const badTargets = (page) => page.evaluate(() => {
  const bad = [];
  for (const e of document.querySelectorAll('.menu-root button, .menu-root input, .menu-scroll')) {
    if (!e.checkVisibility({ visibilityProperty: true })) continue;
    const r = e.getBoundingClientRect();
    const scroller = e.parentElement.closest('.menu-scroll, .menu-pause .menu-panel');
    if (scroller) { const s = scroller.getBoundingClientRect(); if (r.top < s.top || r.bottom > s.bottom) continue; }
    const small = e.matches('button, input') && (r.width < 47.5 || r.height < 47.5);
    if (small || r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight - 14) {
      bad.push(`${e.className} "${e.textContent.trim().slice(0, 20)}" ${Math.round(r.width)}x${Math.round(r.height)} bottom ${Math.round(r.bottom)}`);
    }
  }
  return bad;
});
const layoutOk = async (page, label) => {
  const bad = await badTargets(page);
  check(bad.length === 0, `${label}: targets 48px+, on screen, clear of the bottom 14px`, bad.slice(0, 4).join(' | '));
};
const run = (name) => !wanted.length || wanted.includes(name);

async function settingsPart() {
  const { context, page, errors } = await open(PHONE);
  const touch = await hand(page);
  let s = await read(page);
  check(s.phase === 'menu' && s.screen === 'title', 'boots into the title menu', `${s.phase} ${s.screen}`);
  check(await page.isVisible('text=LAST LIGHT') && !(await page.isVisible('.ctl-fire')), 'title shows, touch controls hidden');
  check(!(await page.isVisible('.menu-title button:has-text("Continue")')), 'no Continue without a saved run');
  await layoutOk(page, 'title');
  const cam = s.camera;
  await step(page, 2);
  s = await read(page);
  check(Math.hypot(s.camera[0] - cam[0], s.camera[2] - cam[2]) > 0.05, 'title camera drifts');
  await step(page, 13);
  s = await read(page);
  check(Math.hypot(s.camera[0] - cam[0], s.camera[2] - cam[2]) > 5, 'and cuts to another view');

  await tap(page, touch, '.menu-title button:has-text("Credits")');
  check(await page.isVisible('text=Greg Zaal'), 'credits list the assets');
  await layoutOk(page, 'credits');
  await shot(page, 'credits');
  await tap(page, touch, '.menu-credits button:has-text("Back")');

  check(await page.$eval('.ll-perf', (e) => getComputedStyle(e).visibility === 'hidden'), 'frame rate line hidden on menus');
  await tap(page, touch, '.menu-title button:has-text("Settings")');
  check((await read(page)).screen === 'settings', 'Settings opens from the title');
  await slide(page, touch, 'fov', 0);
  await step(page, 0.1);
  check(Math.abs((await read(page)).fov - 50) < 0.01, 'field of view shows behind Settings on the title');
  await slide(page, touch, 'fov', 0.4);
  await layoutOk(page, 'settings');
  const before = (await read(page)).settings;
  const sliders = [['sensitivity', 0.8, 'sensitivity'], ['fov', 1, 'fov'],
    ['volume', 0.2, 'volume'], ['brightness', 1, 'brightness'], ['buttonScale', 1, 'buttonScale'], ['buttonOpacity', 1, 'buttonOpacity']];
  for (const [key, fraction] of sliders) {
    await slide(page, touch, key, fraction);
    const now = (await read(page)).settings[key];
    check(now !== before[key], `${key} slider changes the value by touch`, `${before[key]} -> ${now}`);
  }
  check((await page.$eval('.ctl-root', (e) => e.style.getPropertyValue('--ctl-opacity'))) === '1', 'opacity reaches the controls');
  const fire = await box(page, '.ctl-fire');
  check(fire.w > 95 && fire.bottom <= PHONE[1] - 14, 'bigger buttons apply live and stay above the bottom 14px', `${fire.w.toFixed(0)}px`);
  const max = await page.$eval('input[data-setting="buttonScale"]', (e) => Number(e.max));
  check(max < 1.5 && await page.isVisible('text=This screen fits up to'), 'button size is capped to this screen', `max ${max}`);
  check(await page.isVisible('.ctl-fire'), 'controls are previewed behind Settings');
  for (const key of ['aimAssist', 'autoFire', 'vibration', 'showFps']) {
    const was = (await read(page)).settings[key];
    await tap(page, touch, `[data-setting="${key}"]`);
    check((await read(page)).settings[key] === !was, `${key} switch`);
  }
  check(await page.$eval('.ll-perf', (e) => !e.hidden), 'frame rate is off until switched on here');
  check(!(await page.$('[data-setting="gyro"], [data-setting="aimSensitivity"]')), 'no gun settings with the sword');
  check(await page.isVisible('text=Auto-attack') && !(await page.isVisible('text=Auto-fire')), 'auto-fire is Auto-attack');
  await tap(page, touch, '[data-setting="quality"] [data-value="high"]');
  s = await read(page);
  check(s.settings.quality === 'high' && s.tier === 'high', 'quality applies live', s.tier);
  await tap(page, touch, '[data-setting="quality"] [data-value="medium"]');
  await tap(page, touch, '[data-setting="leftHanded"]');
  const left = await box(page, '.ctl-fire');
  const panel = await box(page, '.menu-settings .menu-panel');
  check(left.x < PHONE[0] / 2 && panel.x > PHONE[0] / 2, 'left-handed moves the buttons, and the panel makes way');
  await shot(page, 'settings-lefthanded');
  await tap(page, touch, '[data-setting="leftHanded"]');
  await tap(page, touch, '[data-setting="leftHanded"]');

  // The list scrolls with a finger.
  await page.$eval('.menu-settings .menu-scroll', (e) => { e.scrollTop = 0; });
  const list = await box(page, '.menu-settings .menu-scroll');
  await touch.drag(9, { x: list.left + 6, y: list.bottom - 20 }, { x: list.left + 6, y: list.top + 20 }, 10);
  await page.waitForTimeout(600);
  const scrolled = await page.$eval('.menu-settings .menu-scroll', (e) => e.scrollTop);
  check(scrolled > 60, 'settings list scrolls by touch', `${scrolled}px`);

  const set = (await read(page)).settings;
  await page.reload();
  await ready(page);
  const after = (await read(page)).settings;
  const keys = Object.keys(set).filter((k) => JSON.stringify(set[k]) !== JSON.stringify(after[k]));
  check(keys.length === 0, 'every setting survives a reload', keys.join());

  // Live values that only show in play.
  await tap(page, touch, '.menu-title button:has-text("Play")');
  // A new run opens in flight, which widens the view: stand on the deck to read it.
  await page.evaluate(() => { const g = window.__game.ctx; g.player.teleport(g.level.playerSpawn.position, g.level.playerSpawn.yaw); });
  await step(page, 1);
  s = await read(page);
  check(Math.abs(s.fov - set.fov) < 0.5, 'field of view is used in play', `${s.fov}`);
  await tap(page, touch, '.ctl-pause');
  await tap(page, touch, '.menu-pause button:has-text("Settings")');
  await slide(page, touch, 'fov', 0);
  s = await read(page);
  check(s.paused && Math.abs(s.fov - 50) < 0.01, 'field of view changes the paused view at once', `${s.fov}`);
  await slide(page, touch, 'brightness', 0);
  const dim = await shot(page, 'brightness-low');
  await slide(page, touch, 'brightness', 1);
  const lit = await shot(page, 'brightness-high');
  const mean = (png) => page.evaluate(async (data) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const c = document.createElement('canvas');
    // The right-hand side: world only, no panel.
    c.width = 200; c.height = 200;
    const g = c.getContext('2d');
    g.drawImage(img, img.width - 260, 40, 200, 200, 0, 0, 200, 200);
    const d = g.getImageData(0, 0, 200, 200).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
    return sum / (d.length / 4) / 3;
  }, png.toString('base64'));
  const [a, b] = [await mean(dim), await mean(lit)];
  check(b > a + 8, 'brightness changes the picture', `${a.toFixed(0)} -> ${b.toFixed(0)}`);
  await tap(page, touch, '.menu-settings button:has-text("Back")');
  check((await read(page)).screen === 'pause', 'Back returns to the pause menu');
  await tap(page, touch, '.menu-pause button:has-text("Resume")');

  await tap(page, touch, '.ctl-pause');
  await tap(page, touch, '.menu-pause button:has-text("Settings")');
  // Reset, with its confirm.
  await tap(page, touch, 'button:has-text("Reset all settings")');
  await layoutOk(page, 'confirm');
  await tap(page, touch, '.menu-confirm button:has-text("Cancel")');
  check((await read(page)).settings.quality === 'medium', 'Cancel keeps the settings');
  await tap(page, touch, 'button:has-text("Reset all settings")');
  await tap(page, touch, '.menu-confirm button.primary');
  s = await read(page);
  check(s.settings.quality === 'auto' && s.settings.fov === 62 && !s.settings.gyro && !s.settings.showFps, 'Reset restores the defaults');
  check(errors.length === 0, 'no errors (settings)', errors.join(' | '));
  await context.close();
}

/** ?guns: the settings and the gyro that only a gun has. */
async function gunsPart() {
  const { context, page, errors } = await open(PHONE, {}, undefined, '?guns');
  const touch = await hand(page);
  await tap(page, touch, '.menu-title button:has-text("Settings")');
  const before = (await read(page)).settings.aimSensitivity;
  await slide(page, touch, 'aimSensitivity', 0.8);
  check((await read(page)).settings.aimSensitivity !== before, 'aimSensitivity slider changes the value by touch');
  check(await page.isVisible('text=Auto-fire'), 'auto-fire keeps its name with guns');
  await tap(page, touch, '[data-setting="gyro"]');
  check((await read(page)).settings.gyro, 'gyro switches on (no permission prompt outside iOS)');
  await tap(page, touch, '.menu-settings button:has-text("Back")');
  await tap(page, touch, '.menu-title button:has-text("Play")');
  await step(page, 0.5);

  // Gyro: only while aiming.
  const tilt = (alpha) => page.evaluate(async (alpha) => {
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: 90, gamma: 0 }));
    await new Promise((r) => setTimeout(r, 30));
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha, beta: 90, gamma: 0 }));
    window.__game.engine.step(1 / 60);
  }, alpha);
  let yaw = (await read(page)).yaw;
  await tilt(-5);
  check(Math.abs((await read(page)).yaw - yaw) < 1e-6, 'gyro does nothing when not aiming');
  await tap(page, touch, '.ctl-aim');
  yaw = (await read(page)).yaw;
  await tilt(-5);
  const turned = (await read(page)).yaw - yaw;
  check(turned < -0.04, 'gyro turns the view while aiming, turning right with the phone', turned.toFixed(3));
  check(errors.length === 0, 'no errors (guns)', errors.join(' | '));
  await context.close();
}

async function editorPart() {
  const { context, page, errors } = await open(PHONE);
  const touch = await hand(page);
  await tap(page, touch, '.menu-title button:has-text("Settings")');
  await tap(page, touch, 'button:has-text("Edit button positions")');
  check((await read(page)).screen === 'editor', 'editor opens');
  await layoutOk(page, 'editor');
  await shot(page, 'editor');
  const h = (id) => box(page, `[data-handle="${id}"]`);
  const fire = await h('fire');
  await touch.drag(1, fire, { x: fire.x - 230, y: fire.y - 60 });
  let s = await read(page);
  const moved = await h('fire');
  check(s.settings.buttonOffsets.fire && Math.abs(moved.x - (fire.x - 230)) < 2, 'drag moves a button and saves it');
  const jump = await h('jump');
  const crouch = await h('crouch');
  await touch.drag(1, jump, crouch);
  const back = await h('jump');
  s = await read(page);
  check(Math.abs(back.x - jump.x) < 1 && Math.abs(back.y - jump.y) < 1 && !s.settings.buttonOffsets.jump, 'dropping on another button snaps back');
  await touch.drag(1, jump, { x: jump.x + 500, y: jump.y + 500 });
  const edge = await h('jump');
  check(edge.right <= PHONE[0] + 0.5 && edge.bottom <= PHONE[1] - 13.5, 'cannot leave the safe area', `bottom ${edge.bottom.toFixed(0)}`);
  const stick = await h('stick');
  await touch.drag(1, stick, { x: 600, y: 232 });
  const st = await h('stick');
  check(st.x <= PHONE[0] * 0.4 + 0.5 && (await read(page)).settings.buttonOffsets.stick, 'the stick moves but stays on its side', `x ${st.x.toFixed(0)}`);
  // Two thumbs at once.
  check(!(await page.$('[data-handle="aim"], [data-handle="reload"], [data-handle="swap"]')), 'no gun buttons to place');
  const hop = await h('jump');
  await touch.drag(1, hop, { x: 500, y: 100 });
  const up2 = await h('jump');
  const low = await h('crouch');
  await touch.down(1, up2.x, up2.y);
  await touch.down(2, low.x, low.y);
  await touch.move(1, up2.x - 40, up2.y);
  await touch.move(2, low.x - 160, low.y - 20);
  await touch.up(1);
  await touch.up(2);
  s = await read(page);
  check(s.settings.buttonOffsets.jump && s.settings.buttonOffsets.crouch, 'two fingers drag two buttons');
  await tap(page, touch, '.menu-editor button:has-text("Done")');
  const live = await box(page, '.ctl-fire');
  check((await read(page)).screen === 'settings' && Math.abs(live.x - moved.x) < 2 && Math.abs(live.y - moved.y) < 2, 'Done returns, the real control is where it was put');
  await page.reload();
  await ready(page);
  await tap(page, touch, '.menu-title button:has-text("Play")');
  check(Math.abs((await box(page, '.ctl-fire')).x - moved.x) < 2, 'positions survive a reload');
  await shot(page, 'playing-custom');
  await tap(page, touch, '.ctl-pause');
  await tap(page, touch, '.menu-pause button:has-text("Settings")');
  await tap(page, touch, '[data-setting="leftHanded"]');
  check((await box(page, '.ctl-fire')).x < PHONE[0] / 2, 'custom positions mirror with the hand');
  await tap(page, touch, 'button:has-text("Edit button positions")');
  const lf = await h('fire');
  // Sideways: straight down, the larger attack button would meet the stick and rightly snap back.
  await touch.drag(1, lf, { x: lf.x - 30, y: lf.y });
  check(Math.abs((await h('fire')).x - (lf.x - 30)) < 2, 'editor works left-handed');
  await touch.drag(1, await h('stick'), { x: 100, y: 100 });
  check((await h('stick')).x >= PHONE[0] * 0.6 - 0.5, 'left-handed stick stays on the right');
  await shot(page, 'editor-lefthanded');
  await tap(page, touch, '.menu-editor button:has-text("Reset")');
  s = await read(page);
  check(Object.keys(s.settings.buttonOffsets).length === 0, 'Reset clears the positions');
  check(errors.length === 0, 'no errors (editor)', errors.join(' | '));
  await context.close();
}

async function flowPart() {
  const { context, page, errors } = await open(PHONE);
  const touch = await hand(page);
  await tap(page, touch, '.menu-title button:has-text("Play")');
  let s = await read(page);
  check(s.phase === 'playing' && !s.paused && s.screen === 'none' && await page.isVisible('.ctl-fire'), 'Play starts with controls');
  await step(page, 0.5);
  const spawn = (await read(page)).pos;
  await touch.down(1, 120, 230);
  await touch.move(1, 120, 180);
  await step(page, 1);
  await touch.up(1);
  s = await read(page);
  check(Math.hypot(s.pos[0] - spawn[0], s.pos[2] - spawn[2]) > 1, 'and the player walks');

  await tap(page, touch, '.ctl-pause');
  s = await read(page);
  check(s.paused && s.screen === 'pause' && !(await page.isVisible('.ctl-fire')), 'pause button opens the pause menu');
  await layoutOk(page, 'pause');
  await shot(page, 'pause');
  const r = await box(page, '.menu-pause button:has-text("Resume")');
  await touch.down(1, r.x, r.y);
  await touch.down(2, r.x + 200, r.y);
  await touch.down(3, r.x + 240, r.y + 30);
  for (const id of [1, 2, 3]) await touch.up(id);
  await page.waitForTimeout(400);
  check((await read(page)).paused, 'a three-finger tap does not resume');
  await tap(page, touch, '.menu-pause button:has-text("Resume")');
  check(!(await read(page)).paused, 'Resume resumes');

  const fire = await box(page, '.ctl-fire');
  await touch.down(1, fire.x, fire.y);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  s = await read(page);
  check(s.paused && s.screen === 'pause' && !(await page.evaluate(() => window.__game.ctx.input.held('fire'))), 'blur releases and pauses');
  await touch.up(1);
  await tap(page, touch, '.menu-pause button:has-text("Resume")');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
  });
  check((await read(page)).paused, 'a hidden tab pauses');
  check(await page.evaluate(() => !!document.fullscreenElement), 'Play asked for fullscreen');
  // Chromium will not resize a fullscreen window.
  await page.evaluate(() => document.exitFullscreen());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  check(await page.isVisible('.ctl-rotate'), 'portrait asks to rotate');
  await page.screenshot({ path: `${out}/portrait.png` });
  await page.setViewportSize({ width: PHONE[0], height: PHONE[1] });
  await page.waitForTimeout(600);
  check(!(await page.isVisible('.ctl-rotate')) && (await read(page)).screen === 'pause', 'back to landscape shows the pause menu');

  await tap(page, touch, '.menu-pause button:has-text("Restart")');
  check((await read(page)).paused, 'Restart asks first, also with no saved run');
  await tap(page, touch, '.menu-confirm button.primary');
  s = await read(page);
  check(!s.paused && s.phase === 'playing' && Math.hypot(s.pos[0] - spawn[0], s.pos[2] - spawn[2]) < 0.3, 'Restart goes back to the spawn');

  // Quit and continue from a checkpoint.
  const checkpoint = await page.evaluate(() => {
    const g = window.__game.ctx;
    const i = g.level.checkpoints.length - 1;
    g.save.update({ checkpoint: i, runTime: 80 });
    const p = g.level.checkpoints[i].position;
    return [p.x, p.y, p.z];
  });
  await tap(page, touch, '.ctl-pause');
  await tap(page, touch, '.menu-pause button:has-text("Quit")');
  await tap(page, touch, '.menu-confirm button:has-text("Cancel")');
  check((await read(page)).phase === 'playing', 'Quit asks first');
  await tap(page, touch, '.menu-pause button:has-text("Quit")');
  await tap(page, touch, '.menu-confirm button.primary');
  s = await read(page);
  check(s.phase === 'menu' && !s.paused && s.screen === 'title' && s.save.checkpoint >= 0, 'Quit reaches the title and keeps the checkpoint');
  check(await page.isVisible('.menu-title button:has-text("Continue")'), 'Continue is offered');
  await layoutOk(page, 'title with Continue');
  await shot(page, 'title-continue');
  await page.reload();
  await ready(page);
  await tap(page, touch, '.menu-title button:has-text("Continue")');
  s = await read(page);
  check(s.phase === 'playing' && Math.hypot(s.pos[0] - checkpoint[0], s.pos[2] - checkpoint[2]) < 0.3, 'Continue after a reload starts at the checkpoint');
  await tap(page, touch, '.ctl-pause');
  await tap(page, touch, '.menu-pause button:has-text("Quit")');
  await tap(page, touch, '.menu-confirm button.primary');
  await tap(page, touch, '.menu-title button:has-text("Play")');
  await tap(page, touch, '.menu-confirm button.primary');
  s = await read(page);
  check(s.phase === 'playing' && s.save.checkpoint === -1, 'Play starts a new run after asking');
  check(errors.length === 0, 'no errors (flow)', errors.join(' | '));
  await context.close();

  const still = await open(PHONE, { reducedMotion: 'reduce' });
  const a = (await read(still.page)).camera;
  await step(still.page, 14);
  check(JSON.stringify((await read(still.page)).camera) === JSON.stringify(a), 'reduced motion holds the title camera still');
  await still.context.close();

  const blocked = await open(PHONE, {}, () => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
  });
  const t = await hand(blocked.page);
  await tap(blocked.page, t, '.menu-title button:has-text("Settings")');
  await tap(blocked.page, t, '[data-setting="autoFire"]');
  check((await read(blocked.page)).settings.autoFire && blocked.errors.length === 0, 'blocked storage: still plays and sets', blocked.errors.join(' | '));
  await blocked.context.close();
}

async function desktopPart() {
  const { context, page, errors } = await open([1280, 720], { hasTouch: false, isMobile: false });
  const focused = () => page.evaluate(() => document.activeElement?.textContent ?? '');
  check((await focused()) === 'Play', 'desktop: Play has focus');
  await page.keyboard.press('ArrowDown');
  check((await focused()) === 'Free roam', 'arrows move focus');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  check((await read(page)).screen === 'settings', 'Enter opens Settings');
  check(!(await page.$('[data-setting="gyro"]')), 'desktop: no gyro with the sword');
  for (const key of ['buttonScale', 'leftHanded']) {
    check(await page.$eval(`[data-setting="${key}"]`, (e) => e.disabled), `desktop: ${key} is disabled`);
  }
  check(await page.isVisible('text=For touch screens'), 'with the reason');
  await page.focus('input[data-setting="fov"]');
  await page.keyboard.press('ArrowRight');
  check((await read(page)).settings.fov === 63, 'arrow keys drive a slider');
  await page.focus('[data-setting="showFps"]');
  await page.keyboard.press('Space');
  check((await read(page)).settings.showFps, 'Space flips a switch');
  await page.focus('[data-setting="quality"] [aria-checked="true"]');
  await page.keyboard.press('ArrowRight');
  check((await read(page)).settings.quality === 'low', 'arrows choose a quality');
  check((await page.$$eval('.menu-settings input, .menu-settings [role="switch"], .menu-settings [role="radiogroup"]',
    (els) => els.filter((e) => !e.getAttribute('aria-labelledby')).length)) === 0, 'every control is labelled');
  await shot(page, 'desktop-settings');
  await page.keyboard.press('Escape');
  check((await read(page)).screen === 'title', 'Escape goes back');
  await shot(page, 'desktop-title');
  await page.focus('.menu-title button:has-text("Play")');
  await page.keyboard.press('Enter');
  check((await read(page)).phase === 'playing', 'Enter plays');
  await page.keyboard.press('KeyP');
  check((await read(page)).screen === 'pause', 'P pauses');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  let s = await read(page);
  check(s.screen === 'pause' && s.paused, 'Escape in Settings goes back to Paused, not into play');
  await page.keyboard.press('Escape');
  s = await read(page);
  check(!s.paused && s.screen === 'none', 'Escape resumes');
  check(errors.length === 0, 'no desktop errors', errors.join(' | '));
  await context.close();
}

/** Every screen at every size, for looking at. */
async function screensPart() {
  for (const [w, h] of [PHONE, [667, 375], [844, 390], [932, 430], [1280, 720]]) {
    const { context, page } = await open([w, h]);
    const touch = await hand(page);
    const size = `${w}x${h}`;
    await page.evaluate(() => window.__game.ctx.save.update({ checkpoint: 1 }));
    await page.reload();
    await ready(page);
    await layoutOk(page, `${size} title`);
    await shot(page, `${size}-title`);
    await tap(page, touch, '.menu-title button:has-text("Settings")');
    await layoutOk(page, `${size} settings`);
    await shot(page, `${size}-settings`);
    await tap(page, touch, 'button:has-text("Edit button positions")');
    await layoutOk(page, `${size} editor`);
    await shot(page, `${size}-editor`);
    await tap(page, touch, '.menu-editor button:has-text("Done")');
    await tap(page, touch, '.menu-settings button:has-text("Back")');
    await tap(page, touch, '.menu-title button:has-text("Continue")');
    const boxes = await page.$$eval('.ctl-btn', (els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    check(boxes.every((r) => r.width >= 48 && r.bottom <= h - 14 && r.right <= w && r.top >= 0), `${size}: touch buttons clear of the bottom 14px`);
    await shot(page, `${size}-playing`);
    await tap(page, touch, '.ctl-pause');
    await layoutOk(page, `${size} pause`);
    await shot(page, `${size}-pause`);
    await tap(page, touch, '.menu-pause button:has-text("Quit")');
    await layoutOk(page, `${size} confirm`);
    await shot(page, `${size}-confirm`);
    await context.close();
  }
}

try {
  for (const [name, part] of [['settings', settingsPart], ['editor', editorPart], ['flow', flowPart], ['guns', gunsPart], ['desktop', desktopPart], ['screens', screensPart]]) {
    if (run(name)) await part();
  }
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
  await server.close();
}
console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
