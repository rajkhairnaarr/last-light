// The service worker, its registration, and the loader paths that must not need a blob worker.
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createDecoders } from '../../src/assets/decoders';
import { registerServiceWorker } from '../../src/assets/pwa';

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

const SCOPE = 'https://x.test/game/';
const code = readFileSync(new URL('../../public/sw.js', import.meta.url), 'utf8');
const reply = (type: string, body = 'data') => new Response(body, { headers: { 'content-type': type } });

/** Runs public/sw.js against a fake cache and network. */
function worker(network: (url: string) => Response, put?: () => Promise<void>) {
  const stored = new Map<string, Response>();
  const listeners: Record<string, (e: unknown) => void> = {};
  const key = (r: string | { url: string }) => new URL(typeof r === 'string' ? r : r.url, SCOPE).href;
  const cache = {
    match: async (r: string) => stored.get(key(r))?.clone(),
    put: async (r: string, res: Response) => { await put?.(); stored.set(key(r), res); },
    add: async (r: string) => { stored.set(key(r), network(key(r))); },
  };
  const self = {
    location: { href: `${SCOPE}sw.js?v=1` }, registration: { scope: SCOPE },
    addEventListener: (type: string, fn: (e: unknown) => void) => { listeners[type] = fn; },
    skipWaiting() {}, clients: { claim() {} },
  };
  const fetcher = async (r: string | { url: string }) => network(key(r));
  new Function('self', 'caches', 'fetch', 'URL', code)(self, { open: async () => cache, keys: async () => [] }, fetcher, URL);

  const request = async (path: string, extra: { mode?: string; cache?: string } = {}) => {
    const work: Promise<unknown>[] = [];
    let response: Promise<Response> | undefined;
    listeners.fetch!({
      request: { url: SCOPE + path, method: 'GET', mode: 'cors', cache: 'default', headers: new Headers(), ...extra },
      respondWith: (p: Promise<Response>) => { response = p; },
      waitUntil: (p: Promise<unknown>) => work.push(p),
    });
    return { response: await response!, work };
  };
  const message = async (urls: string[]) => {
    let work: Promise<unknown> = Promise.resolve();
    listeners.message!({ data: { type: 'cache', urls }, waitUntil: (p: Promise<unknown>) => { work = p; } });
    await work;
  };
  return { stored, request, message };
}
const settle = () => new Promise((r) => setTimeout(r, 10));

describe('service worker', () => {
  it('answers before the file has finished being cached', async () => {
    let finish = () => {};
    const sw = worker(() => reply('model/gltf-binary'), () => new Promise<void>((r) => { finish = r; }));
    const result = await Promise.race([
      sw.request('assets/a.0123abcd.glb'),
      new Promise<'stuck'>((r) => setTimeout(() => r('stuck'), 200)),
    ]);
    expect(result).not.toBe('stuck');
    const { work } = result as Exclude<typeof result, 'stuck'>;
    expect(work).toHaveLength(1);
    finish();
    await Promise.all(work);
    expect(sw.stored.size).toBe(1);
  });

  it('never stores a fallback page under a script or asset name', async () => {
    const sw = worker(() => reply('text/html; charset=utf-8', '<!DOCTYPE html>'));
    await sw.request('assets/index-AbCd1234.js');
    await sw.request('assets/a.0123abcd.ktx2');
    await sw.message([`${SCOPE}assets/index-AbCd1234.js`]);
    await settle();
    expect([...sw.stored.keys()]).toEqual([]);
    await sw.request('', { mode: 'navigate' });
    await settle();
    expect([...sw.stored.keys()]).toEqual([SCOPE]);
  });

  it.each(['reload', 'no-store'])('goes to the network for a %s request', async (mode) => {
    let body = 'first';
    const sw = worker(() => reply('application/octet-stream', body));
    await sw.request('assets/a.0123abcd.ktx2');
    await settle();
    body = 'second';
    expect(await (await sw.request('assets/a.0123abcd.ktx2')).response.text()).toBe('first');
    expect(await (await sw.request('assets/a.0123abcd.ktx2', { cache: mode })).response.text()).toBe('second');
  });
});

describe('registerServiceWorker', () => {
  it('posts the file list to the new worker once it has activated, not to the old one', async () => {
    const fake = (scriptURL: string, state: string) => Object.assign(new EventTarget(), { scriptURL, state, postMessage: vi.fn() });
    const script = `${SCOPE}sw.js?v=index-NEWNEW12js`;
    const old = fake(`${SCOPE}sw.js?v=old`, 'activated');
    const next = fake(script, 'installing');
    const registration = Object.assign(new EventTarget(), { installing: next, waiting: null, active: old });
    const window = { isSecureContext: true } as { isSecureContext: boolean; top?: unknown };
    window.top = window;
    vi.stubEnv('DEV', false);
    vi.stubGlobal('window', window);
    vi.stubGlobal('location', { href: SCOPE });
    vi.stubGlobal('performance', { getEntriesByType: () => [{ name: `${SCOPE}assets/index-NEWNEW12.js` }] });
    vi.stubGlobal('document', { baseURI: SCOPE, querySelector: () => ({ src: `${SCOPE}assets/index-NEWNEW12.js` }) });
    vi.stubGlobal('navigator', { serviceWorker: { register: async () => registration, ready: Promise.resolve(registration) } });

    registerServiceWorker();
    await settle();
    expect(old.postMessage).not.toHaveBeenCalled();
    expect(next.postMessage).not.toHaveBeenCalled();
    next.state = 'activated';
    next.dispatchEvent(new Event('statechange'));
    await settle();
    expect(old.postMessage).not.toHaveBeenCalled();
    expect(next.postMessage).toHaveBeenCalledWith({ type: 'cache', urls: [SCOPE, `${SCOPE}assets/index-NEWNEW12.js`] });
  });
});

/** A GLB holding only a JSON chunk. */
function glb(json: object): ArrayBuffer {
  let text = JSON.stringify(json);
  text += ' '.repeat((4 - (text.length % 4)) % 4);
  const out = new ArrayBuffer(20 + text.length);
  const view = new DataView(out);
  [0x46546c67, 2, out.byteLength, text.length, 0x4e4f534a].forEach((v, i) => view.setUint32(i * 4, v, true));
  new Uint8Array(out, 20).set(new TextEncoder().encode(text));
  return out;
}

describe('models where blob workers are blocked', () => {
  const decoders = () => {
    vi.stubGlobal('Worker', class { constructor() { throw new Error('blocked'); } });
    return createDecoders({ extensions: { has: () => false } } as never, 'http://x/assets/');
  };
  const entry = { id: 'm', type: 'model', url: 'm.glb', bytes: 0, group: 'first' } as const;
  const scene = { asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: 'n' }] };

  it('loads a GLB that has no KTX2 textures', async () => {
    const model = await decoders().model(glb(scene), entry);
    expect(model.scene.children).toHaveLength(1);
  });

  it('still explains itself for one that does', async () => {
    const data = glb({ ...scene, extensionsUsed: ['KHR_texture_basisu'] });
    await expect(decoders().model(data, entry)).rejects.toThrow(/blob Web Worker is blocked/);
  });
});
