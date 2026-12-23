// Generates test inputs from scratch. Never shipped: callers write them to a temporary folder.
import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { Document, NodeIO } from '@gltf-transform/core';

const SIZE = 128;

function png(pixel) {
  const data = Buffer.alloc(SIZE * SIZE * 3);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) data.set(pixel(x, y), (y * SIZE + x) * 3);
  }
  return sharp(data, { raw: { width: SIZE, height: SIZE, channels: 3 } }).png().toBuffer();
}

async function glb(image) {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const n = 16;
  const pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      pos.push(i / n - 0.5, j / n - 0.5, 0);
      uv.push(i / n, 1 - j / n);
      nor.push(0, 0, 1);
    }
  }
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1;
      idx.push(a, b, d, a, d, c);
    }
  }
  const accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const texture = doc.createTexture('checker').setImage(image).setMimeType('image/png');
  const material = doc.createMaterial('m').setBaseColorTexture(texture).setRoughnessFactor(1).setMetallicFactor(0);
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', accessor('VEC3', new Float32Array(pos)))
    .setAttribute('NORMAL', accessor('VEC3', new Float32Array(nor)))
    .setAttribute('TEXCOORD_0', accessor('VEC2', new Float32Array(uv)))
    .setIndices(accessor('SCALAR', new Uint16Array(idx)))
    .setMaterial(material);
  const node = doc.createNode('quad').setMesh(doc.createMesh('quad').addPrimitive(prim));
  doc.createScene().addChild(node);
  return new NodeIO().writeBinary(doc);
}

export async function makeFixtures(dir) {
  const files = join(dir, 'downloads');
  await mkdir(files, { recursive: true });
  // Top half orange, bottom half teal, so orientation is testable.
  const color = await png((x, y) => (y < SIZE / 2 ? [217, 72, 28] : [36, 120, 140]));
  await writeFile(join(files, 'color.png'), color);
  await writeFile(join(files, 'normal.png'), await png((x, y) => [128 + ((x >> 4) & 1) * 20, 128 + ((y >> 4) & 1) * 20, 250]));
  await writeFile(join(files, 'ao.png'), await png((x) => [x * 2, x * 2, x * 2]));
  await writeFile(join(files, 'rough.png'), await png((x, y) => [y * 2, y * 2, y * 2]));
  await writeFile(join(files, 'quad.glb'), await glb(color));
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=0.5',
    '-ac', '2', join(files, 'beep.wav')]);

  const meta = { sourceUrl: 'https://example.invalid/generated', author: 'test fixture', licence: 'CC0-1.0' };
  const entry = (id, type, group, file, extra = {}) =>
    ({ id, type, group, inputs: [{ path: `downloads/${file}` }], ...meta, ...extra });
  const manifest = {
    entries: [
      entry('fx_color', 'texture', 'first', 'color.png', { texture: { maxSize: 64 } }),
      entry('fx_normal', 'texture', 'first', 'normal.png', { texture: { usage: 'normal' } }),
      {
        ...entry('fx_orm', 'texture', 'stream', 'ao.png'),
        inputs: [{ path: 'downloads/ao.png' }, { path: 'downloads/rough.png' }],
        texture: { pack: { r: 'downloads/ao.png', g: 'downloads/rough.png', b: 0 } },
      },
      entry('fx_quad', 'model', 'first', 'quad.glb', { model: { simplify: 0.5 } }),
      entry('fx_beep', 'audio', 'first', 'beep.wav'),
    ],
  };
  await writeFile(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  return manifest;
}
