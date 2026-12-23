/** Build, static server for dist and a headless browser, shared by shots and smoke. */
import { spawnSync } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const DEFAULT_PORT = 4104;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ktx2': 'image/ktx2', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4',
  '.wav': 'audio/wav', '.woff2': 'font/woff2',
};

export function buildProject() {
  const r = spawnSync('npx', ['vite', 'build', '--logLevel', 'warn'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) throw new Error('vite build failed');
}

/** Serves `dir`. Uses `port`, or any free port if that one is taken. */
export async function startServer(dir = join(ROOT, 'dist'), port = DEFAULT_PORT) {
  const base = resolve(dir);
  await stat(join(base, 'index.html')).catch(() => {
    throw new Error(`${base} has no index.html: build first (drop --no-build)`);
  });
  const server = createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path.endsWith('/')) path += 'index.html';
      const file = join(base, path);
      if (!file.startsWith(base + sep)) { res.writeHead(403).end(); return; }
      if (path === '/favicon.ico') { res.writeHead(204).end(); return; }
      const info = await stat(file);
      if (!info.isFile()) throw new Error('not a file');
      res.writeHead(200, {
        'content-type': MIME[extname(file)] ?? 'application/octet-stream',
        'content-length': info.size, 'cache-control': 'no-store',
      });
      createReadStream(file).pipe(res);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  const listen = (p) => new Promise((ok, no) => {
    server.once('error', no);
    server.listen(p, '127.0.0.1', () => { server.off('error', no); ok(); });
  });
  try {
    await listen(port);
  } catch (e) {
    if (e.code !== 'EADDRINUSE') throw e;
    console.warn(`Port ${port} is busy, using a free one.`);
    await listen(0);
  }
  return {
    url: `http://127.0.0.1:${server.address().port}/`,
    close: () => new Promise((ok) => { server.closeAllConnections(); server.close(() => ok()); }),
  };
}

/** Software WebGL2, so it works on a machine with no GPU. */
export function launchBrowser() {
  return chromium.launch({
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
      '--enable-precise-memory-info', '--mute-audio'],
  });
}

/**
 * Collects everything that should fail a run. `errors` fills as the page runs;
 * `failed` resolves at the first one.
 */
export function watchErrors(page) {
  const errors = [];
  let trip;
  const failed = new Promise((r) => { trip = r; });
  const add = (message) => { errors.push(message); trip(); };
  const code = (request) => ['document', 'script'].includes(request.resourceType());
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('404) was received when fetching the script')) add(`console: ${m.text()} ${m.location().url ?? ''}`.trim());
  });
  page.on('pageerror', (e) => add(`page: ${e.stack ?? e.message}`));
  page.on('crash', () => add('page crashed'));
  page.on('requestfailed', (r) => {
    if (code(r)) add(`request failed: ${r.url()} (${r.failure()?.errorText})`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && code(r.request())) add(`request failed: ${r.url()} (HTTP ${r.status()})`);
  });
  return { errors, failed };
}

/**
 * Opens the game and waits for `__game.ready`. Any error before that ends the wait
 * within a second or so, instead of sitting out the (long) timeout.
 */
export async function bootGame(page, watch, url, timeout = 600_000) {
  const ready = (async () => {
    await page.goto(url, { timeout });
    await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout, polling: 250 });
    return page.evaluate(() => window.__game.error);
  })();
  ready.catch(() => {}); // if an error wins the race, this one rejects when the page closes
  const first = await Promise.race([ready, watch.failed.then(() => 'see errors')]);
  if (!first && !watch.errors.length) return;
  await new Promise((r) => setTimeout(r, 1000)); // let related messages arrive
  throw new Error(`Game failed to start: ${first && first !== 'see errors' ? first : watch.errors[0]}`);
}

/** `--flag value` and `--switch` into an object. Unknown flags are an error. */
export function parseArgs(argv, spec) {
  const out = { ...spec };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i].replace(/^--/, '');
    if (!argv[i].startsWith('--') || !(key in spec)) throw new Error(`Unknown argument ${argv[i]}`);
    if (typeof spec[key] === 'boolean') { out[key] = true; continue; }
    const value = argv[++i];
    if (value === undefined) throw new Error(`--${key} needs a value`);
    out[key] = typeof spec[key] === 'number' ? Number(value) : value;
  }
  return out;
}
