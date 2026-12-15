/* Aaradhya Mart PWA Service Worker — root and GitHub Pages project-path safe */
const CACHE_NAME = 'aaradhya-mart-pwa-v12';
const BASE_URL = new URL('./', self.registration.scope);
const CORE_ASSETS = [
  './',
  'index.html',
  'fashion.html',
  'kirana.html',
  'print.html',
  'cart.html',
  'checkout.html',
  'payment.html',
  'my-orders.html',
  'track.html',
  'support.html',
  'about.html',
  'delivery-policy.html',
  'delivery-policy-hi.html',
  'ai.html',
  'admin.html',
  'style.css',
  'redesign.css',
  'bottom-nav.css',
  'app.js',
  'products.js',
  'shared.js',
  'bottom-nav.js',
  'manifest.json',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'assets/upi-qr.png',
  'icons/icon-192.png',
  'icons/icon-512.png'
].map(path => new URL(path, BASE_URL).href);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async url => {
      try { const res = await fetch(url, {cache:'reload'}); if (res.ok) await cache.put(url, res); } catch(e) {}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('aaradhya-mart-pwa-') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok && (res.type === 'basic' || res.type === 'cors')) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(req, res.clone());
      }
      return res;
    } catch (e) {
      const cached = await caches.match(req);
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const home = await caches.match(new URL('index.html', BASE_URL).href);
        if (home) return home;
      }
      return Response.error();
    }
  })());
});
