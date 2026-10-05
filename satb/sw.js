// Служба офлайн-работы. Шаблон: scripts/build-ipad.mjs подставляет BUILD_ID и PRECACHE.
// Первое открытие приложения с интернетом кладёт в кэш все его файлы; дальше оно работает без сети.
// Новая сборка получает новый BUILD_ID: она скачивается в фоне и сразу заменяет старую.
const BUILD_ID = '761f2020f671d6d9';
const CACHE = 'ipad-app-' + BUILD_ID;
const PRECACHE = [
  "./",
  "./_next/static/I-kp9V1iIfWPbN339p34N/_buildManifest.js",
  "./_next/static/I-kp9V1iIfWPbN339p34N/_ssgManifest.js",
  "./_next/static/chunks/1.da5e0fee262e5048.js",
  "./_next/static/chunks/100.4d95f9c794fbe02c.js",
  "./_next/static/chunks/109.176d61248f2d7c77.js",
  "./_next/static/chunks/113-db83556b2929445b.js",
  "./_next/static/chunks/119.f1b83365f928fe4f.js",
  "./_next/static/chunks/139.7a5a8e93a21948c1.js",
  "./_next/static/chunks/141.783d1b2367f1271f.js",
  "./_next/static/chunks/183.45ab02f4d880994a.js",
  "./_next/static/chunks/215.8e0e4617b5d0be9d.js",
  "./_next/static/chunks/216-e82a6098a798596a.js",
  "./_next/static/chunks/218.6c4324bc095ae419.js",
  "./_next/static/chunks/255-9c0c72a5d4870e58.js",
  "./_next/static/chunks/257-eec537637931d197.js",
  "./_next/static/chunks/316.c4ea19bc022c19ae.js",
  "./_next/static/chunks/340.e99de4f19ab0a2da.js",
  "./_next/static/chunks/424.913c945ab77001fd.js",
  "./_next/static/chunks/490.38f86a7b77478a2b.js",
  "./_next/static/chunks/4bd1b696-c023c6e3521b1417.js",
  "./_next/static/chunks/510.54553bac8453e3de.js",
  "./_next/static/chunks/601.889a09d236b30f74.js",
  "./_next/static/chunks/646.f342b7cffc01feb0.js",
  "./_next/static/chunks/655.a50671e42da221af.js",
  "./_next/static/chunks/665.9fd3f51c83d96880.js",
  "./_next/static/chunks/693.cbb1c7edbc0a66ad.js",
  "./_next/static/chunks/705.7979f32a7efe58a5.js",
  "./_next/static/chunks/786.37eaaa00898b60f3.js",
  "./_next/static/chunks/907.0be6037f9f6a0191.js",
  "./_next/static/chunks/932.71a34ee6b19cc14a.js",
  "./_next/static/chunks/935.96665582b68c31bb.js",
  "./_next/static/chunks/app/_not-found/page-0ff330d556b94bd2.js",
  "./_next/static/chunks/app/layout-2740b49a0f29302b.js",
  "./_next/static/chunks/app/page-d69ed7d69bede6b1.js",
  "./_next/static/chunks/d8fdeb5e.daeebdec79bcfaee.js",
  "./_next/static/chunks/framework-4891de286d38ef96.js",
  "./_next/static/chunks/main-8c9b88bd887a6e91.js",
  "./_next/static/chunks/main-app-f84f53d0124f6020.js",
  "./_next/static/chunks/pages/_app-82835f42865034fa.js",
  "./_next/static/chunks/pages/_error-013f4188946cdd04.js",
  "./_next/static/chunks/polyfills-42372ed130431b0a.js",
  "./_next/static/chunks/webpack-c3aaca277c536d1f.js",
  "./_next/static/css/d1e32475f31e37c6.css",
  "./_next/static/media/165cd4a211bdcb42-s.p.woff2",
  "./_next/static/media/1f173e5e25f3efee-s.woff2",
  "./_next/static/media/3b2357b09643eafd-s.p.woff2",
  "./_next/static/media/48e2044251ef3125-s.p.woff2",
  "./_next/static/media/5132fcc85a350a86-s.woff2",
  "./_next/static/media/56e748dc30abd173-s.p.woff2",
  "./_next/static/media/608d124cf00e7a3c-s.woff2",
  "./_next/static/media/6942631257e4c671-s.woff2",
  "./_next/static/media/88f1bc133d83ead6-s.woff2",
  "./_next/static/media/904be59b21bd51cb-s.p.woff2",
  "./_next/static/media/a13bfc8308e70fe9-s.woff2",
  "./_next/static/media/ad30967cba1378b1-s.woff2",
  "./_next/static/media/b13bb98cecf31cc0-s.p.woff2",
  "./_next/static/media/b1f344208eb4edfe-s.woff2",
  "./_next/static/media/b93d57822ca0e8f8-s.p.woff2",
  "./_next/static/media/bf24a9759715e608-s.woff2",
  "./_next/static/media/bf777d47ae4d361e-s.woff2",
  "./_next/static/media/cd7d66b3623a33f6-s.woff2",
  "./_next/static/media/dcc593aea1eca373-s.p.woff2",
  "./_next/static/media/decb493150c28da4-s.woff2",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./index.html",
  "./index.txt",
  "./manifest.webmanifest",
  "./samples/piano-data.js",
  "./samples/piano/A0.mp3",
  "./samples/piano/A1.mp3",
  "./samples/piano/A2.mp3",
  "./samples/piano/A3.mp3",
  "./samples/piano/A4.mp3",
  "./samples/piano/A5.mp3",
  "./samples/piano/A6.mp3",
  "./samples/piano/A7.mp3",
  "./samples/piano/C1.mp3",
  "./samples/piano/C2.mp3",
  "./samples/piano/C3.mp3",
  "./samples/piano/C4.mp3",
  "./samples/piano/C5.mp3",
  "./samples/piano/C6.mp3",
  "./samples/piano/C7.mp3",
  "./samples/piano/C8.mp3",
  "./samples/piano/Ds1.mp3",
  "./samples/piano/Ds2.mp3",
  "./samples/piano/Ds3.mp3",
  "./samples/piano/Ds4.mp3",
  "./samples/piano/Ds5.mp3",
  "./samples/piano/Ds6.mp3",
  "./samples/piano/Ds7.mp3",
  "./samples/piano/Fs1.mp3",
  "./samples/piano/Fs2.mp3",
  "./samples/piano/Fs3.mp3",
  "./samples/piano/Fs4.mp3",
  "./samples/piano/Fs5.mp3",
  "./samples/piano/Fs6.mp3",
  "./samples/piano/Fs7.mp3",
  "./samples/piano/LICENSE.txt"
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
