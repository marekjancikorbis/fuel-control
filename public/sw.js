// App-shell cache: network-first for the page, cache-first for hashed build files and OCR files.
// Firestore keeps its own offline cache, so data is not handled here.
// v2: drops caches from v1, which could hold an HTML page saved under a .js URL
const CACHE = 'fuelcontrol-v3'; // v3: new app icons

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/', '/manifest.webmanifest', '/icons/icon-192.png'])));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    const url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== location.origin) return;

    if (e.request.mode === 'navigate') {
        e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
            .then(res => { caches.open(CACHE).then(c => c.put('/', res.clone())); return res; })
            .catch(() => caches.match('/')));
        return;
    }
    if (url.pathname.startsWith('/build/') || url.pathname.startsWith('/tesseract/') || url.pathname.startsWith('/icons/')) {
        e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
            if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
            return res;
        })));
    }
});
