// node tools/assets/icons.mjs: draws the app icons (a low sun between canyon walls).
import { mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const out = join(resolve(dirname(fileURLToPath(import.meta.url)), '../..'), 'public/icons');

/** `inset` shrinks the drawing into the maskable safe zone; the ground still fills the square. */
function svg(size, inset) {
  const s = 1 - inset * 2;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#24343F"/><stop offset="0.62" stop-color="#4A6E80"/><stop offset="0.72" stop-color="#B5A98A"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="#0B1214"/>
  <g transform="translate(${256 * (1 - s)} ${256 * (1 - s)}) scale(${s})">
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="256" cy="322" r="62" fill="#D9481C"/>
    <rect y="352" width="512" height="160" fill="#14232B"/>
    <path d="M226 368h60v9h-60zM238 392h36v8h-36zM247 416h18v7h-18z" fill="#D9481C"/>
    <path d="M0 0H122L150 96 138 150 190 262 184 300 232 356 0 430Z" fill="#0B1214"/>
    <path d="M512 0H404L372 76 388 148 334 246 340 298 284 356 512 448Z" fill="#0B1214"/>
    <path d="M0 430 232 356 284 356 512 448V512H0Z" fill="#0B1214" opacity="0.55"/>
  </g>
</svg>`);
}

await mkdir(out, { recursive: true });
for (const [name, size, inset] of [
  ['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['icon-maskable-512.png', 512, 0.1], ['apple-touch-icon.png', 180, 0],
]) {
  await sharp(svg(size, inset)).flatten({ background: '#0B1214' }).png({ compressionLevel: 9 }).toFile(join(out, name));
  console.log(`public/icons/${name}`);
}
