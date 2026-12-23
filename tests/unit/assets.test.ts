import { createServer, type Server } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createAssetStore } from '../../src/assets/createAssetStore';
import { createProgress } from '../../src/assets/progress';
// @ts-expect-error plain JS tool
import { credits, licenceProblems, structureProblems } from '../../tools/assets/lib.mjs';
// @ts-expect-error plain JS tool
import { build } from '../../tools/assets/build.mjs';
// @ts-expect-error plain JS tool
import { fetchAll } from '../../tools/assets/fetch.mjs';

const entry = (extra: object = {}) => ({
  id: 'a', type: 'audio', group: 'first', inputs: [{ path: 'downloads/a.wav' }],
  sourceUrl: 'https://example.invalid/a', author: 'someone', licence: 'CC0-1.0', ...extra,
});

describe('licence gate', () => {
  it('accepts CC0 and an explained exception', () => {
    expect(licenceProblems([entry(), entry({ licence: 'CC0' })])).toEqual([]);
    expect(licenceProblems([entry({ licence: 'CC-BY-4.0', licenceException: 'approved by client' })])).toEqual([]);
  });
  it('rejects missing fields and unexplained non-CC0', () => {
    expect(licenceProblems([entry({ author: '' })])).toHaveLength(1);
    expect(licenceProblems([entry({ sourceUrl: undefined, licence: undefined })])).toHaveLength(2);
    expect(licenceProblems([entry({ licence: 'CC-BY-4.0' })])[0]).toContain('not CC0');
  });
  it('rejects bad structure and lists credits with the MIT libraries', () => {
    expect(structureProblems({ entries: [entry(), entry()] })[0]).toContain('duplicate');
    const text = credits([entry()]);
    expect(text).toContain('| a | someone | CC0-1.0 |');
    expect(text).toContain('three-mesh-bvh, MIT');
    expect(text).toContain('three.js');
  });
});

describe('progress', () => {
  it('weights by bytes and never goes backwards', () => {
    const seen: number[] = [];
    const p = createProgress([300, 100], (f) => seen.push(f));
    p.set(0, 150);
    p.set(1, 100);
    p.set(0, 0); // retry
    p.set(0, 100);
    p.set(0, 9999);
    p.finish();
    expect(seen).toEqual([0.375, 0.625, 1]);
  });
  it('finishes an empty group', () => {
    const seen: number[] = [];
    createProgress([], (f) => seen.push(f)).finish();
    expect(seen).toEqual([1]);
  });
});

const renderer = {} as never;
const manifest = (entries: object[]) => JSON.stringify({ version: 1, entries });
const sound = (id: string, bytes: number) => ({ id, type: 'audio', group: 'first', url: `${id}.m4a`, bytes });
const store = (fetcher: (url: string) => Response) => createAssetStore(renderer, {
  baseUrl: 'http://x/assets/', retryDelayMs: 1, fetch: async (url) => fetcher(url),
});

describe('AssetStore', () => {
  it('runs with a missing or empty manifest', async () => {
    for (const res of [() => new Response('', { status: 404 }), () => new Response('<!DOCTYPE html>'), () => new Response(manifest([]))]) {
      const s = store(res);
      const seen: number[] = [];
      await s.loadGroup('first', (f) => seen.push(f));
      expect(seen).toEqual([1]);
      expect(s.has('a')).toBe(false);
      expect(() => s.audio('a')).toThrow(/not loaded/);
    }
  });

  it('retries twice, reports progress by bytes, caches and hands out copies', async () => {
    const hits: Record<string, number> = {};
    const s = store((url) => {
      const name = url.split('/').pop()!;
      hits[name] = (hits[name] ?? 0) + 1;
      if (name === 'manifest.json') return new Response(manifest([sound('a', 30), sound('b', 10)]));
      if (name === 'a.m4a' && hits[name]! < 3) return new Response('', { status: 500 });
      return new Response(new Uint8Array(name === 'a.m4a' ? 30 : 10));
    });
    const seen: number[] = [];
    await Promise.all([s.loadGroup('first', (f) => seen.push(f)), s.loadGroup('first')]);
    await s.loadGroup('first');
    expect(hits).toEqual({ 'manifest.json': 1, 'a.m4a': 3, 'b.m4a': 1 });
    expect(seen).toEqual([...seen].sort((x, y) => x - y));
    expect(seen.at(-1)).toBe(1);
    const copy = s.audio('a');
    expect(copy.byteLength).toBe(30);
    expect(copy).not.toBe(s.audio('a'));
    s.dispose();
    expect(s.has('a')).toBe(false);
  });

  it('fails readably and works when asked again', async () => {
    let up = false;
    const s = store((url) => {
      if (url.endsWith('manifest.json')) return new Response(manifest([sound('a', 4)]));
      return up ? new Response(new Uint8Array(4)) : new Response('', { status: 404 });
    });
    await expect(s.loadGroup('first')).rejects.toThrow(/Could not download a\.m4a: server answered 404/);
    up = true;
    await s.loadGroup('first');
    expect(s.has('a')).toBe(true);
  });
});

