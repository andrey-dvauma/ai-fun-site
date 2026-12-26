/* АССИСТЕНТ — цели Метрики 115037848 (26.12.2026).
   Жёсткие события (reachGoal): *
   lead_form_view   — открыта страница заявки lead.html
   lead_form_start  — начал заполнять форму
   lead_submit      — заявка РЕАЛЬНО доставлена сервером (форма POST /api/lead → письмо Андрею)
   lead_send_click  — устаревшее: нажал «Отправить в мессенджер» (больше не основная цель)
   lead_copy_click  — скопировал текст заявки
   contact_click    — клик по прямому контакту: телефон / e-mail / Telegram / WhatsApp / MAX
   Важно: lead_submit отправляется ТОЛЬКО после успешного ответа серверного шлюза,
   который уже сохранил заявку и отправил письмо Андрею. */
(function () {
  var ID = 115037848;
  function goal(name, params) {
    try { if (typeof window.ym === 'function') window.ym(ID, 'reachGoal', name, params || {}); } catch (e) {}
  }
  window.afunGoal = goal;
  function channelFor(href) {
    href = String(href || '').toLowerCase();
    if (href.indexOf('wa.me') >= 0 || href.indexOf('whatsapp') >= 0) return 'whatsapp';
    if (href.indexOf('t.me/') >= 0 || href.indexOf('telegram') >= 0) return 'telegram';
    if (href.indexOf('max.ru') >= 0) return 'max';
    if (href.indexOf('imo.im') >= 0 || href.indexOf('profile.imo.im') >= 0) return 'imo';
    if (href.indexOf('tel:') === 0) return 'phone';
    if (href.indexOf('mailto:') === 0) return 'email';
    return '';
  }
  function closest(el, sel) {
    while (el && el !== document) { if (el.matches && el.matches(sel)) return el; el = el.parentElement; }
    return null;
  }
  document.addEventListener('click', function (e) {
    var a = closest(e.target, 'a[href]');
    if (!a) return;
    var id = a.id || '';
    if (id === 'tgLink' || id === 'waLink') return; // lead.html сам вызывает lead_send_click после валидации
    var href = a.getAttribute('href') || '';
    var ch = channelFor(href);
    if (ch) { goal('contact_click', { channel: ch }); return; }
    if (/lead\.html(?:[?#]|$)/.test(href)) { goal('lead_form_open'); return; }
  }, true);
  if (/\/lead\.html(?:[?#]|$)/.test(location.pathname)) goal('lead_form_view');
})();
