const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');

export function revealTopicNavigation(alphabet,categories){
  if(!reducedMotion.matches){
    [...alphabet.children].forEach((letter,index)=>letter.animate([
      {opacity:0},
      {opacity:1}
    ],{duration:260,delay:index*22,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
  }
  const items=[...categories.children];
  categories.setAttribute('aria-busy','true');
  items.forEach(item=>{
    const label=item.firstElementChild;
    item.style.setProperty('--topic-skeleton-width',`${label.getBoundingClientRect().width}px`);
    item.classList.add('is-topic-skeleton');
    item.inert=true;
  });
  setTimeout(()=>{
    items.forEach(item=>{item.classList.remove('is-topic-skeleton');item.inert=false;});
    categories.removeAttribute('aria-busy');
  },420);
}

export function revealTopicGroups(container){
  const sections=[...container.querySelectorAll('.topic-subgroup')];
  container.setAttribute('aria-busy','true');
  sections.forEach(section=>{
    section.classList.add('is-topic-skeleton');
    section.inert=true;
  });
  const timer=setTimeout(()=>{
    sections.forEach(section=>{
      section.classList.remove('is-topic-skeleton');
      section.inert=false;
    });
    container.removeAttribute('aria-busy');
  },420);
  return ()=>{clearTimeout(timer);container.removeAttribute('aria-busy');};
}
