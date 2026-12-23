// Load sections in stages, then reveal their items in reading order.
export function startHomeLoading(main){
  const groups=[
    {selector:'.home-banner-copy,.home-price-card',at:500},
    {selector:'#continue-cards .catalog-card',at:850,rise:true},
    {selector:'#recommended-cards .catalog-card',at:900,rise:true},
    {selector:'#featured-cards .catalog-card',at:900,rise:true},
    {selector:'#popular-topics a',at:1500},
    {selector:'#content-types .home-type-card',at:2250},
    {selector:'.home-account-banner',at:2350},
    {selector:'.capability-row:nth-child(1)',at:2450},
    {selector:'.capability-row:nth-child(2)',at:2450},
    {selector:'.capability-row:nth-child(3)',at:2450},
    {selector:'.capability-row:nth-child(4)',at:2450},
  ];
  let timers=[],animations=[],observer;
  function load(){
    observer?.disconnect();
    timers.forEach(clearTimeout);
    animations.forEach(animation=>animation.cancel());
    timers=[];animations=[];
    document.body.classList.add('home-is-loading');
    main.setAttribute('aria-busy','true');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pending=0;
    const startedAt=performance.now();
    const waiting=new Map();
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        const reveal=waiting.get(entry.target);
        if(!reveal)continue;
        waiting.delete(entry.target);
        observer.unobserve(entry.target);
        reveal();
      }
    },{rootMargin:'0px 0px -32px 0px',threshold:0.05});
    for(const {selector,at,rise} of groups){
      const elements=[...main.querySelectorAll(selector)];
      elements.forEach(element=>{
        element.classList.remove('home-is-ready');
        element.inert=true;
        pending++;
      });
      const reveal=()=>elements.forEach((element,index)=>{
        timers.push(setTimeout(()=>{
          if(!reduced){
            const frames=rise?[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}]:[{opacity:0},{opacity:1}];
            animations.push(element.animate(frames,{duration:260,easing:'ease-out'}));
          }
          element.classList.add('home-is-ready');
          element.inert=false;
          if(--pending===0){
            document.body.classList.remove('home-is-loading');
            main.setAttribute('aria-busy','false');
          }
        },Math.max(0,at-(performance.now()-startedAt))+index*60));
      });
      if(selector===groups[0].selector){
        reveal();
      }else if(elements.length){
        const container=elements.length===1?elements[0]:elements[0].parentElement;
        waiting.set(container,reveal);
        observer.observe(container);
      }
    }
    // Deferred offscreen sections should not keep the whole page busy.
    timers.push(setTimeout(()=>main.setAttribute('aria-busy','false'),1500));
    main.inert=false;
  }
  load();
  window.addEventListener('pageshow',event=>{if(event.persisted)load();});
}
