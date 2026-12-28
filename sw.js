const CACHE = 'motologger-pro-v1';
const ASSETS = ['./motologger_pro.html', './manifest.json', './icon-512.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));