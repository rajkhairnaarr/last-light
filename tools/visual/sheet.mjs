/** Contact sheets. Dark ground, small labels; sheet-views.png is what the client sees. */
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';
import { ROOT } from './server.mjs';

const BG = '#0B1214', INK = '#D8CFB5', MUTED = '#7F929C', ACCENT = '#D9481C';
const FONT = "Inter, 'DejaVu Sans', sans-serif";
const PAD = 32;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fit = (s, width, size) => {
  const max = Math.floor(width / (size * 0.55));
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
};
const text = (x, y, s, size = 14, fill = INK, weight = 400, extra = '') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const heading = (label, note) =>
  `<rect x="${PAD}" y="24" width="28" height="3" fill="${ACCENT}"/>` +
  text(PAD, 52, label, 20, INK, 600) + (note ? text(PAD, 72, note, 13, MUTED) : '');
const HEAD = 92;

const scaled = (file, width, height, grey = false) => {
  let s = sharp(file).resize({ width, height, fit: 'fill' });
  if (grey) s = s.greyscale().toColourspace('srgb');
  return s.png().toBuffer();
};

async function write(path, width, height, images, svg) {
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${svg.join('')}</svg>`;
  await sharp({ create: { width, height, channels: 3, background: BG } })
    .composite([...images, { input: Buffer.from(overlay), left: 0, top: 0 }])
    .png().toFile(path);
}

/** Two-column grid of the views. `file` picks the source image for a view. */
async function grid(path, views, label, note, file, cellW, grey) {
  const cellH = Math.round((cellW * 390) / 844), gap = 24, labelH = 52;
  const rows = Math.ceil(views.length / 2);
  const width = PAD * 2 + cellW * 2 + gap, height = HEAD + rows * (cellH + labelH + 8) + PAD - 8;
  const images = [], svg = [heading(label, note)];
  for (let i = 0; i < views.length; i++) {
    const v = views[i];
    const x = PAD + (i % 2) * (cellW + gap), y = HEAD + Math.floor(i / 2) * (cellH + labelH + 8);
    images.push({ input: await scaled(file(v), cellW, cellH, grey), left: x, top: y });
    svg.push(
      text(x, y + cellH + 21, `${i + 1}`, 15, ACCENT, 700),
      text(x + 20, y + cellH + 21, fit(v.title, cellW - 20, 15), 15, INK, 600),
      text(x + 20, y + cellH + 40, fit(v.subject, cellW - 20, 12), 12, MUTED),
    );
  }
  await write(path, width, height, images, svg);
}

async function thumbs(path, dir, views) {
  const w = 160, h = 74, gap = 20, cols = Math.min(8, views.length);
  const rows = Math.ceil(views.length / cols);
  const width = PAD * 2 + Math.max(cols, 3) * w + (Math.max(cols, 3) - 1) * gap;
  const height = HEAD + rows * (h + 34) + PAD - 10;
  const images = [], svg = [heading('160 px wide', 'Is the subject obvious at thumbnail size?')];
  for (let i = 0; i < views.length; i++) {
    const x = PAD + (i % cols) * (w + gap), y = HEAD + Math.floor(i / cols) * (h + 34);
    images.push({ input: await scaled(join(dir, `${views[i].id}.160.png`), w, h), left: x, top: y });
    svg.push(text(x, y + h + 17, fit(views[i].title, w, 11), 11, MUTED));
  }
  await write(path, width, height, images, svg);
}

async function references(path, dir, views) {
  const h = 260, gap = 12, names = ['scene', 'grade-1', 'grade-2', 'grade-3', 'grade-4'];
  const refs = [];
  for (const name of names) {
    const file = join(ROOT, 'reference', `${name}.png`);
    if (!existsSync(file)) continue;
    const meta = await sharp(file).metadata();
    const w = Math.round((meta.width * h) / meta.height);
    refs.push({ name, w, buf: await scaled(file, w, h) });
  }
  const viewW = Math.round((h * 844) / 390);
  const width = PAD * 2 + viewW + refs.reduce((s, r) => s + r.w + gap, 16);
  const height = HEAD + views.length * (h + 36) + PAD - 12;
  const images = [], svg = [heading('Against the references', 'scene: rock, water, scale · grades: colour and light only')];
  for (let i = 0; i < views.length; i++) {
    const y = HEAD + i * (h + 36);
    images.push({ input: await scaled(join(dir, `${views[i].id}.png`), viewW, h), left: PAD, top: y });
    svg.push(text(PAD, y + h + 19, views[i].title, 13, INK, 600));
    let x = PAD + viewW + 16 + gap;
    for (const r of refs) {
      images.push({ input: r.buf, left: x, top: y });
      svg.push(text(x, y + h + 19, r.name, 12, MUTED));
      x += r.w + gap;
    }
  }
  await write(path, width, height, images, svg);
}

async function compare(path, dir, oldDir, views) {
  const w = 844, h = 390, gap = 16;
  const width = PAD * 2 + w * 2 + gap, height = HEAD + views.length * (h + 36) + PAD - 12;
  const images = [], svg = [heading('Before and after', `left: ${relative(ROOT, oldDir)} · right: ${relative(ROOT, dir)}`)];
  for (let i = 0; i < views.length; i++) {
    const y = HEAD + i * (h + 36);
    const before = join(oldDir, `${views[i].id}.png`);
    if (existsSync(before)) images.push({ input: await scaled(before, w, h), left: PAD, top: y });
    else svg.push(text(PAD + 16, y + 32, 'no earlier shot', 14, MUTED));
    images.push({ input: await scaled(join(dir, `${views[i].id}.png`), w, h), left: PAD + w + gap, top: y });
    svg.push(text(PAD, y + h + 20, `${views[i].title} · before`, 13, MUTED),
      text(PAD + w + gap, y + h + 20, `${views[i].title} · after`, 13, INK, 600));
  }
  await write(path, width, height, images, svg);
}

/** Writes every sheet into `dir` and returns their paths. `views` are `{ id, title, subject }`. */
export async function makeSheets(dir, views, oldDir = null) {
  const out = (n) => join(dir, `sheet-${n}.png`);
  await grid(out('views'), views, 'Last Light · hero views', 'Phone landscape, touch controls visible',
    (v) => join(dir, `${v.id}.hud.png`), 844, false);
  await thumbs(out('160'), dir, views);
  await grid(out('grey'), views, 'Greyscale', 'Do subject and depth layers separate?',
    (v) => join(dir, `${v.id}.png`), 422, true);
  await references(out('reference'), dir, views);
  const made = ['views', '160', 'grey', 'reference'];
  if (oldDir) { await compare(out('compare'), dir, oldDir, views); made.push('compare'); }
  return made.map(out);
}
