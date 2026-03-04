document.querySelectorAll('[data-lang]').forEach((wrap)=>{
  const btn = wrap.querySelector('.lang-toggle');
  const menu = wrap.querySelector('.lang-menu');
  btn?.addEventListener('click',()=>{
    const open = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click',(e)=>{ if(!wrap.contains(e.target)){wrap.classList.remove('open');btn?.setAttribute('aria-expanded','false');}});
});

const drawer = document.querySelector('[data-drawer]');
const drawerPanel = drawer?.querySelector('.drawer-panel');
const openBtn = document.querySelector('[data-open-drawer]');
const closeBtns = document.querySelectorAll('[data-close-drawer]');
let prevFocus = null;
const focusables = 'a,button,input,[tabindex]:not([tabindex="-1"])';
function setScrollLock(lock){ document.body.style.overflow = lock ? 'hidden' : ''; }
function openDrawer(){
  if(!drawer) return;
  prevFocus = document.activeElement;
  drawer.classList.add('open');
  setScrollLock(true);
  drawerPanel?.querySelector(focusables)?.focus();
}
function closeDrawer(){
  if(!drawer) return;
  drawer.classList.remove('open');
  setScrollLock(false);
  prevFocus?.focus?.();
}
openBtn?.addEventListener('click', openDrawer);
closeBtns.forEach(btn=>btn.addEventListener('click',closeDrawer));
drawer?.addEventListener('click',(e)=>{if(e.target.hasAttribute('data-close-drawer')) closeDrawer();});

document.addEventListener('keydown',(e)=>{
  if(e.key==='Escape'){ closeDrawer(); closeModal(); }
  if(e.key==='Tab' && drawer?.classList.contains('open')){
    const f=[...drawerPanel.querySelectorAll(focusables)].filter(el=>!el.disabled);
    if(!f.length) return;
    const first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
    if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
  }
});

document.querySelectorAll('.faq-item').forEach(item=>{
  item.querySelector('.faq-q')?.addEventListener('click',()=>{
    document.querySelectorAll('.faq-item.open').forEach(o=>o!==item && o.classList.remove('open'));
    item.classList.toggle('open');
  });
});

const modal = document.querySelector('#privacy-modal');
const openPrivacy = document.querySelectorAll('[data-open-privacy]');
const closePrivacy = document.querySelectorAll('[data-close-privacy]');
function openModal(){ modal?.classList.add('open'); setScrollLock(true); }
function closeModal(){ modal?.classList.remove('open'); setScrollLock(false); }
openPrivacy.forEach(el=>el.addEventListener('click',(e)=>{e.preventDefault();openModal();}));
closePrivacy.forEach(el=>el.addEventListener('click',closeModal));
modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });

const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.style.transform='translateY(0)'; entry.target.style.opacity='1'; io.unobserve(entry.target);} });
},{threshold:.15});
document.querySelectorAll('.card,.kpi,.step').forEach(el=>{el.style.transform='translateY(8px)';el.style.opacity='0';el.style.transition='transform .45s ease, opacity .45s ease';io.observe(el);});
