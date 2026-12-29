// Offline support. Online, the newest files are used straight away; offline, or when the
// network takes too long, the saved copy is used.
// Every request skips the browser's own cache: GitHub Pages lets it keep files for 10 minutes,
// which could otherwise save an old page as the new version.
const CACHE = 'cram-v19';
const FILES = ['./', './index.html', './decks.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const WAIT = 2500; // ms

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = req.mode === 'navigate' ? './' : req.url;
  const fresh = fetch(url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(url, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const cached = await (await caches.open(CACHE)).match(url, { ignoreSearch: true });
    if (!cached) return fresh;
    const late = new Promise(done => setTimeout(done, WAIT, cached));
    return Promise.race([fresh.then(res => res.ok ? res : cached, () => cached), late]);
  })());
});
