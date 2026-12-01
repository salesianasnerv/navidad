/* Service worker de Juegos de Navidad.
   Sube el número de VERSION cada vez que cambies la web, para que los móviles y ordenadores descarguen lo nuevo.
   Guarda toda la web para que funcione sin conexión (útil en clase si falla la wifi). */
const VERSION = 'navidad-v4';
const BASICO = [
  './',
  'css/estilo.css',
  'css/juego.css',
  'favicon.ico',
  'herramientas/bingo-humano.html',
  'herramientas/bingo.html',
  'herramientas/candado.html',
  'herramientas/comun.js',
  'herramientas/dos-verdades.html',
  'herramientas/escape.html',
  'herramientas/escondido.html',
  'herramientas/furor.html',
  'herramientas/herr.css',
  'herramientas/marcador.html',
  'herramientas/pictionary.html',
  'herramientas/quiz.html',
  'herramientas/ruleta.html',
  'herramientas/stop.html',
  'herramientas/tarjetas.html',
  'icons/apple-touch-icon.png',
  'icons/icon-16.png',
  'icons/icon-192.png',
  'icons/icon-32.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'img/logo-blanco.png',
  'imprimir/bingo-humano.html',
  'imprimir/escape-sobres.html',
  'imprimir/estrellas.html',
  'imprimir/imprimir.css',
  'imprimir/stop.html',
  'index.html',
  'js/app.js',
  'js/bingo-humano.js',
  'js/datos.js',
  'js/escape.js',
  'js/juego.js',
  'juego.html',
  'manifest.webmanifest',
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASICO)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fuentes = url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com';
  if (url.origin !== location.origin && !fuentes) return; // Spotify y demás, directos
  // Primero la red (para ver siempre lo último) y, si no hay conexión, la copia guardada.
  e.respondWith(fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
