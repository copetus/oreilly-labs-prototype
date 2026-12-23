import {contentForTopic} from './topic-content.js?v=0.4.249';
import {bindCardPlaylists} from './catalog-components.js?v=0.4.269';
import {icon} from './instructions.js?v=0.3.29';
import {topicContentCard} from './topic-content-card.js?v=0.4.269';

export function bindTopicContentPanel(directory,categories,{onSelectionChange=()=>{}}={}){
  const plane=document.createElement('div');
  plane.className='topics-content-plane';
  const topicDirectory=directory.closest('#topic-directory');
  topicDirectory.before(plane);
  plane.append(topicDirectory);
  const panel=document.createElement('aside');
  panel.id='topic-content-panel';
  panel.inert=true;
  panel.setAttribute('aria-hidden','true');
  panel.innerHTML=`<button type="button" class="topic-content-close" aria-label="Close topic content">${icon('close')}</button><div class="topic-content-cards"></div>`;
  plane.append(panel);
  const cards=panel.querySelector('.topic-content-cards');
  panel.querySelector('.topic-content-close').addEventListener('click',close);
  bindCardPlaylists(cards);
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let activeTopic,activeTrigger,loadTimer;
  let loadVersion=0;
  let feedItems=[],feedIndex=0,feedTimer,feedLoading=false,cardSequence=0,feedSentinel;
  function renderFeedCard(item){
    const template=document.createElement('template');
    template.innerHTML=topicContentCard(item);
    const card=template.content.firstElementChild;
    const suffix=`-topic-feed-${cardSequence++}`;
    const ids=new Map();
    card.querySelectorAll('[id]').forEach(element=>{
      const oldId=element.id;
      element.id=oldId+suffix;
      ids.set(oldId,element.id);
    });
    card.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby]').forEach(element=>{
      for(const attribute of ['aria-controls','aria-labelledby','aria-describedby']){
        if(element.hasAttribute(attribute))element.setAttribute(attribute,element.getAttribute(attribute).split(' ').map(id=>ids.get(id)||id).join(' '));
      }
    });
    return card;
  }
  function stopFeed(){
    clearTimeout(feedTimer);
    feedLoading=false;
    cards.removeAttribute('aria-busy');
  }
  function addFeedSentinel(){
    feedSentinel=document.createElement('article');
    feedSentinel.className='catalog-card is-topic-card-skeleton topic-feed-sentinel';
    feedSentinel.inert=true;
    feedSentinel.setAttribute('aria-hidden','true');
    cards.append(feedSentinel);
  }
  function loadMore(){
    if(!activeTopic||feedLoading||cards.classList.contains('is-loading')||!feedItems.length||!feedSentinel?.isConnected)return;
    feedLoading=true;
    const version=loadVersion;
    cards.setAttribute('aria-busy','true');
    const pending=Array.from({length:4},(_,index)=>{
      const card=renderFeedCard(feedItems[(feedIndex+index)%feedItems.length]);
      card.classList.add('is-topic-card-skeleton');
      card.inert=true;
      card.setAttribute('aria-hidden','true');
      return card;
    });
    feedSentinel.replaceWith(...pending);
    feedSentinel=null;
    feedTimer=setTimeout(()=>{
      if(version!==loadVersion||!activeTopic)return;
      pending.forEach(card=>{
        card.classList.remove('is-topic-card-skeleton');
        card.inert=false;
        card.removeAttribute('aria-hidden');
      });
      feedIndex=(feedIndex+pending.length)%feedItems.length;
      feedLoading=false;
      cards.removeAttribute('aria-busy');
      addFeedSentinel();
    },800);
  }
  cards.addEventListener('scroll',()=>{
    if(cards.scrollHeight-cards.clientHeight-cards.scrollTop<=96)loadMore();
  },{passive:true});
  function close(){
    if(!activeTopic)return;
    clearTimeout(loadTimer);
    stopFeed();
    loadVersion++;
    panel.removeAttribute('aria-busy');
    const focusInside=panel.contains(document.activeElement);
    plane.classList.remove('has-topic-content');
    panel.inert=true;
    panel.setAttribute('aria-hidden','true');
    activeTrigger?.setAttribute('aria-expanded','false');
    if(focusInside){
      const returnTarget=activeTrigger?.isConnected?activeTrigger:document.querySelector('#topic-category-nav [aria-pressed="true"]');
      returnTarget?.focus({preventScroll:true});
    }
    activeTopic=null;
    onSelectionChange(null);
  }
  function open(topic,trigger){
    if(activeTopic===topic.id)return;
    clearTimeout(loadTimer);
    stopFeed();
    const version=++loadVersion;
    activeTrigger?.setAttribute('aria-expanded','false');
    activeTopic=topic.id;
    activeTrigger=trigger;
    onSelectionChange(topic.id);
    panel.setAttribute('aria-label',`Content related to ${topic.label}`);
    feedItems=contentForTopic(topic);
    feedIndex=0;
    cardSequence=0;
    cards.replaceChildren(...feedItems.map(renderFeedCard));
    cards.classList.add('is-loading');
    cards.inert=true;
    cards.setAttribute('aria-hidden','true');
    panel.setAttribute('aria-busy','true');
    plane.classList.add('has-topic-content');
    panel.inert=false;
    panel.removeAttribute('aria-hidden');
    cards.scrollTop=0;
    trigger.setAttribute('aria-expanded','true');
    loadTimer=setTimeout(()=>{
      if(version!==loadVersion||activeTopic!==topic.id)return;
      cards.classList.remove('is-loading');
      cards.inert=false;
      cards.removeAttribute('aria-hidden');
      panel.removeAttribute('aria-busy');
      addFeedSentinel();
      if(!reducedMotion.matches){
        [...cards.children].filter(card=>card!==feedSentinel).forEach(card=>[...card.children].forEach(element=>
          element.animate([{opacity:0},{opacity:1}],{duration:160,easing:'ease-out'})
        ));
      }
    },650);
  }
  directory.addEventListener('click',event=>{
    const pill=event.target.closest('.topic-browse-tag');
    if(!pill||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const topic=categories.flatMap(category=>category.topics).find(topic=>topic.id===pill.dataset.topicId);
    if(!topic)return;
    event.preventDefault();
    open(topic,pill);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!document.querySelector('#playlist-dialog[open]'))close();
  });
  return {open,close};
}
