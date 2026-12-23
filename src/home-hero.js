// Decorative hero slideshow; keep a still image when reduced motion is requested.
export function bindHeroImagery(container){
  if(!container)return;
  const images=[...container.querySelectorAll('img')];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0,timer,ready=false;
  function restart(){
    clearInterval(timer);
    if(!ready||motion.matches||document.hidden||images.length<2)return;
    timer=setInterval(()=>{
      const next=(current+1)%images.length;
      images[current].classList.remove('is-active');
      images[next].classList.add('is-active');
      current=next;
    },5000);
  }
  Promise.all(images.map(image=>image.decode().then(()=>true).catch(()=>false))).then(loaded=>{
    ready=loaded.every(Boolean);restart();
  });
  motion.addEventListener('change',restart);
  document.addEventListener('visibilitychange',restart);
  window.addEventListener('pagehide',()=>clearInterval(timer));
  window.addEventListener('pageshow',restart);
}
