// npm run build:link: dist-link/, a copy of the game for hosts that serve web image types only.
// Textures become WebP (GPU-compressed KTX2 stays in the normal build, it uses less memory on a phone).
import { cp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { inside } from './assets/lib.mjs';
import { loadImage, packChannels } from './assets/texture.mjs';

const root = resolve(import.meta.dirname, '..');
const src = join(root, 'assets-src');
const out = join(root, 'dist-link');
await rm(out, { recursive: true, force: true });
await cp(join(root, 'dist'), out, { recursive: true });
// No service worker, texture decoder or install icons there.
for (const f of ['sw.js', 'basis', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png']) await rm(join(out, f), { recursive: true, force: true });

const sources = JSON.parse(await readFile(join(src, 'manifest.json'), 'utf8')).entries;
const path = join(out, 'assets/manifest.json');
const manifest = JSON.parse(await readFile(path, 'utf8'));
let total = 0;
await Promise.all(manifest.entries.map(async (entry) => {
  if (entry.type !== 'texture') throw new Error(`${entry.id}: this host serves no ${entry.type} files yet`);
  const source = sources.find((s) => s.id === entry.id);
  const { maxSize = 2048, pack, flipY = true } = source.texture ?? {};
  const image = pack
    ? await packChannels(Object.fromEntries(Object.entries(pack).map(([k, v]) => [k, typeof v === 'number' ? v : inside(src, v.split('#')[0]) + (v.includes('#') ? `#${v.split('#')[1]}` : '')])), maxSize)
    : await loadImage(inside(src, source.inputs[0].path), maxSize);
  let img = sharp(image.data, { raw: { width: image.width, height: image.height, channels: 4 } });
  if (flipY) img = img.flip();
  // Packed channels are unrelated pictures: chroma subsampling would smear them, so keep them near lossless.
  const data = await (pack ? img.webp({ nearLossless: true, quality: 40, exact: true, effort: 4 }) : img.removeAlpha().webp({ quality: 92, smartSubsample: true })).toBuffer();
  await rm(join(out, 'assets', entry.url));
  entry.url = entry.url.replace(/\.ktx2$/, '.webp');
  entry.bytes = data.length;
  total += data.length;
  await writeFile(join(out, 'assets', entry.url), data);
}));
await writeFile(path, JSON.stringify(manifest, null, 2) + '\n');
console.log(`dist-link ready, textures ${(total / 1048576).toFixed(1)} MB`);
