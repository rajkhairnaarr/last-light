// npm run build:link: dist-link/, a copy of the game for hosts that serve web image types only.
// Textures become WebP (GPU-compressed KTX2 stays in the normal build, it uses less memory on a phone).
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { inside, sha256 } from './assets/lib.mjs';
import { loadImage, packChannels, planeAtlas } from './assets/texture.mjs';

const root = resolve(import.meta.dirname, '..');
const src = join(root, 'assets-src');
const out = join(root, 'dist-link');
await rm(out, { recursive: true, force: true });
await cp(join(root, 'dist'), out, { recursive: true });
// No service worker, texture decoder or install icons there.
const decoder = (await readdir(join(out, 'assets'))).filter((f) => f.startsWith('basis_transcoder-')).map((f) => `assets/${f}`);
for (const f of ['sw.js', 'basis', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', ...decoder]) await rm(join(out, f), { recursive: true, force: true });

/** Grey planes, so lossy coding cannot bleed one channel into another. 97: over 46 dB on every channel. */
const PLANE_QUALITY = 97;
/** Channels no shader reads: a flat value costs next to nothing. The beach takes slopes and tone only (render/ground.ts). */
const UNUSED = { sand: { b: 128 } };

const sources = JSON.parse(await readFile(join(src, 'manifest.json'), 'utf8')).entries;
const path = join(out, 'assets/manifest.json');
const manifest = JSON.parse(await readFile(path, 'utf8'));
let total = 0;
await Promise.all(manifest.entries.map(async (entry) => {
  if (entry.type !== 'texture') throw new Error(`${entry.id}: this host serves no ${entry.type} files yet`);
  const source = sources.find((s) => s.id === entry.id);
  const { maxSize = 2048, pack, flipY = true } = source.texture ?? {};
  let data;
  if (pack) {
    const spec = { ...pack, ...UNUSED[entry.id] };
    const image = await packChannels(Object.fromEntries(Object.entries(spec).map(([k, v]) => [k, typeof v === 'number' ? v : inside(src, v.split('#')[0]) + (v.includes('#') ? `#${v.split('#')[1]}` : '')])), maxSize);
    // Flip the picture first, so the planes are cut from it the right way up.
    if (flipY) image.data = await sharp(image.data, { raw: { width: image.width, height: image.height, channels: 4 } }).flip().raw().toBuffer();
    const atlas = planeAtlas(image);
    data = await sharp(atlas.data, { raw: { width: atlas.width, height: atlas.height, channels: 1 } }).webp({ quality: PLANE_QUALITY, effort: 6 }).toBuffer();
    entry.texture.layout = 'planes';
  } else {
    const image = await loadImage(inside(src, source.inputs[0].path), maxSize);
    let img = sharp(image.data, { raw: { width: image.width, height: image.height, channels: 4 } });
    if (flipY) img = img.flip();
    data = await img.removeAlpha().webp({ quality: 92, smartSubsample: true }).toBuffer();
  }
  await rm(join(out, 'assets', entry.url));
  // Named after its own bytes: a new encoding must never be mistaken for a cached older one.
  entry.url = `${entry.id}.${sha256(data).slice(0, 8)}.webp`;
  entry.bytes = data.length;
  total += data.length;
  await writeFile(join(out, 'assets', entry.url), data);
}));
await writeFile(path, JSON.stringify(manifest, null, 2) + '\n');
console.log(`dist-link ready, textures ${(total / 1048576).toFixed(1)} MB`);
