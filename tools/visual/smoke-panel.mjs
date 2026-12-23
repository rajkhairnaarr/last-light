/**
 * node tools/visual/smoke-panel.mjs [--port 4104] [--no-build] [--shots shots/panel]
 *
 * Drives the look panel with real CDP touches. Above all: scrolling it must never
 * change the grade.
 */
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { bootGame, buildProject, DEFAULT_PORT, launchBrowser, parseArgs, ROOT, startServer, watchErrors } from './server.mjs';

const args = parseArgs(process.argv.slice(2), { port: DEFAULT_PORT, shots: 'shots/panel', 'no-build': false });
const out = resolve(ROOT, args.shots);
if (!args['no-build']) buildProject();
await mkdir(out, { recursive: true });
const server = await startServer(resolve(ROOT, 'dist'), args.port);
const browser = await launchBrowser();
const check = (name, ok, extra = '') => {
  console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : extra);
  if (!ok) process.exitCode = 1;
};
try {
  const options = { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' };
  const ctx = await browser.newContext(options);
  const page = await ctx.newPage();
  const watch = watchErrors(page);
  const errors = watch.errors;
  await bootGame(page, watch, server.url + '?touch=1&menu=0&q=low');
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ id: id + 1, x, y })) });
  const swipe = async (x0, y0, x1, y1) => {
    await touch('touchStart', [[x0, y0]]);
    for (let i = 1; i <= 10; i++) { await touch('touchMove', [[x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10]]); await page.waitForTimeout(16); }
    await touch('touchEnd', []); await page.waitForTimeout(500);
  };
  const panel = page.locator('.dbg');
  const look = () => page.evaluate(() => ({ ...window.__game.ctx.look }));
  const press = async () => { await page.keyboard.press('g'); await page.waitForTimeout(400); };
  check('hidden at start', !(await panel.isVisible()));
  await press(); check('G opens', await panel.isVisible());
  await press(); check('G closes', !(await panel.isVisible()));
  // input system reporting the same press must not toggle twice
  await page.evaluate(() => { const i = window.__game.ctx.input; let edge = false; window.__edge = () => { edge = true; };
    i.consume = (a) => { if (a !== 'debug' || !edge) return false; edge = false; return true; };
    addEventListener('keydown', (e) => { if (e.code === 'KeyG') window.__edge(); }); });
  await press(); check('G with input system toggles once', await panel.isVisible());
  await page.evaluate(() => window.__edge()); await page.waitForTimeout(400);
  check('debug action (three-finger tap) closes', !(await panel.isVisible()));
  await page.evaluate(() => window.__edge()); await page.waitForTimeout(400);
  check('debug action opens', await panel.isVisible());
  await page.evaluate(() => { window.__leak = []; for (const t of ['pointerdown','pointermove','pointerup','touchstart','touchmove','click','keydown']) window.addEventListener(t, () => window.__leak.push(t)); });
  const box = await panel.boundingBox();
  check('panel is on one side, under a third wide', box.width < 844 / 3 && box.x + box.width > 800, JSON.stringify(box));
  await page.screenshot({ path: out + '/panel.png' });

  const body = page.locator('.dbg-body');
  const atTop = () => body.evaluate((e) => { e.scrollTop = 0; });
  // Record every write to the look and every readout change, however brief.
  await page.evaluate(() => {
    const look = window.__game.ctx.look;
    window.__writes = [];
    for (const key of Object.keys(look)) {
      let value = look[key];
      Object.defineProperty(look, key, { enumerable: true, configurable: true, get: () => value,
        set: (v) => { if (v !== value) window.__writes.push(`look.${key}=${v}`); value = v; } });
    }
    new MutationObserver((list) => { for (const m of list) window.__writes.push(`readout ${m.target.textContent}`); })
      .observe(document.querySelector('.dbg-body'), { childList: true, subtree: true });
  });
  const writes = () => page.evaluate(() => window.__writes.splice(0));

  const view = await body.boundingBox();
  const bad = [];
  let tried = 0;
  // dx per 100 px of upward travel: straight, leaning, and close to the diagonal.
  for (const lean of [0, 30, -30, 65, -65]) {
    for (const at of [0.04, 0.35, 0.6, 0.97]) {
      for (const id of ['exposure', 'contrast', 'saturation', 'haze']) {
        await atTop();
        const s = await page.locator(`#dbg-${id}`).boundingBox();
        const x = s.x + s.width * at, y = s.y + s.height / 2;
        const rise = Math.min(130, y - view.y + 40);
        await writes();
        await swipe(x, y, x + (lean * rise) / 100, y - rise);
        const moved = await body.evaluate((e) => e.scrollTop);
        const seen = await writes();
        tried++;
        if (seen.length || moved < 20) bad.push(`${id} at ${at}, lean ${lean}: scrolled ${moved}, ${seen.slice(0, 3).join(', ')}`);
      }
    }
  }
  check(`${tried} vertical swipes from sliders scroll and change nothing`, bad.length === 0, bad.slice(0, 5).join(' | '));
  await body.evaluate((e) => { e.scrollTop = e.scrollHeight; });
  await page.waitForTimeout(300);
  await writes();
  for (const id of ['shadowTint', 'highlightTint']) {
    const s = await page.locator(`#dbg-${id}`).boundingBox();
    await swipe(s.x + s.width / 2, s.y + s.height / 2, s.x + s.width / 2, s.y + 110);
    await body.evaluate((e) => { e.scrollTop = e.scrollHeight; });
  }
  check('swipes from colour swatches change nothing', (await writes()).length === 0);

  await atTop();
  await page.waitForTimeout(300);
  const slider = await page.locator('#dbg-exposure').boundingBox();
  const mid = slider.y + slider.height / 2;
  await swipe(slider.x + 40, mid, slider.x + slider.width - 20, mid);
  const ex = (await look()).exposure;
  check('horizontal drag moves the slider', ex > 2.6, 'exposure ' + ex);
  check('value readout follows', (await page.locator('#dbg-exposure').evaluate((e) => e.parentElement.querySelector('output').textContent)) === ex.toFixed(2));
  await swipe(slider.x + slider.width - 20, mid, slider.x + 60, mid + 14);
  const back = (await look()).exposure;
  check('slightly sloped horizontal drag works', back < 1, 'exposure ' + back);
  await touch('touchStart', [[slider.x + slider.width / 2, mid]]);
  check('touching the track changes nothing until release', (await look()).exposure === back);
  await touch('touchEnd', []);
  await page.waitForTimeout(300);
  const tapped = (await look()).exposure;
  check('plain tap on the track sets the value', Math.abs(tapped - 1.6) < 0.05, 'exposure ' + tapped);
  await page.locator('#dbg-exposure').focus();
  await page.keyboard.press('ArrowRight');
  check('arrow keys step', Math.abs((await look()).exposure - tapped - 0.01) < 1e-6);
  await page.getByRole('button', { name: 'Reset Exposure' }).tap();
  check('row reset', (await look()).exposure === 1);
  await page.locator('#dbg-shadowTint').evaluate((e) => { e.value = '#ff0000'; e.dispatchEvent(new Event('input')); });
  check('colour writes look', (await look()).shadowTint === 0xff0000);

  await page.getByRole('button', { name: 'Copy values' }).tap(); await page.waitForTimeout(300);
  const fallback = await page.locator('.dbg-box').isVisible();
  check('copy without clipboard permission shows result', fallback || (await page.locator('.dbg-note').textContent()) === 'Copied',
    await page.locator('.dbg-note').textContent());
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }));
  await page.getByRole('button', { name: 'Copy values' }).tap();
  const json = await page.locator('.dbg-box').inputValue();
  check('fallback box rests at the start', await page.locator('.dbg-box').evaluate((e) => e.scrollTop === 0));
  check('blocked clipboard falls back to selected text', JSON.parse(json).shadowTint === '#ff0000' &&
    await page.locator('.dbg-box').evaluate((e) => e.selectionEnd - e.selectionStart === e.value.length));
  await page.screenshot({ path: out + '/panel-copy.png' });
  await page.getByRole('button', { name: 'Reset all values' }).tap();
  check('reset all', (await look()).shadowTint === 0x0b1214);
  await page.getByRole('button', { name: 'Paste values' }).tap();
  await page.locator('.dbg-box').fill(json);
  await page.locator('.dbg-box').press('g'); await page.waitForTimeout(400);
  check('typing g in the box does not close', await panel.isVisible());
  await page.locator('.dbg-box').fill(json);
  await page.getByRole('button', { name: 'Apply pasted values' }).tap();
  check('paste applies', (await look()).shadowTint === 0xff0000);

  const head = await page.locator('.dbg-head').boundingBox();
  await swipe(head.x + 30, head.y + 20, 100, head.y + 20);
  check('drag to left side', (await panel.boundingBox()).x < 20);
  await page.evaluate(() => { window.__btn = []; const b = document.querySelector('.dbg-head button'); for (const t of ['pointerdown','pointerup','pointercancel','click']) b.addEventListener(t, () => window.__btn.push(t)); });
  await page.getByRole('button', { name: 'Move to the other side' }).tap();
  await page.waitForTimeout(100);
  check('button moves back', (await panel.boundingBox()).x > 500);

  const leak = await page.evaluate(() => [...new Set(window.__leak)]);
  check('panel events do not reach window (bubble phase)', leak.length === 0, leak.join());

  await page.evaluate(() => window.__game.ctx.state.setPaused(true));
  await page.getByRole('button', { name: 'Close' }).tap();
  check('close button', !(await panel.isVisible()));
  await press(); check('opens while paused', await panel.isVisible());

  const shot = await ctx.newPage(); watchErrors(shot);
  await shot.goto(server.url + '?shot=spawn'); await shot.waitForFunction(() => window.__game?.ready);
  await shot.keyboard.press('g'); await shot.waitForTimeout(300);
  check('absent in ?shot', (await shot.locator('.dbg').count()) === 0);
  check('no errors', errors.length === 0, errors.join('\n'));
} finally {
  await browser.close();
  await server.close();
}
