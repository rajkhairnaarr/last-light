/**
 * Offline cache for Home Screen installs. Does nothing in dev, inside a frame (the artifact link)
 * or where service workers are missing or refused.
 */
export function registerServiceWorker(): void {
  try {
    if (import.meta.env.DEV || window.top !== window || !window.isSecureContext || !('serviceWorker' in navigator)) return;
    // Vite puts a content hash in the entry script name, so it identifies the build.
    const entry = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src ?? '';
    const version = (entry.split('/').pop() ?? '').replace(/[^a-zA-Z0-9_-]/g, '') || 'dev';
    const script = new URL(`sw.js?v=${version}`, document.baseURI).href;
    navigator.serviceWorker.register(script)
      .then((reg) => workerFor(reg, script))
      .then(activated)
      .then((worker) => {
        // Files fetched before the worker took control are handed to it for caching.
        const urls = [location.href, ...performance.getEntriesByType('resource').map((r) => r.name)];
        worker.postMessage({ type: 'cache', urls });
      })
      .catch((e) => console.warn('Offline cache unavailable', e));
  } catch (e) {
    console.warn('Offline cache unavailable', e);
  }
}

/** This build's worker. During an update `active` (and `serviceWorker.ready`) is still the old one. */
function workerFor(reg: ServiceWorkerRegistration, script: string): Promise<ServiceWorker> {
  const find = () => [reg.installing, reg.waiting, reg.active].find((w) => w?.scriptURL === script);
  const now = find();
  if (now) return Promise.resolve(now);
  return new Promise((resolve) => reg.addEventListener('updatefound', () => {
    const next = find();
    if (next) resolve(next);
  }));
}

/** Resolves once the worker has activated, which is after it has removed the older caches. */
function activated(worker: ServiceWorker): Promise<ServiceWorker> {
  return new Promise((resolve, reject) => {
    const check = () => {
      if (worker.state === 'activated') resolve(worker);
      else if (worker.state === 'redundant') reject(new Error('the new service worker failed to install'));
    };
    worker.addEventListener('statechange', check);
    check();
  });
}
