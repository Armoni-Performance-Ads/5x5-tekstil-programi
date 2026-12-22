(() => {
'use strict';
// One player is created only after an explicit video click.
const videoModal=document.getElementById('video-modal');
const modalPlayer=videoModal.querySelector('.modal-player');
let videoTrigger=null;
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-video]');
 if(!trigger)return;
 videoTrigger=trigger;
 const id=trigger.dataset.video;
 document.getElementById('video-modal-title').textContent=trigger.dataset.title;
 const source=videoModal.querySelector('.youtube-source');
 source.href='https://www.youtube.com/watch?v='+id;
 const iframe=document.createElement('iframe');
 iframe.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1';
 iframe.title=trigger.dataset.title;
 iframe.referrerPolicy='strict-origin-when-cross-origin';
 iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 iframe.allowFullscreen=true;
 modalPlayer.replaceChildren(iframe);
 videoModal.showModal();document.body.classList.add('video-open');
});
videoModal.querySelector('.modal-close').addEventListener('click',()=>videoModal.close());
// Keep keyboard focus inside the modal at its first and last controls.
videoModal.addEventListener('keydown',event=>{
 if(event.key!=='Tab')return;
 const first=videoModal.querySelector('.modal-close');
 const last=videoModal.querySelector('.youtube-source');
 if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 else if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
});
videoModal.addEventListener('click',event=>{if(event.target===videoModal){const r=videoModal.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)videoModal.close();}});
videoModal.addEventListener('close',()=>{modalPlayer.replaceChildren();document.body.classList.remove('video-open');videoTrigger?.focus({preventScroll:true});});
const firstCover=document.querySelector('#xyoung-video img').src,alternateCover='assets/video-thumbnails/jlmc90x13nE.jpg';
const caseTabs=[...document.querySelectorAll('[data-case-video]')];
function selectCase(tab){
 caseTabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
 const player=document.getElementById('xyoung-video');
 player.dataset.video=tab.dataset.caseVideo;
 player.dataset.title='X-YOUNG — '+tab.dataset.caseTitle;
 player.setAttribute('aria-label',player.dataset.title+' videosunu oynat');
 player.querySelector('img').src=tab.id==='xyoung-tab-1'?firstCover:alternateCover;
 document.getElementById('xyoung-title').textContent=tab.dataset.caseTitle;
 document.getElementById('xyoung-panel').setAttribute('aria-labelledby',tab.id);
}
caseTabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>selectCase(tab));
 tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?caseTabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+caseTabs.length)%caseTabs.length;selectCase(caseTabs[next]);caseTabs[next].focus();}});
});
const conditionButtons=[...document.querySelectorAll('.eligibility-toggle')];
const conditionAnimations=new WeakMap();
function setCondition(button,open){
 const panel=document.getElementById(button.getAttribute('aria-controls'));
 const previous=conditionAnimations.get(panel);
 const start=panel.hidden?0:panel.getBoundingClientRect().height;
 if(previous)previous.cancel();
 button.setAttribute('aria-expanded',String(open));
 button.querySelector('.condition-icon').textContent=open?'−':'+';
 panel.hidden=false;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){panel.hidden=!open;return;}
 const end=open?panel.scrollHeight:0;
 const animation=panel.animate([{height:start+'px',opacity:open?0:1},{height:end+'px',opacity:open?1:0}],{duration:170,easing:'ease-out'});
 conditionAnimations.set(panel,animation);
 animation.onfinish=()=>{panel.hidden=!open;conditionAnimations.delete(panel);};
}
conditionButtons.forEach(button=>button.addEventListener('click',()=>{
 const open=button.getAttribute('aria-expanded')!=='true';
 conditionButtons.forEach(other=>{if(other!==button&&other.getAttribute('aria-expanded')==='true')setCondition(other,false);});
 setCondition(button,open);
}));

