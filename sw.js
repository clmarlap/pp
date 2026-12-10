const prefix = 'pingpod-scoreboard:' + self.registration.scope + ':';
const cacheName = prefix + 'v3';
const shell = ['./index.html', './manifest.webmanifest', './icon.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match('./index.html')));
  } else if (shell.some(path => new URL(path, self.registration.scope).href === request.url)) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(request)));
  }
});
