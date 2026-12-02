/* =========================================================
   Service worker: guarda la app en el móvil para que funcione
   sin conexión. Sirve primero la copia guardada y, si hay
   conexión, descarga en segundo plano la versión más reciente
   (que se verá la próxima vez que se abra la app).
   Al cambiar la lista de archivos, sube el número de CACHE.
   ========================================================= */
var CACHE = 'mba-directivo-v1';
var FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/core.js',
  './js/srs.js',
  './js/gamification.js',
  './js/engine.js',
  './js/app.js',
  './content/curriculum.js',
  './content/modulo-01.js',
  './content/modulo-02.js',
  './content/modulo-03.js',
  './content/modulo-04.js',
  './content/modulo-05.js',
  './content/modulo-06.js',
  './content/modulo-07.js',
  './content/modulo-08.js',
  './content/modulo-09.js',
  './content/modulo-10.js',
  './content/modulo-11.js',
  './content/modulo-12.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(function () { return cached; });
        return cached || network;
      });
    })
  );
});
