/** After the exposure: scaled to the frame if need be, then the words, the fade and the grain over everything. */
import sharp from 'sharp';

/** Soft-edged gaussian noise, one tile, cut at a different place for every frame. */
const SIZE = 1024, GRAIN = (() => {
  let seed = 12345;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const raw = Float32Array.from({ length: SIZE * SIZE }, () => Math.sqrt(-2 * Math.log(random() + 1e-9)) * Math.cos(6.283185 * random()));
  const out = new Float32Array(SIZE * SIZE), at = (x, y) => raw[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) out[y * SIZE + x] = (at(x, y) + 0.35 * (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1))) / 1.22;
  return out;
})();

/** `pixels`: raw RGBA of rw x rh. `fade`: 0 black .. 1 full. Returns a JPEG of W x H. */
export async function finish(pixels, { rw, rh, W, H, overlay, fade = 1, grain = 1, seed = 0, file }) {
  let img = sharp(pixels, { raw: { width: rw, height: rh, channels: 4 } }).removeAlpha();
  if (rw !== W || rh !== H) img = img.resize(W, H, { kernel: 'lanczos3', fit: 'fill' });
  if (overlay) img = img.composite([{ input: overlay }]);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const n = info.channels, ox = (Math.imul(seed + 1, 2654435761) >>> 7) % SIZE, oy = (Math.imul(seed + 7, 2246822519) >>> 9) % SIZE;
  // Strongest in the middle tones, quiet in black and in the lights.
  const amp = Float32Array.from({ length: 256 }, (_, i) => { const l = i / 255; return grain * (1.6 + 9 * l * (1 - l) * (1 - 0.4 * l)); });
  const rgb = Buffer.allocUnsafe(W * H * 3);
  for (let y = 0, i = 0, j = 0; y < H; y++) {
    const row = ((y + oy) % SIZE) * SIZE;
    for (let x = 0; x < W; x++, i += 3, j += n) {
      const r = data[j] * fade, g = data[j + 1] * fade, b = data[j + 2] * fade;
      const d = GRAIN[row + ((x + ox) % SIZE)] * amp[(r * 77 + g * 150 + b * 29) >> 8];
      rgb[i] = Math.max(0, Math.min(255, r + d + 0.5)); rgb[i + 1] = Math.max(0, Math.min(255, g + d + 0.5)); rgb[i + 2] = Math.max(0, Math.min(255, b + d + 0.5));
    }
  }
  await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toFile(file);
}
