const CACHE = 'snc-v1';
const ARQUIVOS = [
  './',
  'index.html',
  'css/style.css',
  'js/schema.js',
  'js/render.js',
  'js/resumo.js',
  'js/storage.js',
  'js/importar.js',
  'js/app.js',
  'img/logo.png',
  'img/icon-192.png',
  'img/icon-512.png',
  'manifest.json'
];

self.addEventListener('install', function (evento) {
  evento.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ARQUIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (evento) {
  evento.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(chaves.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (evento) {
  if (evento.request.method !== 'GET') return;
  const url = new URL(evento.request.url);
  if (url.origin !== location.origin) return;

  if (evento.request.mode === 'navigate') {
    evento.respondWith(
      fetch(evento.request).then(function (resp) {
        const copia = resp.clone();
        caches.open(CACHE).then(function (cache) { cache.put(evento.request, copia); });
        return resp;
      }).catch(function () {
        return caches.match(evento.request).then(function (resposta) {
          return resposta || caches.match('index.html');
        });
      })
    );
    return;
  }

  evento.respondWith(
    caches.match(evento.request).then(function (resposta) {
      if (resposta) return resposta;
      return fetch(evento.request).then(function (resp) {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(CACHE).then(function (cache) { cache.put(evento.request, copia); });
        }
        return resp;
      });
    })
  );
});
