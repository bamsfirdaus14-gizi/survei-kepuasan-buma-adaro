/* Service worker – aplikasi HP survei kepuasan.
   Halaman & aset diambil dari jaringan dulu (supaya selalu versi terbaru),
   lalu cadangan dari cache jika sinyal hilang. Data survei (Google Apps Script) tidak pernah di-cache. */
const CACHE = 'survei-patra-v1';
const INTI = ['./', './index.html', './dashboard.html', './config.js',
  './assets/style.css', './assets/tema-dashboard.css', './assets/data.js', './assets/analisis.js', './assets/pwa.js', './assets/chart.umd.min.js',
  './assets/ikon/form-192.png', './assets/ikon/dash-192.png', './manifest-survei.webmanifest', './manifest-dashboard.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // POST jawaban & data dashboard langsung ke jaringan
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const salin = res.clone(); caches.open(CACHE).then((c) => c.put(req, salin)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
