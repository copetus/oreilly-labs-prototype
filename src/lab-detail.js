import './global-header.js?v=0.4.92';
import {bindDetailMotion} from './page-motion.js?v=0.4.132';
import {getLabDetail,labDetails,labTopicHref} from './lab-detail-data.js?v=0.3.92';
import {catalogCard,bindCardPlaylists} from './catalog-components.js?v=0.4.189';
import {renderIcons,icon,escapeHTML} from './instructions.js?v=0.4.108';
import {lessonVersion,restoreProgress,isStepComplete} from './lesson.js?v=0.3.0';
import {listPlaylists,readPlaylists} from './catalog-playlists.js?v=0.3.68';
renderIcons(document);
const detail=getLabDetail(new URLSearchParams(location.search).get('lab'));
document.title=`${detail.title} | O’Reilly Interactive`;
document.querySelector('#lab-detail-title').textContent=detail.title;
const breadcrumb=document.querySelector('.lab-detail-breadcrumb a:last-child');
breadcrumb.textContent=detail.type==='cloud'?'Cloud Labs':'Labs';
breadcrumb.href=`./listing.html?type=${detail.type}`;
const start=document.querySelector('.lab-detail-start');
if(detail.startHref)start.href=detail.startHref;
else {
  const disabledStart=document.createElement('button');
  disabledStart.type='button';
  disabledStart.className='lab-detail-start';
  disabledStart.disabled=true;
  disabledStart.innerHTML=start.innerHTML;
  start.replaceWith(disabledStart);
}
document.querySelector('.lab-detail-facts>div:last-child dd').textContent=detail.duration;
document.querySelector('.lab-detail-overview').innerHTML=`<h2 id="overview-title">Overview</h2>${detail.overview.map(text=>`<p>${escapeHTML(text)}</p>`).join('')}`;
document.querySelector('.lab-detail-topic-list').innerHTML=detail.topics.map(topic=>`<a href="${escapeHTML(labTopicHref(detail,topic))}">${escapeHTML(topic)}</a>`).join('');
let saved;
try{saved=JSON.parse(localStorage.getItem('oreilly-labs-prototype-v2')||localStorage.getItem('oreilly-labs-prototype-v1'));}catch{}
const progress=restoreProgress(saved?.lessonVersion===lessonVersion?saved.taskProgress:null);
document.querySelector('#lab-detail-contents').innerHTML=detail.steps.map((title,index)=>{
  const complete=detail.id==='tensorflow'&&isStepComplete(progress,index);
  return `<li class="lab-detail-step${complete?' is-complete':''}"><span role="img" aria-label="${complete?'Step complete':'Step incomplete'}">${icon('step-check')}</span><span>${escapeHTML(title)}</span></li>`;
}).join('');
try{
  const memberships=readPlaylists(localStorage);
  const related=listPlaylists(localStorage).filter(({id})=>memberships[id].includes(detail.id));
  document.querySelector('#lab-detail-playlists').hidden=!related.length;
  document.querySelector('#lab-playlist-list').innerHTML=related.map(({name})=>`<li class="lab-detail-playlist-item"><img src="src/assets/topics/${detail.logo}.svg" alt="" width="48" height="48"><span>${escapeHTML(name)}</span></li>`).join('');
}catch{}

const relatedIds=Object.keys(labDetails).filter(id=>id!==detail.id).slice(0,2);
document.querySelector('#similar-lab-cards').innerHTML=relatedIds.map(getLabDetail).map(catalogCard).join('');
bindCardPlaylists(document.querySelector('#similar-lab-cards'));

bindDetailMotion();
