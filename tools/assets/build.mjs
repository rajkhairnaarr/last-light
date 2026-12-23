// npm run assets [-- --src assets-src --out public/assets --credits CREDITS.md --basis public/basis]
import { copyFile, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { credits, inside, licenceProblems, MAX_FIRST_BYTES, sha256, structureProblems } from './lib.mjs';
import { encodeImage, loadImage, packChannels } from './texture.mjs';
import { buildModel } from './model.mjs';
import { buildAudio } from './audio.mjs';

/** Bump when encoder settings change, so everything is rebuilt. */
const TOOL_VERSION = 1;
const EXT = { texture: 'ktx2', model: 'glb', audio: 'm4a' };
const GENERATED = /\.[0-9a-f]{8}\.(ktx2|glb|m4a)$/;
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Files whose bytes affect an entry: its inputs, plus anything a .gltf refers to. */
async function inputHashes(src, entry) {
  const paths = entry.inputs.map((i) => i.path);
  const hashes = [];
  for (let n = 0; n < paths.length; n++) {
    const full = inside(src, paths[n]);
    if (!existsSync(full)) {
      throw new Error(`${entry.id}: input not found: ${full}\n  Run "node tools/assets/fetch.mjs", or download it from ${entry.sourceUrl}`);
    }
    const data = await readFile(full);
    const declared = entry.inputs[n]?.sha256;
    const actual = sha256(data);
    if (declared && declared !== actual) throw new Error(`${entry.id}: checksum mismatch for ${full}\n  expected ${declared}\n  got      ${actual}`);
    hashes.push(actual);
    if (n === 0 && full.endsWith('.gltf')) {
      const json = JSON.parse(data.toString('utf8'));
      for (const ref of [...(json.buffers ?? []), ...(json.images ?? [])]) {
        if (ref.uri && !ref.uri.startsWith('data:')) paths.push(join(dirname(paths[0]), decodeURIComponent(ref.uri)));
      }
    }
  }
  return hashes;
}

async function convert(src, entry) {
  const main = inside(src, entry.inputs[0].path);
  if (entry.type === 'audio') return buildAudio(main, entry.audio);
  if (entry.type === 'model') return buildModel(main, entry.model);
  const { maxSize = 2048, usage = 'color', pack, quality, codec, flipY = true } = entry.texture ?? {};
  let image;
  if (pack) {
    const resolved = Object.fromEntries(Object.entries(pack).map(([k, v]) => {
      if (typeof v === 'number') return [k, v];
      const [path, channel] = v.split('#');
      return [k, inside(src, path) + (channel ? `#${channel}` : '')];
    }));
    image = await packChannels(resolved, maxSize);
  } else image = await loadImage(main, maxSize);
  // Standalone textures are flipped so UVs behave as with three's TextureLoader.
  return encodeImage(image, { usage: pack ? 'data' : usage, yFlip: flipY, quality, codec });
}

function textureSettings(entry) {
  const t = entry.texture ?? {};
  return {
    colorSpace: !t.pack && (t.usage ?? 'color') === 'color' ? 'srgb' : 'linear',
    wrap: t.wrap ?? 'repeat',
    anisotropy: t.anisotropy ?? 4,
  };
}

export function sizeTable(entries) {
  const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
  const lines = entries.map((e) => `${e.id.padEnd(28)} ${e.type.padEnd(8)} ${e.group.padEnd(7)} ${kb(e.bytes).padStart(12)}`);
  for (const group of ['first', 'stream']) {
    const total = entries.filter((e) => e.group === group).reduce((a, e) => a + e.bytes, 0);
    lines.push(`total ${group.padEnd(39)} ${kb(total).padStart(12)}`);
  }
  return lines.join('\n');
}

export async function build({
  src = join(ROOT, 'assets-src'), out = join(ROOT, 'public/assets'),
  creditsPath = join(ROOT, 'CREDITS.md'), basis = join(ROOT, 'public/basis'),
  maxFirstBytes = MAX_FIRST_BYTES, log = console.log,
} = {}) {
  const manifest = JSON.parse(await readFile(join(src, 'manifest.json'), 'utf8'));
  const problems = structureProblems(manifest);
  if (!problems.length) problems.push(...licenceProblems(manifest.entries));
  if (problems.length) throw new Error(`Asset manifest rejected:\n  ${problems.join('\n  ')}`);

  await mkdir(out, { recursive: true });
  if (basis) {
    await mkdir(basis, { recursive: true });
    const from = dirname(createRequire(import.meta.url).resolve('three/examples/jsm/libs/basis/basis_transcoder.js'));
    for (const f of ['basis_transcoder.js', 'basis_transcoder.wasm']) await copyFile(join(from, f), join(basis, f));
  }

  const built = [];
  const keep = new Set();
  let converted = 0;
  for (const entry of manifest.entries) {
    const config = { v: TOOL_VERSION, type: entry.type, options: entry[entry.type] ?? {}, inputs: await inputHashes(src, entry) };
    const url = `${entry.id}.${sha256(JSON.stringify(config)).slice(0, 8)}.${EXT[entry.type]}`;
    const path = join(out, url);
    if (!existsSync(path)) {
      log(`building ${entry.id}`);
      // Write then rename, so an interrupted build never leaves a half file that looks finished.
      await writeFile(`${path}.tmp`, await convert(src, entry));
      await rename(`${path}.tmp`, path);
      converted++;
    }
    keep.add(url);
    built.push({
      id: entry.id, type: entry.type, url, bytes: (await stat(path)).size, group: entry.group,
      ...(entry.type === 'texture' ? { texture: textureSettings(entry) } : {}),
    });
  }
  for (const file of await readdir(out)) {
    if (GENERATED.test(file) && !keep.has(file)) await rm(join(out, file));
  }
  await writeFile(join(out, 'manifest.json'), JSON.stringify({ version: 1, entries: built }, null, 2) + '\n');
  await writeFile(creditsPath, credits(manifest.entries));

  log(sizeTable(built));
  const first = built.filter((e) => e.group === 'first').reduce((a, e) => a + e.bytes, 0);
  if (first > maxFirstBytes) {
    throw new Error(`Group "first" is ${(first / 1048576).toFixed(1)} MB, over the ${(maxFirstBytes / 1048576).toFixed(0)} MB budget.`);
  }
  return { entries: built, converted };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? resolve(args[i + 1]) : undefined; };
  build({ src: opt('src'), out: opt('out'), creditsPath: opt('credits'), basis: opt('basis') })
    .catch((e) => { console.error(e.message); process.exit(1); });
}
