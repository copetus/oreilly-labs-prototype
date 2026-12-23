import {bindSidebarToggle} from './sidebar-toggle.js?v=0.4.150';
import './global-header.js?v=0.4.92';
import {catalogCard,bindCardPlaylists} from './catalog-components.js?v=0.4.269';
import {catalogItems,catalogTopics,featuredTopics,queryCatalog} from './catalog-data.js?v=0.4.189';
import {escapeHTML as escape,icon,renderIcons,navigationAction} from './instructions.js?v=0.3.29';

const $=selector=>document.querySelector(selector);
const params=new URLSearchParams(location.search);
const state={type:['labs','cloud','sandboxes'].includes(params.get('type'))?params.get('type'):'cloud',topics:new Set(params.getAll('topic').filter(id=>[...catalogTopics,...featuredTopics].some(([topic])=>topic===id))),keyword:params.get('keyword')||'',sort:'recent',page:1};
let draft=new Set(state.topics);
const allTopics=[...catalogTopics,...featuredTopics.filter(([id])=>!catalogTopics.some(([topic])=>topic===id))];
const topicLogo=(id)=>`<img class="topic-logo" src="src/assets/topics/${id}.svg" alt="" width="32" height="32">`;
function topics() {
  const query=$('#topic-search').value.trim().toLowerCase();
  $('#topic-options').innerHTML=[['all','All'],...allTopics].filter(([id,label])=>id==='all'||label.toLowerCase().includes(query)).map(([id,label])=>`<label class="topic-option"><input type="checkbox" value="${id}"${(id==='all'?!draft.size:draft.has(id))?' checked':''}><span>${escape(label)}</span></label>`).join('');
}
function featured() {
  $('#featured-topics').innerHTML=featuredTopics.map(([id,label])=>`<button class="topic-chip" data-topic="${id}" aria-pressed="${state.topics.has(id)}">${topicLogo(id)}<span>${escape(label)}</span>${icon('check')}</button>`).join('');
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let revealTimer;
let sidebarType;
function rewriteText(element,text,animate) {
  if(!animate||reducedMotion.matches){element.textContent=text;return;}
  element.innerHTML=`<span class="sr-only">${escape(text)}</span><span aria-hidden="true">${[...text].map((character,index)=>`<span class="catalog-rewrite-character" style="--character-delay:${Math.min(index*3,360)}ms">${escape(character)}</span>`).join('')}</span>`;
}
function revealCards(animate) {
  clearTimeout(revealTimer);
  const grid=$('#catalog-cards');
  grid.classList.toggle('is-loading',animate);
  grid.setAttribute('aria-busy',String(animate));
  const cards=[...grid.children];
  cards.forEach((card,index)=>{
    card.toggleAttribute('inert',animate);
    if(animate)card.setAttribute('aria-hidden','true');
    card.style.setProperty('--card-delay',`${index*45}ms`);
  });
  const finish=()=>{
    grid.classList.remove('is-loading');
    grid.setAttribute('aria-busy','false');
    cards.forEach(card=>{card.removeAttribute('inert');card.removeAttribute('aria-hidden');});
    grid.classList.toggle('is-revealing',animate&&!reducedMotion.matches);
  };
  grid.classList.remove('is-revealing');
  if(animate)revealTimer=setTimeout(finish,420);else finish();
}
function updateAppliedTopicCount(){
  const count=state.topics.size;
  $('#applied-topic-count').textContent=String(count);
  $('#applied-topic-count').hidden=count===0;
  $('#expand-filters').setAttribute('aria-label',count?`Expand filters, ${count} topic filter${count===1?'':'s'} applied`:'Expand filters');
}
function render(animate=true) {
  updateAppliedTopicCount();
  const names={labs:'Labs',cloud:'Cloud labs',sandboxes:'Sandboxes'};
  const searchLabel=`Search ${state.type==='cloud'?'Cloud Labs':names[state.type]}`;
  $('#keyword').placeholder=searchLabel;
  $('#keyword').setAttribute('aria-label',searchLabel);
  const sidebarChanged=sidebarType!==state.type;
  if(sidebarChanged)rewriteText($('#catalog-title'),names[state.type],animate&&sidebarType!==undefined);
  document.title=`${names[state.type]} | O’Reilly Interactive`;
  if(sidebarChanged)rewriteText($('#catalog-description'),state.type==='cloud'?'Get hands-on training in live environments for AWS and Azure and move seamlessly from learning cloud skills to applying them on the job.':'Get hands-on training in live environments and move seamlessly from learning new skills to applying them on the job.',animate&&sidebarType!==undefined);
  sidebarType=state.type;
  document.querySelectorAll('[data-type]').forEach(button=>{const active=button.dataset.type===state.type;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
  $('#catalog-panel').setAttribute('aria-labelledby',`type-${state.type}`);
  const results=queryCatalog(catalogItems,{...state,topics:[...state.topics]});
  state.page=results.page;
  const empty=results.total===0;
  $('#catalog-empty').hidden=!empty;
  $('#catalog-cards').hidden=empty;
  $('#catalog-pagination').hidden=empty;
  $('#catalog-cards').innerHTML=results.items.map(catalogCard).join('');
  $('#catalog-pagination').innerHTML=`<span>${results.start} – ${results.end} of ${results.total}</span><button data-page="${state.page-1}" aria-label="Previous page"${state.page===1?' disabled':''}>${icon('previous')}</button>${Array.from({length:results.pages},(_,index)=>`<button data-page="${index+1}" aria-label="Page ${index+1}"${state.page===index+1?' aria-current="page"':''}>${index+1}</button>`).join('')}<button data-page="${state.page+1}" aria-label="Next page"${state.page===results.pages?' disabled':''}>${icon('next')}</button>`;
  featured();
  revealCards(animate);
}
function applyTopics() {state.topics=new Set(draft);state.page=1;render();$('#catalog-panel').scrollTop=0;}
function changeType(type) {state.type=type;state.page=1;topics();render();$('#catalog-panel').scrollTop=0;}
$('#show-results').innerHTML=navigationAction({id:'apply-topics',label:'Show Results'});
renderIcons(document);
$('#keyword').value=state.keyword;$('#global-keyword').value=state.keyword;
topics();render(!params.has('transitionPreview'));
if(params.has('transitionPreview'))parent.postMessage('catalog-preview-ready',location.origin);
$('#topic-search').addEventListener('input',topics);
$('#topic-options').addEventListener('change',event=>{const input=event.target;if(input.type!=='checkbox')return;if(input.value==='all')draft.clear();else if(input.checked)draft.add(input.value);else draft.delete(input.value);document.querySelectorAll('#topic-options input').forEach(option=>{option.checked=option.value==='all'?!draft.size:draft.has(option.value);});});
$('#apply-topics').onclick=applyTopics;
$('#clear-filters').onclick=()=>{draft.clear();$('#topic-search').value='';topics();applyTopics();};
$('#featured-topics').addEventListener('click',event=>{const button=event.target.closest('[data-topic]');if(!button)return;const id=button.dataset.topic;state.topics.has(id)?state.topics.delete(id):state.topics.add(id);draft=new Set(state.topics);state.page=1;topics();render();});
$('.catalog-tabs').addEventListener('click',event=>{const button=event.target.closest('[data-type]');if(button)changeType(button.dataset.type);});
$('.catalog-tabs').addEventListener('keydown',event=>{const buttons=[...document.querySelectorAll('[data-type]')];const index=buttons.indexOf(event.target);if(index<0)return;const next={ArrowRight:(index+1)%buttons.length,ArrowLeft:(index+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1}[event.key];if(next===undefined)return;event.preventDefault();changeType(buttons[next].dataset.type);buttons[next].focus();});
$('#keyword').addEventListener('input',event=>{state.keyword=event.target.value;state.page=1;render();});
$('#catalog-global-search').onsubmit=event=>{event.preventDefault();state.keyword=$('#global-keyword').value;$('#keyword').value=state.keyword;state.page=1;render();};
const sortMenu=$('#sort-menu');
function updateSort(){
  const options=[...sortMenu.querySelectorAll('[data-sort]')];
  options.forEach(option=>option.setAttribute('aria-selected',String(option.dataset.sort===state.sort)));
  $('#sort-label').textContent=options.find(option=>option.dataset.sort===state.sort).textContent;
}
function positionSortMenu(){
  const rect=$('#sort').getBoundingClientRect();
  sortMenu.style.left=`${Math.max(8,Math.min(rect.left,innerWidth-sortMenu.offsetWidth-8))}px`;
  sortMenu.style.top=`${Math.max(8,Math.min(rect.bottom+8,innerHeight-sortMenu.offsetHeight-8))}px`;
}
sortMenu.addEventListener('toggle',event=>{
  const open=event.newState==='open';$('#sort').setAttribute('aria-expanded',String(open));
  if(open){positionSortMenu();sortMenu.querySelector('[aria-selected=true]').focus();}
});
window.addEventListener('resize',()=>{if(sortMenu.matches(':popover-open'))positionSortMenu();});
sortMenu.onclick=event=>{
  const option=event.target.closest('[data-sort]');if(!option)return;
  state.sort=option.dataset.sort;state.page=1;updateSort();sortMenu.hidePopover();$('#sort').focus();render();
};
sortMenu.addEventListener('keydown',event=>{
  const options=[...sortMenu.querySelectorAll('[data-sort]')],index=options.indexOf(document.activeElement);
  const next={ArrowDown:(index+1)%options.length,ArrowUp:(index+options.length-1)%options.length,Home:0,End:options.length-1}[event.key];
  if(next!==undefined){event.preventDefault();options[next].focus();}
  if(event.key==='Escape')$('#sort').focus();
});
$('#sort').addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();sortMenu.showPopover();}});
$('#catalog-pagination').addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(!button||button.disabled)return;state.page=Number(button.dataset.page);render();$('#catalog-panel').scrollTop=0;$('#catalog-pagination [aria-current=page]')?.focus({preventScroll:true});});
bindCardPlaylists($('#catalog-cards'));
$('#start-learning').onclick=()=>changeType('labs');
$('#whats-new').onclick=()=>{state.sort='recent';updateSort();state.page=1;render();$('#catalog-panel').scrollTop=0;};

bindSidebarToggle({layout:$('.catalog-layout'),sidebar:$('#catalog-sidebar'),collapseButton:$('#collapse-filters'),expandButton:$('#expand-filters')});
