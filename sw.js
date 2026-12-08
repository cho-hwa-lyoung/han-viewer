const V = 'han-viewer-v2';
const PRE = ["./", "index.html", "fonts.css", "manifest.webmanifest", "lib/cfb.min.js", "lib/html2canvas.min.js", "lib/jspdf.umd.min.js", "lib/jszip.min.js", "lib/pako_inflate.min.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/hcrb-0.woff2", "fonts/hcrb-1.woff2", "fonts/hcrb-10.woff2", "fonts/hcrb-11.woff2", "fonts/hcrb-12.woff2", "fonts/hcrb-13.woff2", "fonts/hcrb-14.woff2", "fonts/hcrb-15.woff2", "fonts/hcrb-2.woff2", "fonts/hcrb-3.woff2", "fonts/hcrb-4.woff2", "fonts/hcrb-5.woff2", "fonts/hcrb-6.woff2", "fonts/hcrb-7.woff2", "fonts/hcrb-8.woff2", "fonts/hcrb-9.woff2", "fonts/hcrd-0.woff2", "fonts/hcrd-1.woff2", "fonts/hcrd-10.woff2", "fonts/hcrd-11.woff2", "fonts/hcrd-12.woff2", "fonts/hcrd-13.woff2", "fonts/hcrd-14.woff2", "fonts/hcrd-15.woff2", "fonts/hcrd-2.woff2", "fonts/hcrd-3.woff2", "fonts/hcrd-4.woff2", "fonts/hcrd-5.woff2", "fonts/hcrd-6.woff2", "fonts/hcrd-7.woff2", "fonts/hcrd-8.woff2", "fonts/hcrd-9.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin, gf = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !gf) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(V).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; })));
});
