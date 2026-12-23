import {continueLearning} from './learning-history.js?v=0.4.114';
import {startHomeLoading} from './home-loading.js?v=0.4.113';
import {recommendedContent} from './recommended-content.js?v=0.4.129';
import {returnContentIcon} from './return-content-icon.js?v=0.4.55';
import './global-header.js?v=0.4.92';
import {catalogItems,featuredTopics} from './catalog-data.js?v=0.4.189';
import {catalogCard,bindCardPlaylists} from './catalog-components.js?v=0.4.189';
import {readActiveContent} from './active-content.js?v=0.4.114';
import {renderIcons,escapeHTML as escape} from './instructions.js?v=0.3.29';
const popularTopics=[...featuredTopics.map(([topic,label])=>({topic,label,logo:topic,type:'labs'})),{topic:'flask',label:'Flask',logo:'flask',type:'labs',keyword:'Flask'},{topic:'claude',label:'Claude',logo:'claude',type:'labs',keyword:'Claude'},{topic:'openai',label:'OpenAI',logo:'openai',type:'labs',keyword:'OpenAI'}];
document.querySelector('#popular-topics').innerHTML=popularTopics.map(({topic,label,logo,type,keyword})=>`<a class="home-topic" href="./listing.html?type=${type}&${keyword?`keyword=${encodeURIComponent(keyword)}`:`topic=${topic}`}">${logo?`<img src="src/assets/topics/${logo}.svg" alt="" width="24" height="24">`:''}<span>${label}</span></a>`).join('');
document.querySelector('#popular-topics').insertAdjacentHTML('beforeend','<a class="home-all-topics" href="./topics.html">All topics</a>');
const pick=ids=>ids.map(id=>catalogItems.find(item=>item.id===id)).filter(Boolean).map(catalogCard).join('');
document.querySelector('#recommended-cards').innerHTML=recommendedContent.map(catalogCard).join('');
document.querySelector('#featured-cards').innerHTML=pick(['sandbox-kubernetes','python-pytest-validation','sandbox-scala','sandbox-swift']);
document.querySelector('#content-types').innerHTML=[['books','Books','Explore ideas in depth and find practical answers at your own pace.'],['video','Video courses','Follow expert-led courses with clear explanations and demonstrations.'],['audio','Audiobooks','Listen to new ideas and keep learning wherever your day takes you.'],['labs','Interactive labs','Build skills by working through lessons in an interactive environment.']].map(([type,label,description])=>{
  const content=`<img src="src/assets/content-types/${type}.svg?v=0.4.71" alt="" width="128" height="96"><h3>${label}</h3><p>${description}</p>`;
  return type==='labs'?`<a class="home-type-card" href="./listing.html?type=labs">${content}</a>`:`<article class="home-type-card">${content}</article>`;
}).join('');
bindCardPlaylists(document.querySelector('.home-content'));
function renderContinue(){
  const items=continueLearning(localStorage,[...catalogItems,...recommendedContent]);
  document.querySelector('#continue-learning').hidden=!items.length;
  document.querySelector('#continue-cards').innerHTML=items.map((item,index)=>catalogCard({...item,progress:item.progress??(index===0?40:65)})).join('');
}
renderContinue();
window.addEventListener('pageshow',event=>{if(event.persisted)renderContinue();});
window.addEventListener('storage',renderContinue);
function renderReturn(){
  const active=readActiveContent(localStorage),link=document.querySelector('#return-to-content');
  link.hidden=!active;if(!active)return;
  link.href=active.href;
  link.setAttribute('aria-label',`Return to ${active.title}`);
  link.setAttribute('aria-describedby','return-content-tooltip');
  link.innerHTML=`${returnContentIcon}<img src="src/assets/topics/${active.logo}.svg" alt="" width="24" height="24"><span class="return-content-title">${escape(active.title)}</span><span id="return-content-tooltip" class="return-content-tooltip" role="tooltip">Resume learning</span>`;
}
renderReturn();
window.addEventListener('pageshow',renderReturn);
window.addEventListener('storage',renderReturn);

renderIcons(document.querySelector('.home-account-banner'));

renderIcons(document.querySelector('.home-capabilities'));

startHomeLoading(document.querySelector('.home-main'));
