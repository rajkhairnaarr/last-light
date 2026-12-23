/**
 * npm run e2e -- [--port 4104] [--room level|test|both] [--seconds 20] [--no-build] [--dist dist]
 *
 * Plays the game with real multitouch (CDP), resizes, goes portrait and back.
 * It asserts only things that must hold whatever the controls do: no errors, a sane
 * player, a running loop, and memory that stops growing.
 */
import { bootGame, buildProject, DEFAULT_PORT, launchBrowser, parseArgs, ROOT, startServer, watchErrors } from './server.mjs';
import { resolve } from 'node:path';

const args = parseArgs(process.argv.slice(2), {
  port: DEFAULT_PORT, room: 'both', seconds: 20, dist: 'dist', 'no-build': false,
});
const SLOW = 600_000;
const SIZE = { width: 844, height: 390 };
// After warm-up, a second round of the same play may not add more than this.
const GROWTH = { heapMB: 12, textures: 4, geometries: 8 };

/** Records every pointer, to prove the touches arrived and overlapped. */
function countPointers() {
  const down = new Set();
  window.__pointers = { downs: 0, maxAtOnce: 0 };
  addEventListener('pointerdown', (e) => {
    down.add(e.pointerId);
    window.__pointers.downs++;
    window.__pointers.maxAtOnce = Math.max(window.__pointers.maxAtOnce, down.size);
  }, true);
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, (e) => down.delete(e.pointerId), true);
}

async function play(page, cdp, seconds, failures) {
  const send = (type, points) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: points.map(([id, x, y]) => ({ id, x: Math.round(x), y: Math.round(y) })),
  });
  const { width: w, height: h } = page.viewportSize();
  const end = Date.now() + seconds * 1000;
  for (let round = 0; Date.now() < end; round++) {
    // Left thumb: joystick. Right thumb: look. Third finger: the fire corner.
    const left = [1, w * 0.17, h * 0.72], right = [2, w * 0.66, h * 0.45], fire = [3, w * 0.86, h * 0.7];
    await send('touchStart', [left]);
    await send('touchStart', [left, right]);
    const angle = (round * Math.PI) / 2;
    for (let i = 1; i <= 10 && Date.now() < end; i++) {
      left[1] = w * 0.17 + Math.sin(angle) * i * 9;
      left[2] = h * 0.72 - Math.cos(angle) * i * 9;
      right[1] += (round % 2 ? -1 : 1) * 14;
      right[2] += (i % 2 ? 4 : -4);
      await send('touchMove', i > 3 && i < 8 ? [left, right, fire] : [left, right]);
      await page.waitForTimeout(80);
    }
    await send('touchEnd', []);
    // A tap where jump or reload usually sits.
    await send('touchStart', [[4, w * (round % 2 ? 0.93 : 0.76), h * (round % 2 ? 0.55 : 0.84)]]);
    await page.waitForTimeout(60);
    await send('touchEnd', []);
    await checkPlayer(page, failures, `round ${round}`);
  }
}

async function checkPlayer(page, failures, when) {
  const bad = await page.evaluate(() => {
    const { player, camera, state } = window.__game.ctx;
    const values = {
      x: player.position.x, y: player.position.y, z: player.position.z,
      yaw: player.yaw, pitch: player.pitch,
      cameraX: camera.position.x, cameraY: camera.position.y, cameraZ: camera.position.z,
    };
    const broken = Object.entries(values).filter(([, v]) => !Number.isFinite(v)).map(([k]) => k);
    if (player.position.y < -20) broken.push('fell out of the world');
    if (window.__game.error) broken.push(window.__game.error);
    return { broken, phase: state.phase };
  });
  if (bad.broken.length) failures.push(`${when} (${bad.phase}): ${bad.broken.join(', ')}`);
}

/** Puts the game back into play if a menu or an auto-pause took over. */
const resume = (page) => page.evaluate(() => {
  const { state } = window.__game.ctx;
  state.setPaused(false);
  if (state.phase !== 'playing') state.setPhase('playing');
});

async function measure(page, cdp) {
  await cdp.send('HeapProfiler.collectGarbage');
  await cdp.send('HeapProfiler.collectGarbage');
  const { usedSize } = await cdp.send('Runtime.getHeapUsage');
  const s = await page.evaluate(() => window.__game.stats());
  return { heapMB: usedSize / 1048576, textures: s.textures, geometries: s.geometries };
}

