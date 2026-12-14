const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.querySelectorAll('.appointment').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const r=f.querySelector('.result');r.hidden=false;r.textContent='El servicio de citas no está disponible en este momento. No se envió tu solicitud.'}));const rating=document.querySelector('.rating-form');if(rating){rating.querySelectorAll('.rating-stars button').forEach((b,i)=>b.addEventListener('click',()=>{rating.querySelectorAll('.rating-stars button').forEach((x,j)=>{x.setAttribute('aria-pressed',String(j<=i));x.textContent=j<=i?'★':'☆'});rating.querySelector('[name=rating]').value=i+1}));rating.addEventListener('submit',e=>{e.preventDefault();if(!rating.querySelector('[name=rating]').value){rating.querySelector('.result').hidden=false;rating.querySelector('.result').textContent='Selecciona una calificación.';return}rating.querySelector('.result').hidden=false;rating.querySelector('.result').textContent='El envío de comentarios no está disponible. No se transmitió tu opinión.'})}
const drops=[...document.querySelectorAll('.nav-drop')];
drops.forEach(d=>d.querySelector('summary').addEventListener('click',()=>{if(!d.open)drops.forEach(other=>{if(other!==d)other.open=false})}));
document.addEventListener('click',e=>{drops.forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=drops.find(d=>d.open);if(active){active.open=false;active.querySelector('summary').focus()}else if(nav?.classList.contains('open')){nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.focus()}}});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drops.forEach(d=>d.open=false)));

/* Revelado progresivo: el HTML siempre permanece visible sin JavaScript. */
(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(preference.matches || !('IntersectionObserver' in window) || typeof Element.prototype.animate!=='function')return;
  const played=new WeakSet(), active=new Set();
  const run=(el,delay=0,hero=false)=>{
    if(played.has(el)||preference.matches)return;
    played.add(el);
    const a=el.animate([{opacity:.18,transform:'translateY('+(hero?14:18)+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:hero?520:460,delay:Math.min(delay,180),easing:'cubic-bezier(.2,.65,.25,1)',fill:'backwards'});
    active.add(a);
    a.onfinish=a.oncancel=()=>active.delete(a);
  };
  document.querySelectorAll('.hero .hero-copy,.hero .appointment,.inner-hero .inner-copy,.inner-hero .appointment').forEach((el,i)=>run(el,i*90,true));
  const selectors=['.section .heading','.services .service','.condition-row','.steps .step','.about .about-copy','.about .about-photo','.detail-layout .detail-copy','.detail-layout .feature-photo','.include .grid>article','.related .grid>article','.location .zone','.directory-zones .grid>article','.faq-list','.contact-copy','.contact .appointment','.gallery-page figure','.inner-close .wrap'];
  const targets=[...new Set(document.querySelectorAll(selectors.join(',')))].filter(el=>!el.closest('.hero,.inner-hero'));
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
    visible.forEach((entry,i)=>{observer.unobserve(entry.target);run(entry.target,i*55)});
  },{threshold:.08,rootMargin:'0px 0px -14px 0px'});
  targets.forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight-14)observer.observe(el);else played.add(el)});
  preference.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();active.forEach(a=>a.cancel());active.clear()}});
})();
