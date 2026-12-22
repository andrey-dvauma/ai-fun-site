(function(){
/* кнопка наверх */
var top=document.getElementById('toTop');
function toggleTop(){if(top)top.classList.toggle('is-visible',window.scrollY>620)}
window.addEventListener('scroll',toggleTop,{passive:true});toggleTop();
if(top)top.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});

/* схема человек + ИИ: лёгкая — без градиентов на каждый импульс, только пока блок виден */
var cv=document.getElementById('mindCanvas'),stage=document.getElementById('mindStage');
if(!cv||!stage||window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var ctx=cv.getContext('2d');
if(!ctx)return;
var W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,1.5),pulses=[],raf=0,running=false,visible=false,last=0,NA=null,NB=null,NC=null;
function centerOf(sel){var el=stage.querySelector(sel);if(!el)return null;var r=el.getBoundingClientRect(),sr=stage.getBoundingClientRect();return {x:r.left-sr.left+r.width/2,y:r.top-sr.top+r.height/2};}
function resize(){
  var r=stage.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  NA=centerOf('.mind-node--a')||{x:W*.18,y:H*.5};NB=centerOf('.mind-node--b')||{x:W*.82,y:H*.5};NC=centerOf('.mind-core')||{x:W*.5,y:H*.5};
  pulses=[];for(var i=0;i<14;i++)pulses.push({t:Math.random(),sp:.035+Math.random()*.05,dir:Math.random()<.5?1:-1,off:(Math.random()-.5)*28});
}
function bez(t,a,b,c){var u=1-t;return {x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y};}
function draw(t){
  ctx.clearRect(0,0,W,H);
  var A=NA,B=NB,C=NC;if(!A||!B||!C)return;
  ctx.lineWidth=1;ctx.strokeStyle='rgba(231,203,132,.48)';
  ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.bezierCurveTo(W*.36,H*.22,W*.64,H*.22,B.x,B.y);ctx.stroke();
  ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.bezierCurveTo(W*.36,H*.78,W*.64,H*.78,B.x,B.y);ctx.stroke();
  for(var i=0;i<pulses.length;i++){
    var p=pulses[i];p.t+=p.sp*.006*p.dir;if(p.t>1){p.t=1;p.dir=-1}if(p.t<0){p.t=0;p.dir=1}
    var a={x:A.x,y:A.y+p.off},b={x:B.x,y:B.y+p.off},c={x:W*.5,y:H*.5+p.off*1.6},q=bez(p.t,a,b,c);
    ctx.beginPath();ctx.arc(q.x,q.y,7,0,6.283);ctx.fillStyle='rgba(231,203,132,.16)';ctx.fill();
    ctx.beginPath();ctx.arc(q.x,q.y,2.2,0,6.283);ctx.fillStyle='rgba(255,238,190,.92)';ctx.fill();
  }
  var ph=(t*.00055)%1;ctx.beginPath();ctx.arc(C.x,C.y,56+ph*44,0,6.283);
  ctx.strokeStyle='rgba(231,203,132,'+(0.5*(1-ph))+')';ctx.lineWidth=1.2;ctx.stroke();
}
function loop(t){
  if(!running)return;
  raf=requestAnimationFrame(loop);
  if(!visible||document.hidden)return;
  if(t-last<40)return;last=t;draw(t);
}
function start(){if(running||!W||!H)return;running=true;last=0;raf=requestAnimationFrame(loop);}
function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;}
function setVisible(v){visible=v;if(v)start();else stop();}
if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){es.forEach(function(e){setVisible(e.isIntersecting)})},{threshold:.05}).observe(stage);
}else{visible=true;start();}
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(visible)start();});
var rt;
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){resize();if(visible)start();},200)},{passive:true});
resize();
if(visible)start();
})();
