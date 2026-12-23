// GLB/glTF -> small GLB: dedup, prune, weld, optional simplify, KTX2 textures, meshopt.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRTextureBasisu } from '@gltf-transform/extensions';
import { dedup, listTextureSlots, meshopt, prune, simplify, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { encodeImage, loadImage } from './texture.mjs';

export async function buildModel(path, { simplify: ratio, simplifyError = 0.01, maxTextureSize = 1024 } = {}) {
  await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
  const document = await io.read(path);
  document.setLogger({ debug() {}, info() {}, warn: console.warn, error: console.error });

  await document.transform(dedup(), prune(), weld());
  if (ratio && ratio < 1) {
    await document.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error: simplifyError }));
  }

  const textures = document.getRoot().listTextures().filter((t) => t.getMimeType() !== 'image/ktx2');
  if (textures.length) document.createExtension(KHRTextureBasisu).setRequired(true);
  for (const texture of textures) {
    const slots = listTextureSlots(texture);
    const usage = slots.some((s) => /normal/i.test(s)) ? 'normal'
      : slots.some((s) => /baseColor|emissive|diffuse|sheenColor|specularColor/i.test(s)) ? 'color' : 'data';
    const image = await loadImage(Buffer.from(texture.getImage()), maxTextureSize);
    // glTF UVs start top-left, so no flip here.
    texture.setImage(await encodeImage(image, { usage })).setMimeType('image/ktx2');
    if (texture.getURI()) texture.setURI(texture.getURI().replace(/\.\w+$/, '.ktx2'));
  }

  await document.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  return io.writeBinary(document);
}