describe('review regressions: AssetStore and manifest', () => {
  const files = (url: string) => (url.endsWith('manifest.json')
    ? new Response(manifest(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((id) => ({ ...sound(id, 4), group: 'stream' }))))
    : /\/(a|c)\.m4a$/.test(url) ? new Response('', { status: 404 }) : new Response(new Uint8Array(4)));

  it('loads the other streamed files when some fail, and reports every failure', async () => {
    const s = store(files);
    const error = await s.loadGroup('stream').then(() => '', (e: Error) => e.message);
    expect(error).toContain('a.m4a');
    expect(error).toContain('c.m4a');
    expect(['b', 'd', 'e', 'f', 'g', 'h', 'i'].filter((id) => !s.has(id))).toEqual([]);
  });

  it('rejects a packed source that is not listed in inputs', () => {
    const packed = (inputs: string[]) => entry({
      type: 'texture', inputs: inputs.map((path) => ({ path })), texture: { pack: { r: 'ao.png', g: 'rough.png#g', b: 0 } },
    });
    expect(structureProblems({ entries: [packed(['ao.png', 'rough.png'])] })).toEqual([]);
    expect(structureProblems({ entries: [packed(['ao.png'])] })[0]).toContain('rough.png');
  });
});

describe('build and fetch', () => {
  let dir = '';
  let server: Server;
  let url = '';
  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), 'll-assets-'));
    server = createServer((req, res) => {
      if (req.url === '/blocked') { res.writeHead(403).end(); return; }
      res.writeHead(200, { 'content-type': 'audio/wav' }).end(wav);
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => { server.close(); rmSync(dir, { recursive: true, force: true }); });

  // 0.1 s of silence, 8 kHz mono 16-bit.
  const wav = (() => {
    const b = Buffer.alloc(44 + 1600);
    b.write('RIFF', 0); b.writeUInt32LE(36 + 1600, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
    b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28);
    b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(1600, 40);
    return b;
  })();
  const options = () => ({
    src: dir, out: join(dir, 'out'), creditsPath: join(dir, 'CREDITS.md'), basis: null, log: () => {},
  });
  const write = (entries: object[]) => writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ entries }));

  it('names exactly what to fetch by hand when a host refuses, and substitutes nothing', async () => {
    write([entry({ inputs: [{ path: 'downloads/x.wav', url: `${url}/blocked` }] })]);
    const lines: string[] = [];
    const failed = await fetchAll({ src: dir, log: (l: string) => lines.push(l) });
    expect(failed).toHaveLength(1);
    expect(lines.join('\n')).toContain(join(dir, 'downloads/x.wav'));
    expect(lines.join('\n')).toContain('https://example.invalid/a');
    expect(lines.join('\n')).toContain(`${url}/blocked`);
    expect(existsSync(join(dir, 'downloads/x.wav'))).toBe(false);
  });

  it('pins a checksum, converts, skips unchanged work and enforces the budget', async () => {
    write([entry({ inputs: [{ path: 'downloads/a.wav', url: `${url}/a.wav` }] })]);
    expect(await fetchAll({ src: dir, log: () => {} })).toEqual([]);
    expect(Object.keys(JSON.parse(readFileSync(join(dir, 'checksums.json'), 'utf8')))).toEqual(['downloads/a.wav']);
    const first = await build(options());
    expect(first.converted).toBe(1);
    expect(first.entries[0].url).toMatch(/^a\.[0-9a-f]{8}\.m4a$/);
    expect((await build(options())).converted).toBe(0);
    await expect(build({ ...options(), maxFirstBytes: 10 })).rejects.toThrow(/over the/);
    writeFileSync(join(dir, 'downloads/a.wav'), 'tampered');
    expect(await fetchAll({ src: dir, log: () => {} })).toHaveLength(1);
  }, 60_000);

  it('refuses to build without a licence', async () => {
    write([entry({ licence: '' })]);
    await expect(build(options())).rejects.toThrow(/missing licence/);
  });
});
