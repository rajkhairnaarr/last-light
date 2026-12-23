// Private helper of visual-artist. Paints the game sky from a CC0 panorama: node tools/visual/artist-sky.mjs <kloppenheim_06_puresky.jpg>
// Source: https://polyhaven.com/a/kloppenheim_06_puresky (Tonemapped JPG, CC0). Writes assets-src/sky/dusk.jpg.
// Output: sun at u = 0.5, u grows to the right of the sun, v = (elevation / 90deg) ^ 0.7 upward. Mirrored, sun lifted to 9 degrees, colours melted together.
import sharp from 'sharp';
const W = 4096, H = 1024, SUN_U = 1100 / 1800, S = 0.7;
const { data, info: { width: w, height: h } } = await sharp(process.argv[2], { limitInputPixels: false }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const lin = new Float32Array(256).map((_, i) => (i / 255) ** 2.2);
// World elevation to source elevation: opens the band round the sun, draws the high cumulus down between the cliffs.
const E = [[0, 1.2], [9, 5.2], [16, 15], [26, 30], [42, 50], [60, 66], [90, 90]];
const warp = (e) => { let i = 0; while (i < E.length - 2 && e > E[i + 1][0]) i++; const [a, b] = [E[i], E[i + 1]]; return a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]); };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const hex = (s) => [0, 2, 4].map((i) => (parseInt(s.slice(i, i + 2), 16) / 255) ** 2.2);
const GOLD = hex('ffd592'), PEACH = hex('fccfa6'), CREAM = hex('ecdccb'), POWDER = hex('94c4ea'), SLATE = hex('6ba3d6');
const out = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) {
  const el = 90 * ((1 - (y + 0.5) / H) ** (1 / S));
  // Averaged over a few warp samples so the joints of the table do not show.
  const se = (warp(Math.max(0, el - 2)) + warp(el) * 2 + warp(Math.min(90, el + 2))) / 4;
  const sy = Math.min(h - 2, (90 - se) / 180 * h - 0.5), y0 = Math.floor(sy), fy = sy - y0;
  for (let x = 0; x < W; x++) {
    const az = ((x + 0.5) / W - 0.5) * 360;
    const sx = (((SUN_U - az / 360) % 1 + 1) % 1) * w, x0 = Math.floor(sx), fx = sx - x0;
    const at = (i, j, c) => lin[data[(j * w + (i % w)) * 3 + c]];
    let c = [0, 1, 2].map((k) => (at(x0, y0, k) * (1 - fx) + at(x0 + 1, y0, k) * fx) * (1 - fy) + (at(x0, y0 + 1, k) * (1 - fx) + at(x0 + 1, y0 + 1, k) * fx) * fy);
    const l = c[0] * 0.25 + c[1] * 0.65 + c[2] * 0.1;
    const d = Math.hypot(az * Math.cos(el * Math.PI / 180) * 0.8, (el - 9) * 1.25);
    let pal = mix(GOLD, PEACH, sm(4, 26, d)); pal = mix(pal, CREAM, sm(16, 34, d)); pal = mix(pal, POWDER, sm(25, 54, d)); pal = mix(pal, SLATE, sm(75, 140, d));
    const pl = pal[0] * 0.25 + pal[1] * 0.65 + pal[2] * 0.1;
    // Bright cloud keeps its own warmth, open sky takes more of the palette.
    c = mix(c, pal.map((v) => v * l / pl), 0.62 - 0.3 * sm(0.45, 0.8, l));
    // Lift the heavy blue and the grey cloud bellies toward the palette itself.
    c = mix(c, pal, (0.34 + 0.12 * (1 - sm(20, 80, d))) * (1 - sm(0.3, 0.8, l)));
    c = mix(c, pal.map((v) => v * 0.86), sm(52, 66, el)); // plain overhead: hides the pole and one aircraft
    const o = (y * W + x) * 3;
    for (let k = 0; k < 3; k++) out[o + k] = Math.round(255 * Math.min(1, Math.max(0, c[k])) ** (1 / 2.2));
  }
}
await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 94, chromaSubsampling: '4:4:4' }).toFile('assets-src/sky/dusk.jpg');