/** Waits for `n` rendered frames; fails if the loop has stopped. */
const frames = (page, n = 2) => page.evaluate((count) => new Promise((done, fail) => {
  const stuck = setTimeout(() => fail(new Error('no animation frames for 120 s')), 120_000);
  const next = (left) => {
    if (left) requestAnimationFrame(() => next(left - 1));
    else { clearTimeout(stuck); done(); }
  };
  next(count);
}), n);

async function run(browser, url, room) {
  const context = await browser.newContext({ viewport: SIZE, deviceScaleFactor: 1, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await context.addInitScript(countPointers);
  const page = await context.newPage();
  page.setDefaultTimeout(SLOW);
  const watch = watchErrors(page);
  const failures = [];
  try {
    await bootGame(page, watch, `${url}?touch=1&menu=0&q=low${room === 'test' ? '&room=test' : ''}`, SLOW);
    const cdp = await context.newCDPSession(page);
    const half = args.seconds / 2;

    // First tap: audio unlock and any start screen.
    await page.touchscreen.tap(SIZE.width / 2, SIZE.height * 0.6);
    await resume(page);
    const startTime = await page.evaluate(() => window.__game.ctx.time);

    await play(page, cdp, half, failures);

    await page.setViewportSize({ width: 932, height: 430 });
    await frames(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await frames(page, 4);
    await checkPlayer(page, failures, 'portrait');
    await page.setViewportSize(SIZE);
    await frames(page, 4);
    const sized = await page.evaluate(() => {
      const c = window.__game.ctx.canvas;
      return { cssW: c.clientWidth, cssH: c.clientHeight, aspect: window.__game.ctx.camera.aspect };
    });
    if (sized.cssW !== SIZE.width || sized.cssH !== SIZE.height || Math.abs(sized.aspect - SIZE.width / SIZE.height) > 0.01) {
      failures.push(`did not recover from rotation: ${JSON.stringify(sized)}`);
    }
    await resume(page);

    const before = await measure(page, cdp);
    await play(page, cdp, half, failures);
    await resume(page);
    await frames(page);
    const after = await measure(page, cdp);

    for (const key of Object.keys(GROWTH)) {
      if (after[key] - before[key] > GROWTH[key]) {
        failures.push(`${key} grew from ${before[key].toFixed(1)} to ${after[key].toFixed(1)}`);
      }
    }
    const elapsed = (await page.evaluate(() => window.__game.ctx.time)) - startTime;
    if (!(elapsed > 0.5)) failures.push(`simulation did not advance (${elapsed} s)`);
    const pointers = await page.evaluate(() => window.__pointers);
    if (pointers.maxAtOnce < 3) failures.push(`multitouch not delivered: ${JSON.stringify(pointers)}`);
    const end = await page.evaluate(() => {
      const p = window.__game.ctx.player.position;
      return [p.x, p.y, p.z].map((v) => Math.round(v * 100) / 100);
    });
    console.log(`  ${room}: ${elapsed.toFixed(1)} s simulated, ${pointers.downs} touches (${pointers.maxAtOnce} at once), ` +
      `player at ${end.join(', ')}, heap ${before.heapMB.toFixed(1)} -> ${after.heapMB.toFixed(1)} MB, ` +
      `textures ${before.textures} -> ${after.textures}, geometries ${before.geometries} -> ${after.geometries}`);
  } catch (e) {
    failures.push(e.message);
  } finally {
    await context.close();
  }
  return [...failures, ...watch.errors].map((f) => `${room}: ${f}`);
}

if (!['level', 'test', 'both'].includes(args.room)) throw new Error('--room is level, test or both');
if (!args['no-build']) buildProject();
const server = await startServer(resolve(ROOT, args.dist), args.port);
const browser = await launchBrowser();
const failed = [];
try {
  for (const room of args.room === 'both' ? ['level', 'test'] : [args.room]) {
    failed.push(...await run(browser, server.url, room));
  }
} finally {
  await browser.close();
  await server.close();
}
if (failed.length) {
  console.error(`\ne2e FAILED\n${failed.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log('\ne2e passed');
}
