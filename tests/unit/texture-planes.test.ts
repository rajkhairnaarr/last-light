import { describe, expect, it } from 'vitest';
import { putPlane } from '../../src/assets/imageTexture';
// @ts-expect-error plain JS tool
import { planeAtlas } from '../../tools/assets/texture.mjs';

describe('packed textures as grey planes (link build)', () => {
  it('cut into a 2 x 2 atlas and joined again give the same RGBA', () => {
    const width = 4, height = 2;
    const data = Uint8Array.from({ length: width * height * 4 }, (_, i) => (i * 7) % 256);
    const atlas = planeAtlas({ data, width, height });
    expect([atlas.width, atlas.height]).toEqual([8, 4]);
    // Red top left, green top right, blue bottom left, alpha bottom right.
    expect([atlas.data[0], atlas.data[width], atlas.data[height * 8], atlas.data[height * 8 + width]]).toEqual([...data.slice(0, 4)]);
    const out = new Uint8Array(data.length);
    for (let c = 0; c < 4; c++) {
      // What the canvas hands back for one quadrant: grey as RGBA.
      const grey = new Uint8ClampedArray(data.length);
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const v = atlas.data[((c >> 1) * height + y) * atlas.width + (c & 1) * width + x];
        grey.set([v, v, v, 255], (y * width + x) * 4);
      }
      putPlane(grey, out, c);
    }
    expect([...out]).toEqual([...data]);
  });
});
