// Image -> KTX2 (ETC1S for colour, UASTC for normals and packed data), mipmaps included.
import sharp from 'sharp';
import { encodeToKTX2 } from 'ktx2-encoder';

const CHANNELS = { r: 0, g: 1, b: 2, a: 3 };

/** Largest power of two that fits both the source and the cap. GPU block formats need multiples of 4. */
export function targetSize(size, maxSize) {
  return Math.max(4, 2 ** Math.floor(Math.log2(Math.max(1, Math.min(size, maxSize)))));
}

async function rawRGBA(input, width, height) {
  let img = sharp(input, { limitInputPixels: 2 ** 28 });
  if (width) img = img.resize(width, height, { fit: 'fill', kernel: 'lanczos3' });
  const { data, info } = await img.toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: new Uint8Array(data.buffer, data.byteOffset, data.length), width: info.width, height: info.height };
}

async function sizeFor(input, maxSize) {
  const meta = await sharp(input, { limitInputPixels: 2 ** 28 }).metadata();
  return [targetSize(meta.width, maxSize), targetSize(meta.height, maxSize)];
}

/** pack: { r, g, b, a } each a file path (optionally "path#g") or a constant 0..255. */
export async function packChannels(pack, maxSize) {
  const specs = Object.entries(pack).map(([out, spec]) => {
    if (typeof spec === 'number') return { out: CHANNELS[out], value: spec };
    const [path, channel = 'r'] = spec.split('#');
    return { out: CHANNELS[out], path, channel: CHANNELS[channel] };
  });
  const first = specs.find((s) => s.path);
  if (!first) throw new Error('texture.pack needs at least one image channel');
  const [width, height] = await sizeFor(first.path, maxSize);
  const data = new Uint8Array(width * height * 4).fill(255);
  for (const s of specs) {
    const src = s.path ? await rawRGBA(s.path, width, height) : null;
    for (let i = 0; i < width * height; i++) data[i * 4 + s.out] = src ? src.data[i * 4 + s.channel] : s.value;
  }
  return { data, width, height };
}

/** The four channels of an RGBA image as grey planes in a 2 x 2 grid: R G on top, B A below (see src/assets/imageTexture.ts). */
export function planeAtlas({ data, width, height }) {
  const atlas = new Uint8Array(width * height * 4);
  for (let c = 0; c < 4; c++) {
    const left = (c & 1) * width, top = (c >> 1) * height;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) atlas[(top + y) * width * 2 + left + x] = data[(y * width + x) * 4 + c];
    }
  }
  return { data: atlas, width: width * 2, height: height * 2 };
}

export async function loadImage(input, maxSize) {
  const [width, height] = await sizeFor(input, maxSize);
  return rawRGBA(input, width, height);
}

/** usage: 'color' | 'normal' | 'data'. */
export async function encodeImage(image, { usage = 'color', yFlip = false, quality = 192, codec } = {}) {
  const color = usage === 'color';
  const uastc = codec ? codec === 'uastc' : !color;
  return encodeToKTX2(new Uint8Array(1), {
    imageDecoder: async () => image,
    isKTX2File: true,
    enableDebug: false,
    generateMipmap: true,
    isYFlip: yFlip,
    isUASTC: uastc,
    isPerceptual: color,
    isSetKTX2SRGBTransferFunc: color,
    isNormalMap: usage === 'normal',
    ...(uastc
      ? { needSupercompression: true, enableRDO: true, rdoQualityLevel: 1 }
      : { qualityLevel: quality, compressionLevel: 2 }),
  });
}
