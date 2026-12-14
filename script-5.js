
(function(){
/* кнопка наверх */
var top=document.getElementById('toTop');
function toggleTop(){if(top)top.classList.toggle('is-visible',window.scrollY>620)}
window.addEventListener('scroll',toggleTop,{passive:true});toggleTop();
if(top)top.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
/* схема человек + ИИ */
var cv=document.getElementById('mindCanvas'),stage=document.getElementById('mindStage');
if(!cv||!stage||window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var ctx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),pulses=[],raf=0,active=true,last=0,NA=null,NB=null,NC=null;
function centerOf(sel){var el=stage.querySelector(sel);if(!el)return null;var r=el.getBoundingClientRect(),sr=stage.getBoundingClientRect();return {x:r.left-sr.left+r.width/2,y:r.top-sr.top+r.height/2}}
function resize(){var r=stage.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);NA=centerOf('.mind-node--a')||{x:W*.18,y:H*.5};NB=centerOf('.mind-node--b')||{x:W*.82,y:H*.5};NC=centerOf('.mind-core')||{x:W*.5,y:H*.5};pulses=[];for(var i=0;i<34;i++)pulses.push({t:Math.random(),sp:.035+Math.random()*.05,dir:Math.random()<.5?1:-1,off:(Math.random()-.5)*28})}
function bez(t,a,b,c){var u=1-t;return {x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y}}
function draw(t){if(!W||!H)return;ctx.clearRect(0,0,W,H);
 var A=NA,B=NB,C=NC;
 // base curves
 ctx.lineWidth=1;ctx.strokeStyle='rgba(231,203,132,.48)';ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.bezierCurveTo(W*.36,H*.22,W*.64,H*.22,B.x,B.y);ctx.stroke();
 ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.bezierCurveTo(W*.36,H*.78,W*.64,H*.78,B.x,B.y);ctx.stroke();
 // pulses
 for(var i=0;i<pulses.length;i++){var p=pulses[i];p.t+=p.sp*.006*p.dir;if(p.t>1){p.t=1;p.dir=-1}if(p.t<0){p.t=0;p.dir=1}
  var a={x:A.x,y:A.y+p.off},b={x:B.x,y:B.y+p.off},c={x:W*.5,y:H*.5+p.off*1.6},q=bez(p.t,a,b,c);
  var g=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,9);g.addColorStop(0,'rgba(255,238,190,.95)');g.addColorStop(.4,'rgba(231,203,132,.5)');g.addColorStop(1,'rgba(201,162,39,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(q.x,q.y,9,0,6.283);ctx.fill();}
 // center pulse rings
 var ph=(t*.00055)%1;ctx.beginPath();ctx.arc(C.x,C.y,56+ph*44,0,6.283);ctx.strokeStyle='rgba(231,203,132,'+(0.5*(1-ph))+')';ctx.lineWidth=1.2;ctx.stroke();
 raf=requestAnimationFrame(draw)}
function loop(t){if(document.hidden||!active){raf=requestAnimationFrame(loop);return}if(t-last>32){last=t;draw(t)}else{raf=requestAnimationFrame(loop)}}
function start(){cancelAnimationFrame(raf);resize();if(W&&H)raf=requestAnimationFrame(loop)}
window.addEventListener('resize',function(){clearTimeout(window.__mcv);window.__mcv=setTimeout(start,180)});
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){active=e.isIntersecting})},{threshold:.1}).observe(stage)}
start();
})();