const faqButtons=[...document.querySelectorAll('.faq-toggle')];
const faqAnimations=new WeakMap();
function setFaq(button,open){
 const panel=document.getElementById(button.getAttribute('aria-controls'));
 const start=panel.hidden?0:panel.getBoundingClientRect().height;
 faqAnimations.get(panel)?.cancel();
 button.setAttribute('aria-expanded',String(open));
 button.querySelector('.faq-icon').textContent=open?'−':'+';
 panel.hidden=false;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){panel.hidden=!open;return;}
 const animation=panel.animate([{height:start+'px',opacity:open?0:1},{height:(open?panel.scrollHeight:0)+'px',opacity:open?1:0}],{duration:170,easing:'ease-out'});
 faqAnimations.set(panel,animation);
 animation.onfinish=()=>{panel.hidden=!open;faqAnimations.delete(panel);};
}
faqButtons.forEach(button=>button.addEventListener('click',()=>{
 const open=button.getAttribute('aria-expanded')!=='true';
 faqButtons.forEach(other=>{if(other!==button&&other.getAttribute('aria-expanded')==='true')setFaq(other,false);});
 setFaq(button,open);
}));



// Place the form itself at the top on both stacked and two-column layouts.
const applicationForm = document.getElementById('application');
function showForm(){
  applicationForm.focus({preventScroll:true});
  applicationForm.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.querySelectorAll('a[href="#basvuru"]').forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0||event.altKey||event.shiftKey||event.metaKey||event.ctrlKey) return;
  event.preventDefault();
  // Do not trigger a second Meta PageView on a same-page scroll. Direct #basvuru links still work.
  window.fiveByFiveMeasure?.('cta_click');
  showForm();
}));
if(location.hash==='#basvuru'){
  window.addEventListener('load',()=>document.fonts.ready.then(()=>{
    if(location.hash==='#basvuru')applicationForm.scrollIntoView({block:'start',behavior:'instant'});
  }),{once:true});
}
})();

(() => {
  const open = document.querySelector('.open-example');
  const pages = Array.from(open.querySelectorAll('img'));
  const modal = document.getElementById('sample-viewer');
  const find = selector => modal.querySelector(selector);
  const scroll = find('.sample-scroll');
  const zoom = find('.sample-zoom');
  const back = find('.sample-prev');
  const forward = find('.sample-next');
  let current = 0;
  let finger = null;
  const isZoomed = () => modal.classList.contains('is-enlarged');
  function zoomPage(enlarged, point) {
    const pic = scroll.firstElementChild;
    if(!pic) return;
    const rect = pic.getBoundingClientRect();
    const left = point ? (point.clientX - rect.left)/rect.width : .5;
    const top = point ? (point.clientY - rect.top)/rect.height : 0;
    modal.classList.toggle('is-enlarged',enlarged);
    zoom.title = enlarged ? 'Sayfayı küçült' : 'Sayfayı büyüt';
    zoom.setAttribute('aria-label',zoom.title);
    scroll.scrollLeft = enlarged ? pic.clientWidth * left - scroll.clientWidth / 2 : 0;
    scroll.scrollTop = enlarged ? pic.clientHeight * top - scroll.clientHeight / 2 : 0;
  }
  function draw(n) {
    if(n < 0 || n >= pages.length) return;
    current = n;
    const img = pages[n].cloneNode(false);
    img.loading = 'eager';
    scroll.replaceChildren(img);
    find('#sample-title').textContent = img.dataset.sheetTitle;
    find('.sample-count').textContent = (n+1)+' / '+pages.length;
    back.setAttribute('aria-disabled',String(n===0));
    forward.setAttribute('aria-disabled',String(n===pages.length-1));
    zoomPage(false);
  }
  open.addEventListener('click', () => {
    draw(0);
    modal.showModal();
    document.body.classList.add('sample-open');
  });
  modal.addEventListener('close', () => {
    document.body.classList.remove('sample-open');
    scroll.replaceChildren();
    open.focus({preventScroll:true});
  });
  find('.sample-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if(e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
  });
  back.addEventListener('click', () => draw(current-1));
  forward.addEventListener('click', () => draw(current+1));
  zoom.addEventListener('click', () => zoomPage(!isZoomed()));
  scroll.addEventListener('click',e=>{if(e.target.tagName==='IMG') zoomPage(!isZoomed(),e)});
  modal.addEventListener('keydown', e => {
    if(e.altKey || e.metaKey || e.ctrlKey || isZoomed()) return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      draw(current+(e.key==='ArrowLeft'?-1:1));
    }
  });
  scroll.addEventListener('touchstart', e=>{
    finger = !isZoomed() && e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  scroll.addEventListener('touchend',e=>{
    if(!finger) return;
    const dx=e.changedTouches[0].clientX-finger.clientX;
    const dy=e.changedTouches[0].clientY-finger.clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) draw(current+(dx>0?-1:1));
    finger=null;
  },{passive:true});
})();
