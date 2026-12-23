const motion={duration:460,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function bindExit(root,leave){
  let leaving=false;
  window.addEventListener('pageshow',event=>{if(event.persisted){leaving=false;root.inert=false;}});
  document.addEventListener('click',async event=>{
    const link=event.target.closest('a[href]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download'))return;
    const destination=new URL(link.href,location.href);
    if(destination.origin!==location.origin||destination.href===location.href||destination.hash)return;
    event.preventDefault();
    if(leaving)return;
    leaving=true;
    if(!reduced()){
      root.inert=true;
      await Promise.allSettled(leave(link).map(animation=>animation.finished));
    }
    location.assign(destination.href);
  });
}
export function bindDetailMotion({elapsed=0}={}){
  const blocks=[...document.querySelectorAll('#lab-detail-title,.lab-detail-launch,.lab-detail-overview>h2,.lab-detail-overview>p,.lab-detail-topics,.lab-detail-related>h2,.lab-detail-related-grid>.catalog-card,.lab-detail-sidebar>.lab-detail-panel')].filter(element=>!element.hidden);
  const distance=getComputedStyle(document.documentElement).getPropertyValue('--space-8').trim();
  const frames=[{opacity:0,transform:`translateY(${distance})`},{opacity:1,transform:'translateY(0)'}];
  const stagger=blocks.length>1?260/(blocks.length-1):0;
  const entrance=reduced()||elapsed>=460?[]:blocks.map((block,index)=>{
    const animation=block.animate(frames,{...motion,duration:200,delay:index*stagger});
    animation.currentTime=elapsed;
    return animation;
  });
  bindExit(document.querySelector('.lab-detail-main'),link=>{
    // Starting a lab leaves this screen still; only the destination panes resize.
    if(link.matches('.lab-detail-start')){entrance.forEach(animation=>animation.finish());return [];}
    entrance.forEach(animation=>animation.finish());
    return blocks.map(block=>block.animate([{opacity:1},{opacity:0}],{...motion,duration:160}));
  });
}
export function bindLabMotion(){
  const layout=document.querySelector('.lab-layout'),pane=layout.querySelector('.lesson-panel'),separator=document.querySelector('#resize-instructions');
  let entrance=[],ready;
  function resizeFrames(exit=false){
    const rect=layout.getBoundingClientRect(),paneRect=pane.getBoundingClientRect();
    const stacked=getComputedStyle(layout).gridTemplateColumns.split(' ').length===1;
    const property=stacked?'gridTemplateRows':'gridTemplateColumns';
    const resting=getComputedStyle(layout)[property];
    const enlarged=stacked?Math.min(rect.height*.7,paneRect.height+120):Math.min(600,rect.width*.7);
    const expanded=`${enlarged}px ${Math.max(0,(stacked?rect.height:rect.width)-enlarged)}px`;
    const frames=exit?[{[property]:resting},{[property]:expanded}]:[{[property]:expanded},{[property]:resting}];
    const animations=[layout.animate(frames,motion)];
    if(!stacked&&!separator.hidden){
      animations.push(separator.animate(exit?[{left:`${paneRect.width}px`},{left:`${enlarged}px`}]:[{left:`${enlarged}px`},{left:`${paneRect.width}px`}],motion));
    }
    return animations;
  }
  if(!reduced()){
    entrance=resizeFrames();
    // Hold the maximum-width skeleton, then visibly resize the populated pane.
    if(pane.classList.contains('is-loading')){
      entrance.forEach(animation=>{animation.pause();animation.currentTime=0;});
      ready=new MutationObserver(()=>{
        if(pane.classList.contains('is-loading'))return;
        ready.disconnect();
        entrance.forEach(animation=>animation.play());
      });
      ready.observe(pane,{attributes:true,attributeFilter:['class']});
    }
    Promise.allSettled(entrance.map(animation=>animation.finished)).then(()=>entrance.forEach(animation=>animation.cancel()));
  }
  bindExit(layout,()=>{
    ready?.disconnect();
    entrance.forEach(animation=>animation.cancel());
    return resizeFrames(true);
  });
}
