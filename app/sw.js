/* Keeps this small page on the phone, so the app starts fast and can say when there is no internet. Newest first. */
const KEEP = 'shell', FILES = ['./', 'app.webmanifest', 'link.js', '../img/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(KEEP).then(c => c.put(u.origin + u.pathname, k)); } return r; }).catch(() => caches.match(u.origin + u.pathname).then(r => r || Response.error())));
});
