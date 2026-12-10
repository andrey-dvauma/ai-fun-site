
(function(){
var cv=document.getElementById('heroCanvas');
if(!cv||window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var ctx=cv.getContext('2d'),hero=cv.parentElement;
var W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),parts=[],sparks=[],mx=0,my=0,tx=0,ty=0,raf=0,last=0;
function resize(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);var n=W<700?26:(W<1100?42:66);parts=[];for(var i=0;i<n;i++){parts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.5,a:Math.random()*.5+.2,vx:(Math.random()-.5)*.10,vy:(Math.random()-.5)*.10,ph:Math.random()*6.28})}}
function ring(cx,cy,rad,rot,alpha,w){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.beginPath();ctx.ellipse(0,0,rad,rad*.56,0,0,Math.PI*2);ctx.strokeStyle='rgba(231,203,132,'+alpha+')';ctx.lineWidth=w;ctx.stroke();ctx.restore()}
function draw(t){if(!W||!H)return;ctx.clearRect(0,0,W,H);
 // subtle orbiting light structure right where the card sits
 var cx=W*.79,cy=H*.40;
 ring(cx,cy,Math.min(W,H)*.34,t*.000035,.10,.8);
 ring(cx,cy,Math.min(W,H)*.46,-t*.000028,.06,.7);
 ring(cx,cy,Math.min(W,H)*.55,t*.00002,.045,.6);
 // aurora orbs
 var g=ctx.createRadialGradient(W*.78,H*.32,0,W*.78,H*.32,Math.min(W,H)*.48);g.addColorStop(0,'rgba(231,203,132,.10)');g.addColorStop(.5,'rgba(201,162,39,.035)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // particles
 for(var i=0;i<parts.length;i++){var p=parts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;if(p.y<-20)p.y=H+20;if(p.y>H+20)p.y=-20;var tw=.55+.45*Math.sin(t*.0009+p.ph);ctx.beginPath();ctx.arc(p.x+mx,p.y+my,p.r,0,6.283);ctx.fillStyle='rgba(240,222,170,'+(p.a*tw)+')';ctx.fill();if(p.r>1.35){ctx.beginPath();ctx.arc(p.x+mx,p.y+my,p.r*4,0,6.283);ctx.fillStyle='rgba(231,203,132,'+(p.a*tw*.08)+')';ctx.fill()}}
 // links
 for(var i=0;i<parts.length;i++){for(var j=i+1;j<parts.length;j++){var a=parts[i],b=parts[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<15000){var al=(1-d2/15000)*.10;ctx.beginPath();ctx.moveTo(a.x+mx,a.y+my);ctx.lineTo(b.x+mx,b.y+my);ctx.strokeStyle='rgba(231,203,132,'+al+')';ctx.lineWidth=.5;ctx.stroke()}}}
 // soft moving glow
 var cx2=W*.78+Math.sin(t*.00025)*24,cy2=H*.35+Math.cos(t*.0003)*16;
 var rg=ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,130);rg.addColorStop(0,'rgba(255,240,196,.055)');rg.addColorStop(1,'rgba(255,240,196,0)');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(cx2,cy2,130,0,6.283);ctx.fill();
 raf=requestAnimationFrame(draw)}
function loop(t){if(document.hidden){raf=requestAnimationFrame(loop);return}if(t-last>30){last=t;draw(t)}else{raf=requestAnimationFrame(loop)}}
function start(){cancelAnimationFrame(raf);resize();if(parts.length)raf=requestAnimationFrame(loop)}
window.addEventListener('resize',function(){clearTimeout(window.__hcv);window.__hcv=setTimeout(start,180)});
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*18;ty=((e.clientY-r.top)/r.height-.5)*12},{passive:true});
hero.addEventListener('pointerleave',function(){tx=0;ty=0});
function smooth(){mx+=(tx-mx)*.035;my+=(ty-my)*.035;requestAnimationFrame(smooth)}
document.addEventListener('visibilitychange',function(){if(!document.hidden)start()});
start();smooth();
})();
