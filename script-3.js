(function(){
/* Перевод по требованию: Google Translate грузится только если пользователь выбрал язык. */
var SHORT={ru:'RU',en:'EN',de:'DE',fr:'FR',es:'ES',it:'IT',pt:'PT',tr:'TR','zh-CN':'中文',ar:'AR'};
var saved='ru';try{saved=localStorage.getItem('ya_ii_lang')||'ru'}catch(e){}
var combo=null,pendingLang=null,gtLoading=false;
function setLabel(lang){var n=document.getElementById('langNow');if(n)n.textContent=SHORT[lang]||lang.toUpperCase();var m=document.getElementById('langMenu');if(m){var bs=m.querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('is-active',bs[i].getAttribute('data-lang')===lang)}try{document.documentElement.lang=lang==='ru'?'ru':lang}catch(e){}try{document.documentElement.dir=lang==='ar'?'rtl':'ltr'}catch(e){}}
function note(t){var d=document.createElement('div');d.className='lang-note';d.textContent=t;document.body.appendChild(d);d.style.display='block';setTimeout(function(){d.style.display='none';d.remove()},6000)}
function findCombo(){var b=document.getElementById('google_translate_element');if(b){var c=b.querySelector('select.goog-te-combo');if(c)return c}return null}
function loadGT(){
  if(gtLoading||findCombo())return;gtLoading=true;
  var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';sc.async=true;
  sc.onerror=function(){gtLoading=false;note('Перевод сейчас недоступен (Google не загрузился). Сайт работает на русском.')};
  document.head.appendChild(sc);
}
function applyLang(lang){
  if(lang==='ru'){try{localStorage.setItem('ya_ii_lang','ru')}catch(e){}setLabel('ru');location.reload();return}
  combo=findCombo();
  if(!combo){pendingLang=lang;setLabel(lang);note('Перевод загружается…');loadGT();return}
  try{combo.value=lang;combo.dispatchEvent(new Event('change'));try{localStorage.setItem('ya_ii_lang',lang)}catch(e){}setLabel(lang)}catch(e){note('Не удалось включить перевод.')}
}
window.googleTranslateElementInit=function(){
  try{window.google.translate.TranslateElement({pageLanguage:'ru',includedLanguages:'en,de,fr,es,it,pt,tr,zh-CN,ar',autoDisplay:false},'google_translate_element')}catch(e){}
  var tries=0;var t=setInterval(function(){
    combo=findCombo();tries++;
    if(combo){clearInterval(t);var want=pendingLang||saved;if(want&&want!=='ru'){pendingLang=null;applyLang(want)}}
    else if(tries>40){clearInterval(t);note('Перевод сейчас недоступен. Сайт работает на русском.')}
  },500);
};
function boot(){
  var btn=document.getElementById('langBtn'),menu=document.getElementById('langMenu');
  if(btn&&menu){
    btn.addEventListener('click',function(e){e.stopPropagation();menu.classList.toggle('is-open')});
    document.addEventListener('click',function(){menu.classList.remove('is-open')});
    menu.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button[data-lang]'):null;if(!b)return;e.stopPropagation();menu.classList.remove('is-open');applyLang(b.getAttribute('data-lang'))});
  }
  setLabel(saved);
  if(saved&&saved!=='ru')loadGT();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
