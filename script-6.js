
(function(){
  var anchorTimer = null;
  function headerOffset(){
    var h=document.querySelector('header.top');
    return (h ? h.getBoundingClientRect().height : 0) + 18;
  }
  function refinAnchorSafe(id){ try{ refineAnchor(id); }catch(e){} }
  function refineAnchor(id){
    var section = document.querySelector(id);
    var el = anchorTarget(section);
    if(!el) return;
    var h = document.querySelector('header.top');
    var desired = (h ? h.getBoundingClientRect().height : 0) + 18;
    var delta = el.getBoundingClientRect().top - desired;
    if(Math.abs(delta) > 1) window.scrollBy({top: delta, behavior:'auto'});
  }
  function anchorTarget(el){
    if(!el) return null;
    return el.querySelector('.section-head') || el.querySelector('.wrap') || el;
  }
  function scrollToAnchor(id){
    if(!id || id === '#') return false;
    var section = document.querySelector(id);
    if(!section) return false;
    if(id === '#top'){ window.scrollTo({top:0, behavior:'smooth'}); return true; }
    var el = anchorTarget(section);
    var top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset();
    window.scrollTo({top: Math.max(0, top), behavior:'smooth'});
    clearTimeout(anchorTimer);
    anchorTimer = setTimeout(function(){ refineAnchor(id); setTimeout(function(){ refinAnchorSafe(id); }, 350); }, 1000);
    return true;
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if(!a) return;
    var id = a.getAttribute('href');
    if(!id || id === '#') return;
    if(scrollToAnchor(id)){
      e.preventDefault();
      try{ history.replaceState(null,'',id); }catch(err){}
      var nav = document.querySelector('.nav');
      if(nav) nav.classList.remove('open');
    }
  });
  // если страница открыта уже с якорем — поправить после загрузки
  window.addEventListener('load', function(){
    if(location.hash) setTimeout(function(){
      var section = document.querySelector(location.hash);
      var el = anchorTarget(section);
      if(el){
        var top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset();
        window.scrollTo({top: Math.max(0, top), behavior:'auto'});
      }
    }, 80);
  });
})();
