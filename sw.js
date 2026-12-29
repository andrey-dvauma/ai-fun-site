'use strict';
// Аэроассистент: свежая HTML-страница при каждом обновлении (F5), мимо кэша браузера.
// GitHub Pages отдаёт index.html с Cache-Control: max-age=600; этот SW запрашивает
// навигацию с cache:'reload', поэтому браузер не показывает старую копию до 10 минут.
const SW_VERSION = 'aeroassistant-nav-20261229-1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Старый аудит-кэш и любые кэши прошлой версии сайта больше не нужны.
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (e) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Перехватываем только переходы по страницам (F5, адресная строка, ссылки).
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  event.respondWith((async () => {
    try {
      // cache:'reload' — идём в сеть мимо HTTP-кэша браузера.
      const fresh = await fetch(req, { cache: 'reload' });
      return fresh;
    } catch (e) {
      // Нет сети — понятное сообщение. Офлайн-кэш HTML намеренно не храним.
      return new Response('<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Нет соединения — Аэроассистент</title></head><body style="margin:0;background:#102f36;color:#f7f1e5;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px"><div><h1 style="font-family:Georgia,serif;font-weight:500;font-size:26px;margin:0 0 10px">Нет соединения</h1><p style="margin:0 0 14px;color:#d4c8b5">Проверьте интернет и обновите страницу.</p><p style="margin:0"><a href="" style="color:#f1b65e">Обновить</a></p></div></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
  })());
});
