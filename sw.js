'use strict';
// АВИААС: свежая HTML-страница при каждом обновлении (F5), мимо кэша браузера.
// GitHub Pages отдаёт index.html с Cache-Control: max-age=600; этот SW запрашивает
// навигацию с cache:'reload', поэтому браузер не показывает старую копию до 10 минут.
const SW_VERSION = 'aviassistant-nav-20261230-10';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (e) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  event.respondWith((async () => {
    try {
      const fresh = await fetch(req, { cache: 'reload' });
      return fresh;
    } catch (e) {
      return new Response('<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Нет соединения — АВИААС</title></head><body style="margin:0;background:#12110e;color:#f6ecd8;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px"><div><h1 style="font-family:Georgia,serif;font-weight:500;font-size:26px;margin:0 0 10px">Нет соединения</h1><p style="margin:0 0 14px;color:#b6aa92">Проверьте интернет и обновите страницу.</p><p style="margin:0"><a href="" style="color:#d8b36d">Обновить</a></p></div></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
  })());
});
