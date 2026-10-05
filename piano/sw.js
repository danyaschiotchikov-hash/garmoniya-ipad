// Служба офлайн-работы. Шаблон: scripts/build-ipad.mjs подставляет BUILD_ID и PRECACHE.
// Первое открытие приложения с интернетом кладёт в кэш все его файлы; дальше оно работает без сети.
// Новая сборка получает новый BUILD_ID: она скачивается в фоне и сразу заменяет старую.
const BUILD_ID = '4020cebcedac4a55';
const CACHE = 'ipad-app-' + BUILD_ID;
const PRECACHE = [
  "./",
  "./apple-touch-icon.png",
  "./assets/VexflowAdapter-DNx-SNnC.js",
  "./assets/debug-D5i1wlNI.js",
  "./assets/index-Cb2MYXOp.js",
  "./assets/index-IJP1zYJ-.css",
  "./assets/montserrat-cyrillic-p6IpLZeA.woff2",
  "./assets/montserrat-latin-Dk9Pm7OY.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Частичные запросы (Range) из кэша не отдаём: кэш хранит целые файлы
  if (request.headers.has('range')) return;
  event.respondWith(answer(request));
});

async function answer(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.status === 200) cache.put(request, response.clone());
    return response;
  } catch (error) {
    // Сети нет, а такого адреса в кэше нет: открываем страницу приложения
    if (request.mode === 'navigate') {
      const index = await cache.match(new URL('./index.html', self.registration.scope).href);
      if (index) return index;
    }
    throw error;
  }
}
