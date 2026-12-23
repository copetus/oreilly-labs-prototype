// Shared sidebar width/height, fade, and slide choreography for browsing screens.
export function bindSidebarToggle({layout,sidebar,collapseButton,expandButton}){
let sidebarAnimations=[],sidebarMotionVersion=0;
function setSidebarCollapsed(collapsed){
  const stacked=matchMedia('(max-width:600px)').matches;
  const startColumns=getComputedStyle(layout).gridTemplateColumns;
  const startHeight=sidebar.hidden?0:sidebar.getBoundingClientRect().height;
  const startOpacity=sidebar.hidden?0:getComputedStyle(sidebar).opacity;
  const distance=getComputedStyle(document.documentElement).getPropertyValue('--space-16').trim();
  const offset=stacked?`translateY(calc(${distance} * -1))`:`translateX(calc(${distance} * -1))`;
  const startTransform=sidebar.hidden?offset:getComputedStyle(sidebar).transform;
  const version=++sidebarMotionVersion;
  sidebarAnimations.forEach(animation=>animation.cancel());
  sidebarAnimations=[];
  sidebar.hidden=false;
  sidebar.inert=collapsed;
  sidebar.style.height='';
  layout.classList.toggle('is-sidebar-collapsed',collapsed);
  expandButton.hidden=!collapsed;
  for(const button of [collapseButton,expandButton])button.setAttribute('aria-expanded',String(!collapsed));
  (collapsed?expandButton:collapseButton).focus({preventScroll:true});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){sidebar.hidden=collapsed;return;}
  const timing={duration:320,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
  if(stacked){
    const endHeight=collapsed?0:sidebar.getBoundingClientRect().height;
    sidebar.style.height=`${endHeight}px`;
    sidebarAnimations.push(sidebar.animate([{height:`${startHeight}px`},{height:`${endHeight}px`}],timing));
  }else{
    sidebarAnimations.push(layout.animate([{gridTemplateColumns:startColumns},{gridTemplateColumns:getComputedStyle(layout).gridTemplateColumns}],timing));
  }
  sidebarAnimations.push(sidebar.animate([{opacity:startOpacity},{opacity:collapsed?0:1}],{...timing,duration:200,easing:'ease-out'}));
  sidebarAnimations.push(sidebar.animate([{transform:startTransform},{transform:collapsed?offset:'translate(0)'}],timing));
  Promise.allSettled(sidebarAnimations.map(animation=>animation.finished)).then(()=>{
    if(version!==sidebarMotionVersion)return;
    sidebar.hidden=collapsed;
    sidebar.style.height='';
    sidebarAnimations.forEach(animation=>animation.cancel());
    sidebarAnimations=[];
  });
}
collapseButton.addEventListener('click',()=>setSidebarCollapsed(true));
expandButton.addEventListener('click',()=>setSidebarCollapsed(false));
return setSidebarCollapsed;
}
