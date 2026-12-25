import type * as THREE from 'three';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { AssetGroup, AssetStore } from '../core/types';
import type { Decoders } from './decoders';
import { applyTextureSettings, imageTexture } from './imageTexture';
import { download, type Fetch } from './download';
import { parseManifest, type Manifest, type ManifestEntry } from './manifest';
import { createProgress } from './progress';

const PARALLEL = 6;

export interface AssetStoreOptions {
  /** Folder holding manifest.json, ending in "/". */
  baseUrl?: string;
  fetch?: Fetch;
  retryDelayMs?: number;
}

export interface DisposableAssetStore extends AssetStore {
  dispose(): void;
}

interface Values { texture: THREE.Texture; model: GLTF; audio: ArrayBuffer }
type Loaded = { [K in keyof Values]: { type: K; value: Values[K] } }[keyof Values];

export function createAssetStore(renderer: THREE.WebGLRenderer, options: AssetStoreOptions = {}): DisposableAssetStore {
  const fetcher: Fetch = options.fetch ?? ((url, init) => fetch(url, init));
  const loaded = new Map<string, Loaded>();
  /** In flight or finished. Failures are removed so a later call tries again. */
  const pending = new Map<string, { promise: Promise<void>; listeners: Set<(n: number) => void> }>();
  let manifest: Promise<Manifest> | undefined;
  let decoders: Promise<typeof import('./decoders')> | undefined;
  let instance: Decoders | undefined;
  let generation = 0;

  const base = () => options.baseUrl ?? new URL('assets/', document.baseURI).href;

  async function readManifest(): Promise<Manifest> {
    const url = `${base()}manifest.json`;
    let reason = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt) await new Promise((r) => setTimeout(r, (options.retryDelayMs ?? 400) * attempt));
      try {
        const res = await fetcher(url, { cache: 'no-cache' });
        // No asset list is a valid build: the game then has nothing to download.
        if (res.status === 404) return { version: 1, entries: [] };
        if (!res.ok) throw new Error(`server answered ${res.status}`);
        const text = await res.text();
        // Some servers answer a missing file with the index page.
        if (text.trimStart().startsWith('<')) return { version: 1, entries: [] };
        return parseManifest(text);
      } catch (e) {
        reason = e instanceof Error ? e.message : String(e);
      }
    }
    throw new Error(`Could not load the asset list: ${reason}. Check the connection and retry.`);
  }

  async function decode(entry: ManifestEntry, data: ArrayBuffer): Promise<Loaded> {
    if (entry.type === 'audio') return { type: 'audio', value: data };
    // WebP textures need neither a transcoder nor the model loader.
    if (entry.type === 'texture' && entry.url.endsWith('.webp')) {
      return { type: 'texture', value: applyTextureSettings(await imageTexture(data, entry), entry, renderer) };
    }
    const mod = await (decoders ??= import('./decoders').catch((e) => { decoders = undefined; throw e; }));
    instance ??= mod.createDecoders(renderer, base());
    return entry.type === 'texture'
      ? { type: 'texture', value: await instance.texture(data, entry) }
      : { type: 'model', value: await instance.model(data, entry) };
  }

  function loadEntry(entry: ManifestEntry, onBytes: (n: number) => void): Promise<void> {
    if (loaded.has(entry.id)) { onBytes(entry.bytes); return Promise.resolve(); }
    let job = pending.get(entry.id);
    if (!job) {
      const listeners = new Set<(n: number) => void>();
      const born = generation;
      const promise = download(base() + entry.url, {
        fetch: fetcher, bytes: entry.bytes, retryDelayMs: options.retryDelayMs,
        onBytes: (n) => { for (const fn of listeners) fn(n); },
      })
        .then((data) => decode(entry, data))
        .then((asset) => {
          if (born !== generation) release(asset);
          else loaded.set(entry.id, asset);
        })
        .catch((e: unknown) => {
          pending.delete(entry.id);
          throw e;
        });
      job = { promise, listeners };
      pending.set(entry.id, job);
    }
    job.listeners.add(onBytes);
    return job.promise.then(() => onBytes(entry.bytes));
  }

  function release(asset: Loaded): void {
    if (asset.type === 'texture') asset.value.dispose();
    else if (asset.type === 'model') void import('./decoders').then((m) => m.disposeModel(asset.value));
  }

  function get<T extends keyof Values>(id: string, type: T): Values[T] {
    const asset = loaded.get(id);
    if (!asset) throw new Error(`Asset not loaded: "${id}". Check it is in the manifest and its group has loaded.`);
    if (asset.type !== type) throw new Error(`Asset "${id}" is ${asset.type}, not ${type}.`);
    return asset.value as Values[T];
  }

  return {
    async loadGroup(group: AssetGroup, onProgress) {
      manifest ??= readManifest().catch((e) => { manifest = undefined; throw e; });
      const entries = (await manifest).entries.filter((e) => e.group === group);
      let label = '';
      const progress = createProgress(entries.map((e) => e.bytes), (f) => onProgress?.(f, label));
      const names = { texture: 'textures', model: 'models', audio: 'sound' };
      let next = 0;
      const failures: unknown[] = [];
      // The game cannot start without `first`, so stop there. Streamed files are independent.
      const stop = () => group === 'first' && failures.length > 0;
      const worker = async () => {
        while (next < entries.length && !stop()) {
          const i = next++;
          const entry = entries[i]!;
          try {
            await loadEntry(entry, (n) => { label = `Loading ${names[entry.type]}`; progress.set(i, n); });
          } catch (e) { failures.push(e); }
        }
      };
      await Promise.all(Array.from({ length: Math.min(PARALLEL, entries.length) }, worker));
      if (failures.length === 1 || (group === 'first' && failures.length)) throw failures[0];
      if (failures.length) {
        const reasons = failures.map((e) => (e instanceof Error ? e.message : String(e)));
        throw new Error(`${failures.length} files failed to load:\n${reasons.join('\n')}`);
      }
      progress.finish();
    },
    texture: (id) => get(id, 'texture'),
    model(id) {
      const gltf = get(id, 'model');
      return instance!.clone(gltf);
    },
    // decodeAudioData takes ownership of its buffer, so hand out a copy.
    audio: (id) => get(id, 'audio').slice(0),
    has: (id) => loaded.has(id),
    dispose() {
      generation++;
      for (const asset of loaded.values()) release(asset);
      loaded.clear();
      pending.clear();
      manifest = undefined;
      instance?.dispose();
      instance = undefined;
    },
  };
}
