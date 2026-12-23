// Register before the first render so same-origin document swaps can share the logo.
(()=>{
  const root=document.documentElement;
  const isCourse=url=>{try{return new URL(url,location.href).pathname.match(/\/(?:course|audiobook)\.html$/)!==null;}catch{return false;}};
  const direction=(from,to)=>isCourse(from)===isCourse(to)?null:isCourse(to)?'enter':'exit';
  function prepare(transition,from,to){
    const kind=direction(from,to);
    if(!kind||matchMedia('(prefers-reduced-motion: reduce)').matches){transition.skipTransition();return;}
    root.classList.remove('course-transition-enter','course-transition-exit');
    root.classList.add(`course-transition-${kind}`);
    transition.finished.finally(()=>root.classList.remove('course-transition-enter','course-transition-exit')).catch(()=>{});
  }
  window.addEventListener('pageswap',event=>{
    if(event.viewTransition)prepare(event.viewTransition,location.href,event.activation?.entry?.url||location.href);
  });
  window.addEventListener('pagereveal',event=>{
    if(!event.viewTransition)return;
    const activation=window.navigation?.activation;
    prepare(event.viewTransition,activation?.from?.url||document.referrer,location.href);
  });
})();

// Equivalent choreography for browsers without cross-document View Transitions.
(()=>{
  if('onpageswap' in window&&'onpagereveal' in window&&'navigation' in window)return;
  const key='oreilly-course-header-transition';
  const root=document.documentElement;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCourse=url=>new URL(url,location.href).pathname.match(/\/(?:course|audiobook)\.html$/)!==null;
  let leaving=false,animations=[];
  const read=()=>{try{return JSON.parse(sessionStorage.getItem(key));}catch{return null;}};
  const pending=()=>{const record=read();return record&&Date.now()-record.at<10000&&new URL(record.to,location.href).pathname===location.pathname?record:null;};
  if(pending())root.classList.add('course-fallback-pending');
  function animate(element,frames,options){
    if(!element)return null;
    const animation=element.animate(frames,{duration:220,easing:'ease-out',fill:'both',...options});
    animations.push(animation);return animation;
  }
  function clear(){animations.forEach(animation=>animation.cancel());animations=[];root.classList.remove('course-fallback-pending','course-fallback-running','course-fallback-leaving');leaving=false;}
  async function arrive(){
    const record=pending();if(!record)return;
    try{sessionStorage.removeItem(key);}catch{}
    clear();
    if(reduced())return;
    const logo=document.querySelector('.course-brand img,.shared-global-header .brand img');
    if(!logo)return;
    root.classList.add('course-fallback-running');
    const destination=logo.getBoundingClientRect();
    const clone=logo.cloneNode();clone.alt='';clone.setAttribute('aria-hidden','true');clone.setAttribute('data-course-logo-transition','');
    Object.assign(clone.style,{position:'fixed',left:`${record.rect.left}px`,top:`${record.rect.top}px`,width:`${record.rect.width}px`,height:`${record.rect.height}px`,objectFit:'contain',pointerEvents:'none',zIndex:'9999'});
    document.body.append(clone);logo.style.visibility='hidden';
    animate(clone,[{left:`${record.rect.left}px`,top:`${record.rect.top}px`,width:`${record.rect.width}px`,height:`${record.rect.height}px`},{left:`${destination.left}px`,top:`${destination.top}px`,width:`${destination.width}px`,height:`${destination.height}px`}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
    if(isCourse(location.href)){
      animate(document.querySelector('#course-exit'),[{opacity:0,transform:'translateX(calc(var(--space-16) * -1))'},{opacity:1,transform:'translateX(0)'}],{duration:300,delay:180});
      ['#course-title','.course-progress-summary','#course-settings'].forEach((selector,index)=>animate(document.querySelector(selector),[{opacity:0},{opacity:1}],{delay:320+index*60}));
      document.querySelectorAll('.course-player,.course-contents').forEach(element=>animate(element,[{opacity:0},{opacity:1}],{duration:260,delay:380}));
    }else{
      document.querySelectorAll('.shared-global-header>:not(.brand)').forEach((element,index)=>animate(element,[{opacity:0,transform:'translateY(calc(var(--space-8) * -1))'},{opacity:1,transform:'translateY(0)'}],{duration:260,delay:200+index*40}));
      animate(document.querySelector('main'),[{opacity:0},{opacity:1}],{duration:260,delay:380});
    }
    await Promise.allSettled(animations.map(animation=>animation.finished));
    clone.remove();logo.style.removeProperty('visibility');clear();
  }
  window.courseTransitionNavigate=async(to,navigate)=>{
    if(leaving)return;
    if(reduced()||isCourse(to)===isCourse(location.href)){navigate();return;}
    const logo=document.querySelector('.course-brand img,.shared-global-header .brand img');
    if(!logo){navigate();return;}
    const bounds=logo.getBoundingClientRect();
    try{sessionStorage.setItem(key,JSON.stringify({to,at:Date.now(),rect:{left:bounds.left,top:bounds.top,width:bounds.width,height:bounds.height}}));}catch{navigate();return;}
    leaving=true;root.classList.add('course-fallback-leaving');
    const items=isCourse(location.href)?document.querySelectorAll('#course-exit,#course-title,.course-progress-summary,#course-settings'):document.querySelectorAll('.shared-global-header>:not(.brand)');
    items.forEach((element,index)=>animate(element,[{opacity:1,transform:'translate(0)'},{opacity:0,transform:isCourse(location.href)?'translateX(calc(var(--space-16) * -1))':'translateY(calc(var(--space-8) * -1))'}],{duration:180,delay:index*35,easing:'ease-in'}));
    animate(document.querySelector(isCourse(location.href)?'.course-player':'main'),[{opacity:1},{opacity:0}],{duration:220});
    await Promise.allSettled(animations.map(animation=>animation.finished));
    navigate();
  };
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download'))return;
    const target=new URL(link.href,location.href);
    if(target.origin!==location.origin||isCourse(target.href)===isCourse(location.href))return;
    event.preventDefault();event.stopImmediatePropagation();
    window.courseTransitionNavigate(target.href,()=>location.assign(target.href));
  },true);
  document.addEventListener('DOMContentLoaded',arrive);
  window.addEventListener('pageshow',event=>{if(event.persisted){clear();arrive();}});
  window.addEventListener('pagehide',clear);
})();
