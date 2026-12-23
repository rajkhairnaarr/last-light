// Loaded only when a manifest group holds textures or models.
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { ManifestEntry } from './manifest';

const WORKER_HELP = 'This page is not allowed to start the texture decoder (a blob Web Worker is blocked, '
  + 'as some sandboxes do). Open the game directly in Safari or Chrome.';

/** A sandbox can refuse blob workers silently, which would hang the loader. Ask first. */
export function probeBlobWorker(timeoutMs = 8000): Promise<void> {
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error(WORKER_HELP));
    try {
      const url = URL.createObjectURL(new Blob(['postMessage(1)'], { type: 'text/javascript' }));
      const worker = new Worker(url);
      const end = (ok: boolean) => {
        clearTimeout(timer);
        worker.terminate();
        URL.revokeObjectURL(url);
        if (ok) resolve(); else fail();
      };
      const timer = setTimeout(() => end(false), timeoutMs);
      worker.onmessage = () => end(true);
      worker.onerror = () => end(false);
    } catch { fail(); }
  });
}

const within = <T>(work: Promise<T>, what: string, ms = 60_000): Promise<T> => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`Timed out while decoding ${what}. Retry.`)), ms);
  work.then(resolve, reject).finally(() => clearTimeout(timer));
});

/** Reads the GLB's JSON chunk: only KTX2 textures need the transcoder and its worker. */
function usesKtx2(data: ArrayBuffer): boolean {
  if (data.byteLength < 20 || new DataView(data).getUint32(0, true) !== 0x46546c67) return true;
  const length = new DataView(data).getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 20, length))) as {
    extensionsUsed?: string[]; images?: { mimeType?: string; uri?: string }[];
  };
  return !!json.extensionsUsed?.includes('KHR_texture_basisu')
    || !!json.images?.some((i) => i.mimeType === 'image/ktx2' || i.uri?.endsWith('.ktx2'));
}

/** WebP, used by the link build only. Pixels are stored already flipped, like the KTX2 files. */
async function plainTexture(data: ArrayBuffer): Promise<THREE.Texture> {
  const image = await createImageBitmap(new Blob([data], { type: 'image/webp' }), {
    premultiplyAlpha: 'none', colorSpaceConversion: 'none',
  });
  const tex = new THREE.Texture(image);
  tex.flipY = false;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.addEventListener('dispose', () => image.close());
  return tex;
}

export function createDecoders(renderer: THREE.WebGLRenderer, base: string) {
  const ktx2 = new KTX2Loader().setTranscoderPath(new URL('../basis/', base).href).detectSupport(renderer);
  const gltf = new GLTFLoader().setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder);
  let ready: Promise<void> | undefined;

  const prepare = () => (ready ??= probeBlobWorker()
    .then(() => ktx2.init())
    .then(() => undefined)
    .catch((e: unknown) => {
      ready = undefined;
      throw e instanceof Error && e.message === WORKER_HELP ? e
        : new Error('Could not load the texture decoder (basis/basis_transcoder). Check the connection and retry.');
    }));

  const compressed = async (data: ArrayBuffer, entry: ManifestEntry): Promise<THREE.Texture> => {
    await prepare();
    return within(new Promise<THREE.Texture>((resolve, reject) => {
      ktx2.parse(data, resolve, reject);
    }), entry.id);
  };

  return {
    async texture(data: ArrayBuffer, entry: ManifestEntry): Promise<THREE.Texture> {
      const tex = entry.url.endsWith('.webp') ? await within(plainTexture(data), entry.id) : await compressed(data, entry);
      const s = entry.texture;
      tex.name = entry.id;
      tex.colorSpace = s?.colorSpace === 'linear' ? THREE.NoColorSpace : THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = s?.wrap === 'clamp' ? THREE.ClampToEdgeWrapping
        : s?.wrap === 'mirror' ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
      tex.anisotropy = Math.min(s?.anisotropy ?? 4, renderer.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;
      return tex;
    },
    async model(data: ArrayBuffer, entry: ManifestEntry): Promise<GLTF> {
      if (usesKtx2(data)) await prepare();
      return within(gltf.parseAsync(data, base), entry.id);
    },
    /** New node hierarchy; geometry and materials stay shared. */
    clone(model: GLTF): THREE.Object3D {
      const copy = cloneSkinned(model.scene);
      copy.animations = model.animations;
      return copy;
    },
    dispose(): void { ktx2.dispose(); },
  };
}
export type Decoders = ReturnType<typeof createDecoders>;

/** Frees the GPU side of a loaded model. */
export function disposeModel(model: GLTF): void {
  model.scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    mesh.geometry?.dispose();
    for (const material of [mesh.material ?? []].flat()) {
      for (const value of Object.values(material)) if ((value as THREE.Texture | null)?.isTexture) (value as THREE.Texture).dispose();
      material.dispose();
    }
    (o as THREE.SkinnedMesh).skeleton?.dispose();
  });
}
