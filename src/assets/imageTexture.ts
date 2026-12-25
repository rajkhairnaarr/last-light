// Textures that arrive as WebP (the link build). Kept apart from decoders.ts so that build never downloads the KTX2 and GLB loaders.
import * as THREE from 'three';
import type { ManifestEntry } from './manifest';

export const within = <T>(work: Promise<T>, what: string, ms = 60_000): Promise<T> => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`Timed out while decoding ${what}. Retry.`)), ms);
  work.then(resolve, reject).finally(() => clearTimeout(timer));
});

export function applyTextureSettings(tex: THREE.Texture, entry: ManifestEntry, renderer: THREE.WebGLRenderer): THREE.Texture {
  const s = entry.texture;
  tex.name = entry.id;
  tex.colorSpace = s?.colorSpace === 'linear' ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = s?.wrap === 'clamp' ? THREE.ClampToEdgeWrapping
    : s?.wrap === 'mirror' ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
  tex.anisotropy = Math.min(s?.anisotropy ?? 4, renderer.capabilities.getMaxAnisotropy());
  tex.needsUpdate = true;
  return tex;
}

/** Writes the grey picture `grey` (RGBA pixels, read from its red) into channel `channel` of the RGBA picture `out`. */
export function putPlane(grey: ArrayLike<number>, out: Uint8Array, channel: number): void {
  for (let from = 0, to = channel; to < out.length; from += 4, to += 4) out[to] = grey[from]!;
}

const bitmapOf = (data: ArrayBuffer) => createImageBitmap(new Blob([data], { type: 'image/webp' }), {
  premultiplyAlpha: 'none', colorSpaceConversion: 'none',
});

/** Pixels are stored already flipped, like the KTX2 files. */
async function plainTexture(data: ArrayBuffer): Promise<THREE.Texture> {
  const image = await bitmapOf(data);
  const tex = new THREE.Texture(image);
  tex.flipY = false;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.addEventListener('dispose', () => image.close());
  return tex;
}

/**
 * Four unrelated channels packed in one colour picture only survive lossless coding. So the file holds them as four grey
 * pictures in a 2 x 2 grid (red, green on top; blue, alpha below), which lossy WebP codes well, and they are joined here.
 */
async function planesTexture(data: ArrayBuffer): Promise<THREE.Texture> {
  const atlas = await bitmapOf(data);
  try {
    const width = atlas.width / 2, height = atlas.height / 2;
    // One canvas the size of a single plane, so the peak memory stays small.
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (!g) throw new Error('This browser gave no canvas to unpack the textures. Close other tabs and retry.');
    g.imageSmoothingEnabled = false;
    g.globalCompositeOperation = 'copy';
    const out = new Uint8Array(width * height * 4);
    for (let c = 0; c < 4; c++) {
      g.drawImage(atlas, (c & 1) * width, (c >> 1) * height, width, height, 0, 0, width, height);
      putPlane(g.getImageData(0, 0, width, height).data, out, c);
    }
    canvas.width = canvas.height = 0; // Safari holds canvas memory until the size drops
    const tex = new THREE.DataTexture(out, width, height, THREE.RGBAFormat);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    return tex;
  } finally {
    atlas.close();
  }
}

/** Unpacking is done one file at a time: several atlases open at once is more than a phone should hold. */
let queue: Promise<unknown> = Promise.resolve();

export function imageTexture(data: ArrayBuffer, entry: ManifestEntry): Promise<THREE.Texture> {
  if (entry.texture?.layout !== 'planes') return within(plainTexture(data), entry.id);
  // Timed from its own turn, not from when it joined the queue.
  const next = queue.then(() => within(planesTexture(data), entry.id));
  queue = next.catch(() => {});
  return next;
}
