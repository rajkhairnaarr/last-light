export type Fetch = (url: string, init?: RequestInit) => Promise<Response>;

export interface DownloadOptions {
  fetch: Fetch;
  /** Expected size. A different size means a missing or stale file. */
  bytes: number;
  onBytes(received: number): void;
  retries?: number;
  /** Abort when no data arrives for this long. */
  stallMs?: number;
  retryDelayMs?: number;
}

/** Streams one file with a stall timeout and retries. */
export async function download(url: string, opts: DownloadOptions): Promise<ArrayBuffer> {
  const { retries = 2, stallMs = 20_000, retryDelayMs = 400 } = opts;
  const name = url.split('/').pop() ?? url;
  let reason = '';
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, retryDelayMs * attempt));
    const abort = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const alive = () => {
      clearTimeout(timer);
      timer = setTimeout(() => abort.abort(new Error('the connection stalled')), stallMs);
    };
    try {
      alive();
      const res = await opts.fetch(url, { signal: abort.signal, cache: attempt ? 'reload' : 'default' });
      if (!res.ok) throw new Error(`server answered ${res.status}`);
      const data = await readAll(res, (n) => { alive(); opts.onBytes(n); });
      if (data.byteLength !== opts.bytes) throw new Error(`expected ${opts.bytes} bytes, got ${data.byteLength}`);
      opts.onBytes(data.byteLength);
      return data;
    } catch (e) {
      reason = e instanceof Error ? e.message : String(e);
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`Could not download ${name}: ${reason}. Check the connection and retry.`);
}

async function readAll(res: Response, onBytes: (received: number) => void): Promise<ArrayBuffer> {
  if (!res.body) return res.arrayBuffer();
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.byteLength;
    onBytes(size);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.byteLength; }
  return out.buffer;
}
