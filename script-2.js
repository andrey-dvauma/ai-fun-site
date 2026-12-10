
const b=document.getElementById('burger'),n=document.getElementById('nav');if(b){b.addEventListener('click',()=>{n.classList.toggle('open');b.textContent=n.classList.contains('open')?'✕':'☰'})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
