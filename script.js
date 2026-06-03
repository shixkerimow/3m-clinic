window.addEventListener('load',()=>setTimeout(()=>document.getElementById('preloader').classList.add('hide'),450));
const glow=document.getElementById('cursorGlow');document.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
const io=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible'); if(e.target.classList.contains('stats')) startCounters();}})},{threshold:.12});document.querySelectorAll('.reveal,.stats').forEach(el=>io.observe(el));
let counted=false;function startCounters(){if(counted)return;counted=true;document.querySelectorAll('[data-count]').forEach(el=>{const target=+el.dataset.count;let v=0;const step=Math.max(1,Math.ceil(target/70));const timer=setInterval(()=>{v+=step;if(v>=target){v=target;clearInterval(timer)}el.textContent=v.toLocaleString('ru-RU')},22)})}
const modal=document.getElementById('callbackModal');document.querySelectorAll('.open-callback').forEach(btn=>btn.addEventListener('click',()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')}));document.querySelectorAll('.close-modal').forEach(btn=>btn.addEventListener('click',()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}));document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('show')});
document.querySelectorAll('.tilt').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`});card.addEventListener('mouseleave',()=>card.style.transform='')});
document.querySelector('.burger').addEventListener('click',()=>{document.querySelector('.nav').classList.toggle('open')});

const carousel=document.querySelector('[data-carousel]');
if(carousel){
  const track=carousel.querySelector('.promo-track');
  const slides=[...carousel.querySelectorAll('.promo-slide')];
  const dots=[...carousel.querySelectorAll('.promo-dots button')];
  const prev=carousel.querySelector('.promo-nav.prev');
  const next=carousel.querySelector('.promo-nav.next');
  let index=0, autoplay;
  function update(){
    track.style.transform=`translateX(-${index*100}%)`;
    slides.forEach((s,i)=>s.classList.toggle('active',i===index));
    dots.forEach((d,i)=>d.classList.toggle('active',i===index));
  }
  function goTo(i){ index=(i+slides.length)%slides.length; update(); }
  function start(){ stop(); autoplay=setInterval(()=>goTo(index+1),4500); }
  function stop(){ if(autoplay) clearInterval(autoplay); }
  prev.addEventListener('click',()=>{goTo(index-1); start();});
  next.addEventListener('click',()=>{goTo(index+1); start();});
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{goTo(i); start();}));
  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',start);
  let startX=0, deltaX=0;
  track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX; deltaX=0; stop();},{passive:true});
  track.addEventListener('touchmove',e=>{deltaX=e.touches[0].clientX-startX;},{passive:true});
  track.addEventListener('touchend',()=>{if(Math.abs(deltaX)>50){goTo(index+(deltaX<0?1:-1));} start();});
  update();
  start();
}
