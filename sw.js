const CACHE_NAME = 'dfteam-eg-v5';
const ASSETS = ['/', '/index.html', '/manifest.json', '/assets/hero-lab.jpg', '/assets/projects-esp32.jpg', '/assets/research-quantum.jpg', '/data/news.json', '/data/certificates.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => caches.match('/index.html'))));
});
