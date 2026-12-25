import {topicPillLogos} from './topic-pill-logos.js?v=0.4.186';
import {bindTopicContentPanel} from './topic-content-panel.js?v=0.4.305';
import {revealTopicNavigation,revealTopicGroups} from './topics-loading.js?v=0.4.165';
import {bindSidebarToggle} from './sidebar-toggle.js?v=0.4.150';
import './global-header.js?v=0.4.92';
import {topicSections,groupTopicsByLetter,getTopicSelection} from './topics-data.js?v=0.4.190';
import {escapeHTML as escape,icon} from './instructions.js?v=0.3.29';
const $=selector=>document.querySelector(selector);
const categories=topicSections.flatMap(({categories})=>categories);
function topicPillLogo(id,logo){
  const source=topicPillLogos[id]||(logo?`src/assets/topics/${logo}.svg`:null);
  return source?`<img src="${escape(source)}" alt="" width="24" height="24">`:'';
}
$('#topic-category-nav').innerHTML=`<h2 id="topic-sidebar-title">Topics</h2><div class="topic-category-items">${categories.map((category,index)=>`<button type="button" data-category="${index}" aria-pressed="false"><span>${escape(category.label)}</span><span class="topic-category-chevron" aria-hidden="true">${icon('next')}</span></button>`).join('')}</div>`;
function setActiveLetter(letter){
  for(const button of document.querySelectorAll('[data-letter]')){
    if(button.dataset.letter===letter)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');
  }
}
let cancelTopicReveal=()=>{};
let selectedTopicId=null;
function selectCategory(index){
  cancelTopicReveal();
  const category=categories[index],groups=groupTopicsByLetter(category.topics);
  $('#topic-category-title').textContent=category.label;
  for(const button of document.querySelectorAll('[data-category]'))button.setAttribute('aria-pressed',String(Number(button.dataset.category)===index));
  const availableLetters=new Set(groups.map(group=>group.letter));
  $('#topic-alphabet').innerHTML=Array.from({length:26},(_,index)=>String.fromCharCode(65+index)).map(letter=>`<button type="button" data-letter="${letter}" aria-label="Jump to ${letter}"${availableLetters.has(letter)?` aria-controls="topics-letter-${letter}"`:' disabled'}>${letter}</button>`).join('');
  $('#topic-letter-groups').innerHTML=groups.map(({letter,subtopics})=>`<section class="topic-letter-group" id="topics-letter-${letter}" aria-labelledby="topics-letter-title-${letter}"><h2 id="topics-letter-title-${letter}">${letter}</h2><div class="topic-letter-content">${subtopics.map(({label,topics},index)=>`<section class="topic-subgroup" aria-labelledby="topic-subgroup-${letter}-${index}"><h3 id="topic-subgroup-${letter}-${index}">${escape(label)}</h3><div class="topic-browse-tags">${topics.map(({id,label,logo,href})=>`<a class="topic-browse-tag" data-topic-id="${escape(id)}" aria-controls="topic-content-panel" aria-expanded="${id===selectedTopicId}"${id===selectedTopicId?' aria-current="true"':''} href="${escape(href)}">${topicPillLogo(id,logo)}<span>${escape(label)}</span><span class="topic-pill-check" aria-hidden="true">${icon('check')}</span></a>`).join('')}</div></section>`).join('')}</div></section>`).join('');
  $('#topic-directory').scrollTop=0;
  setActiveLetter(groups[0]?.letter);
  cancelTopicReveal=revealTopicGroups($('#topic-letter-groups'));
}
$('#topic-category-nav').addEventListener('click',event=>{
  const button=event.target.closest('[data-category]');if(button)selectCategory(Number(button.dataset.category));
});
$('#topic-alphabet').addEventListener('click',event=>{
  const button=event.target.closest('[data-letter]');if(!button||button.disabled)return;
  setActiveLetter(button.dataset.letter);
  document.getElementById(button.getAttribute('aria-controls')).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
let scrollFrame;
$('#topic-directory').addEventListener('scroll',()=>{
  if(scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=null;
    const boundary=$('.topics-directory-header').getBoundingClientRect().bottom+parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--space-16'));
    const groups=[...document.querySelectorAll('.topic-letter-group')];
    const current=groups.filter(group=>group.getBoundingClientRect().top<=boundary).at(-1)||groups[0];
    if(current)setActiveLetter(current.querySelector('h2').textContent);
  });
});
new ResizeObserver(entries=>$('#topic-directory').style.setProperty('--topics-index-height',`${entries[0].target.getBoundingClientRect().height}px`)).observe($('.topics-directory-header'));
const initialSelection=getTopicSelection(new URLSearchParams(location.search).get('topic'));
selectCategory(initialSelection?.categoryIndex??0);
revealTopicNavigation($('#topic-alphabet'),$('.topic-category-items'));

bindSidebarToggle({layout:$('.topics-main'),sidebar:$('#topics-sidebar'),collapseButton:$('#collapse-topic-categories'),expandButton:$('#expand-topic-categories')});

const topicContentPanel=bindTopicContentPanel($('#topic-letter-groups'),categories,{onSelectionChange(id){
  selectedTopicId=id;
  for(const pill of document.querySelectorAll('.topic-browse-tag')){
    const selected=pill.dataset.topicId===id;
    pill.setAttribute('aria-expanded',String(selected));
    if(selected)pill.setAttribute('aria-current','true');else pill.removeAttribute('aria-current');
  }
}});

if(initialSelection){
  const pill=[...document.querySelectorAll('.topic-browse-tag')].find(pill=>pill.dataset.topicId===initialSelection.topic.id);
  if(pill){
    topicContentPanel.open(initialSelection.topic,pill);
    requestAnimationFrame(()=>pill.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
  }
}
