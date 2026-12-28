'use strict';
// АУДИТ ИНФОРМАЦИИ: свежая HTML-страница при каждом обновлении (F5), мимо кэша браузера.
// GitHub Pages отдаёт index.html с Cache-Control: max-age=600; этот SW запрашивает
// навигацию с cache:'reload', поэтому браузер не показывает старую копию до 10 минут.
const SW_VERSION = 'afun-nav-20261228-3';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Перехватываем только переходы по страницам (F5, адресная строка, ссылки).
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  event.respondWith((async () => {
    try {
      // cache:'reload' — идём в сеть мимо HTTP-кэша браузера и просим CDN не отдавать старую копию.
      const fresh = await fetch(req, { cache: 'reload' });
      return fresh;
    } catch (e) {
      // Нет сети — показываем понятное сообщение (офлайн-кэш HTML намеренно не храним,
      // чтобы никогда не показать устаревшую страницу).
      return new Response('<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Нет соединения — АУДИТ ИНФОРМАЦИИ</title></head><body style="margin:0;background:#07120e;color:#f4ecdd;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center"><div><h1 style="font-size:22px;font-weight:600;margin:0 0 10px">Нет соединения</h1><p style="margin:0 0 14px;color:#cfc4ae">Проверьте интернет и обновите страницу.</p><p style="margin:0"><a href="" style="color:#e8cf9f">Обновить</a></p></div></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
  })());
});
