// Caches the shell and assets per build version (?v=... set at registration).
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `last-light-${VERSION}`;
const SHELL = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/apple-touch-icon.png'];
/** Names carrying a content hash never change, so the cached copy is always right. */
const HASHED = /(-[A-Za-z0-9_-]{8}\.(js|css)|\.[0-9a-f]{8}\.(ktx2|glb|m4a))$/;

const mine = (url) => url.startsWith(self.registration.scope);
const isHtml = (response) => /text\/html/i.test(response.headers.get('content-type') ?? '');
const isPage = (url) => /(\/|\.html)$/.test(new URL(url, self.location.href).pathname);
const addAll = async (urls) => {
  const cache = await caches.open(CACHE);
  // One missing file must not lose the rest.
  await Promise.all(urls.map(async (u) => {
    try {
      if (await cache.match(u)) return;
      const response = await fetch(u);
      // A server's fallback page must not be kept under a script or asset name.
      if (response.ok && (isPage(u) || !isHtml(response))) await cache.put(u, response);
    } catch { /* fetched again when used */ }
  }));
};

self.addEventListener('install', (event) => {
  event.waitUntil(addAll(SHELL).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('last-light-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'cache') event.waitUntil(addAll(event.data.urls.filter(mine)));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !mine(request.url) || request.headers.has('range')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const page = request.mode === 'navigate';
    const fresh = request.cache === 'reload' || request.cache === 'no-store';
    if (!fresh && HASHED.test(new URL(request.url).pathname)) {
      const hit = await cache.match(request);
      if (hit) return hit;
    }
    try {
      const response = await fetch(request);
      if (response.ok && (page || !isHtml(response))) {
        // put() resolves only when the whole body has arrived: the page must not wait for that.
        event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
      }
      return response;
    } catch (e) {
      const hit = await cache.match(request, { ignoreSearch: page });
      if (hit) return hit;
      throw e;
    }
  })());
});
