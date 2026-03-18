// NAV SCROLL
window.addEventListener('scroll',()=>{
  document.querySelector('.navbar')?.classList.toggle('scrolled',window.scrollY>40);
});

// MOBILE MENU
function toggleMenu(){
  document.querySelector('.mobile-menu')?.classList.toggle('open');
}

// REVEAL ON SCROLL
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// ACTIVE NAV LINK
(()=>{
  const path = location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-link').forEach(a=>{
    const href = a.getAttribute('href');
    if(href===path||(path===''&&href==='index.html')) a.classList.add('active');
  });
})();

// TYPED EFFECT (optional)
function typeEffect(el,text,speed=50){
  if(!el)return;
  let i=0; el.textContent='';
  const t=setInterval(()=>{
    el.textContent+=text[i++];
    if(i>=text.length)clearInterval(t);
  },speed);
}
