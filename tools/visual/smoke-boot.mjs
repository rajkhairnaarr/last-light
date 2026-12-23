/**
 * node tools/visual/smoke-boot.mjs [--port 4104] [--no-build]
 *
 * A game that cannot start must end `shots` and `e2e` quickly, with a non-zero
 * exit and the real message. Tampers with copies of the build to prove it.
 */
import { spawn } from 'node:child_process';
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { bootGame, buildProject, DEFAULT_PORT, launchBrowser, parseArgs, ROOT, startServer, watchErrors } from './server.mjs';

const args = parseArgs(process.argv.slice(2), { port: DEFAULT_PORT, 'no-build': false });
const LIMIT_S = 40; // browser start included, on a loaded machine
if (!args['no-build']) buildProject();
const temp = await mkdtemp(join(tmpdir(), 'smoke-boot-'));
let failures = 0;

const report = (name, ok, detail) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${detail}`);
  if (!ok) failures++;
};

async function tampered(name, edit) {
  const dir = join(temp, name);
  await cp(join(ROOT, 'dist'), dir, { recursive: true });
  const html = await readFile(join(dir, 'index.html'), 'utf8');
  const bundle = join(dir, /<script[^>]+src="\.\/([^"]+)"/.exec(html)[1]);
  await edit(bundle);
  return dir;
}

/** Runs a tool and reports exit code, output and duration. */
function runTool(script, extra) {
  const started = Date.now();
  return new Promise((done) => {
    const child = spawn(process.execPath, [join(ROOT, 'tools/visual', script), '--no-build', '--port', String(args.port), ...extra],
      { cwd: ROOT });
    let output = '';
    child.stdout.on('data', (d) => { output += d; });
    child.stderr.on('data', (d) => { output += d; });
    const stop = setTimeout(() => child.kill('SIGKILL'), LIMIT_S * 2000);
    child.on('close', (code) => {
      clearTimeout(stop);
      done({ code, output, seconds: (Date.now() - started) / 1000 });
    });
  });
}

try {
  const thrown = await tampered('throws', async (file) => {
    await writeFile(file, `throw new Error('injected boot failure');\n${await readFile(file, 'utf8')}`);
  });
  const missing = await tampered('missing', (file) => rm(file));
  for (const [what, dist, expected] of [
    ['throw in bundle', thrown, /injected boot failure/],
    ['missing bundle', missing, /request failed: .*\.js \(HTTP 404\)/],
  ]) {
    for (const [script, extra] of [['shots.mjs', ['--out', join(temp, 'out')]], ['smoke.mjs', []]]) {
      const r = await runTool(script, [...extra, '--dist', dist]);
      report(`${script}, ${what}:`, r.code === 1 && r.seconds < LIMIT_S && expected.test(r.output),
        `exit ${r.code} after ${r.seconds.toFixed(1)} s, message ${expected.test(r.output) ? 'printed' : `missing:\n${r.output}`}`);
    }
  }

  // A script request that dies on the wire rather than answering.
  const server = await startServer(join(ROOT, 'dist'), args.port);
  const browser = await launchBrowser();
  try {
    const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage();
    const watch = watchErrors(page);
    await page.route('**/*.js', (route) => route.abort());
    const started = Date.now();
    const message = await bootGame(page, watch, server.url).then(() => 'started', (e) => e.message);
    const seconds = (Date.now() - started) / 1000;
    report('blocked bundle:', /failed to start/.test(message) && seconds < LIMIT_S, `after ${seconds.toFixed(1)} s: ${message}`);
  } finally {
    await browser.close();
    await server.close();
  }
} finally {
  // Only ever the folder made above.
  await rm(temp, { recursive: true, force: true });
}
if (failures) process.exitCode = 1;
