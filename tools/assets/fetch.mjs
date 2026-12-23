// node tools/assets/fetch.mjs [--src assets-src]
// Downloads every input that has a url into assets-src/downloads/, with a checksum. Never substitutes.
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inside, sha256, structureProblems } from './lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

async function download(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(120_000), headers: { 'User-Agent': 'asset-fetch' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  // A block or login page arrives as HTML with status 200.
  if (/text\/html/i.test(res.headers.get('content-type') ?? '')) throw new Error('got an HTML page, not the file');
  return Buffer.from(await res.arrayBuffer());
}

/** Returns the list of files that could not be fetched. Checksums are pinned in checksums.json. */
export async function fetchAll({ src = join(ROOT, 'assets-src'), log = console.log } = {}) {
  const manifest = JSON.parse(await readFile(join(src, 'manifest.json'), 'utf8'));
  const problems = structureProblems(manifest);
  if (problems.length) throw new Error(problems.join('\n'));
  const lockPath = join(src, 'checksums.json');
  const lock = existsSync(lockPath) ? JSON.parse(await readFile(lockPath, 'utf8')) : {};
  const failed = [];
  let pinned = false;

  for (const entry of manifest.entries) {
    for (const input of entry.inputs) {
      if (!input.url) continue;
      const path = inside(src, input.path);
      const want = input.sha256 ?? lock[input.path];
      const report = (reason) => {
        failed.push({ entry: entry.id, path, url: input.url, page: entry.sourceUrl, reason });
        log([
          `COULD NOT GET ${basename(path)} for "${entry.id}": ${reason}`,
          `  page:      ${entry.sourceUrl}`,
          `  file:      ${input.url}`,
          `  save it to: ${path}`,
        ].join('\n'));
      };
      try {
        const have = existsSync(path);
        const data = have ? await readFile(path) : await download(input.url);
        const actual = sha256(data);
        if (want && actual !== want) { report(`checksum mismatch (expected ${want}, got ${actual})`); continue; }
        if (!have) {
          await mkdir(dirname(path), { recursive: true });
          await writeFile(`${path}.part`, data);
          await rename(`${path}.part`, path);
          log(`fetched ${input.path}`);
        }
        if (!input.sha256 && lock[input.path] !== actual) { lock[input.path] = actual; pinned = true; }
      } catch (e) {
        report(e.cause?.message ? `${e.message} (${e.cause.message})` : e.message);
      }
    }
  }
  if (pinned) await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
  return failed;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  // Node's fetch only honours HTTPS_PROXY when asked to at start-up.
  if ((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
    const r = spawnSync(process.execPath, process.argv.slice(1), { stdio: 'inherit', env: { ...process.env, NODE_USE_ENV_PROXY: '1' } });
    process.exit(r.status ?? 1);
  }
  const i = process.argv.indexOf('--src');
  fetchAll({ src: i >= 0 ? resolve(process.argv[i + 1]) : undefined }).then((failed) => {
    if (failed.length) { console.error(`\n${failed.length} file(s) missing. Nothing was substituted.`); process.exit(1); }
  }).catch((e) => { console.error(e.message); process.exit(1); });
}
