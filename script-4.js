(function(){
/* Лёгкий hero-canvas: анимация только пока блок виден; без второго 60-fps цикла. */
var cv=document.getElementById('heroCanvas');
if(!cv||window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var ctx=cv.getContext('2d'),hero=cv.parentElement;
if(!ctx||!hero)return;
var W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,1.5),parts=[];
var mx=0,my=0,tx=0,ty=0,raf=0,last=0,running=false,visible=true;
function resize(){
  var r=hero.getBoundingClientRect();W=r.width;H=r.height;
  if(!W||!H)return;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  var n=W<700?14:(W<1100?24:36);parts=[];
  for(var i=0;i<n;i++)parts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.5,a:Math.random()*.5+.2,vx:(Math.random()-.5)*.10,vy:(Math.random()-.5)*.10,ph:Math.random()*6.28});
}
function ring(cx,cy,rad,rot,alpha,w){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.beginPath();ctx.ellipse(0,0,rad,rad*.56,0,0,Math.PI*2);ctx.strokeStyle='rgba(231,203,132,'+alpha+')';ctx.lineWidth=w;ctx.stroke();ctx.restore();}
function draw(t){
  ctx.clearRect(0,0,W,H);
  var cx=W*.79,cy=H*.40,base=Math.min(W,H);
  ring(cx,cy,base*.34,t*.000035,.10,.8);
  ring(cx,cy,base*.46,-t*.000028,.06,.7);
  var g=ctx.createRadialGradient(W*.78,H*.32,0,W*.78,H*.32,base*.48);
  g.addColorStop(0,'rgba(231,203,132,.10)');g.addColorStop(.5,'rgba(201,162,39,.035)');g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  var i,p;
  for(i=0;i<parts.length;i++){
    p=parts[i];p.x+=p.vx;p.y+=p.vy;
    if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;if(p.y<-20)p.y=H+20;if(p.y>H+20)p.y=-20;
    var tw=.55+.45*Math.sin(t*.0009+p.ph);
    ctx.beginPath();ctx.arc(p.x+mx,p.y+my,p.r,0,6.283);
    ctx.fillStyle='rgba(240,222,170,'+(p.a*tw)+')';ctx.fill();
    if(p.r>1.35){ctx.beginPath();ctx.arc(p.x+mx,p.y+my,p.r*4,0,6.283);ctx.fillStyle='rgba(231,203,132,'+(p.a*tw*.08)+')';ctx.fill();}
  }
  for(i=0;i<parts.length;i++){
    for(var j=i+1;j<parts.length;j++){
      var a=parts[i],b=parts[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;
      if(d2<11000){
        var al=(1-d2/11000)*.09;
        ctx.beginPath();ctx.moveTo(a.x+mx,a.y+my);ctx.lineTo(b.x+mx,b.y+my);
        ctx.strokeStyle='rgba(231,203,132,'+al+')';ctx.lineWidth=.5;ctx.stroke();
      }
    }
  }
}
function loop(t){
  if(!running)return;
  raf=requestAnimationFrame(loop);
  if(!visible||document.hidden)return;
  if(t-last<40)return;last=t;
  mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  draw(t);
}
function start(){if(running||!W||!H)return;running=true;last=0;raf=requestAnimationFrame(loop);}
function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;}
function setVisible(v){visible=v;if(v)start();else stop();}
if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){es.forEach(function(e){setVisible(e.isIntersecting)})},{threshold:.01}).observe(hero);
}else{start();}
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(visible)start();});
hero.addEventListener('pointermove',function(e){
  if(!visible)return;
  var r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*14;ty=((e.clientY-r.top)/r.height-.5)*10;
},{passive:true});
hero.addEventListener('pointerleave',function(){tx=0;ty=0});
var rt;
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){resize();if(visible)start();},200)},{passive:true});
resize();
if(visible)start();
})();
