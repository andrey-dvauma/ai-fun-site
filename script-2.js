
const b=document.getElementById('burger'),n=document.getElementById('nav');if(b){b.addEventListener('click',()=>{n.classList.toggle('open');b.textContent=n.classList.contains('open')?'✕':'☰'})}
const io=new IntersectionObserver((es,obs)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
