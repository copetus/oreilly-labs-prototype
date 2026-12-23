import './global-header.js?v=0.4.92';
import {getSandboxDetail} from './sandbox-detail-data.js?v=0.4.189';
import {bindDetailMotion} from './page-motion.js?v=0.4.6';
import {renderIcons,escapeHTML} from './instructions.js?v=0.4.108';
const detail=getSandboxDetail(new URLSearchParams(location.search).get('topic'));
const logo=document.querySelector('#sandbox-detail-logo');
logo.src=detail.logoSrc||`src/assets/topics/${detail.id}.svg`;
logo.alt=`${detail.name} logo`;
document.querySelector('#sandbox-fun-fact').textContent=detail.funFact||'';
if(!detail.funFact){document.querySelector('#sandbox-fun-fact').hidden=true;document.querySelector('.sandbox-technology-card h2').hidden=true;document.querySelector('.sandbox-technology-card').setAttribute('aria-label',detail.name);}
document.title=`${detail.name} Sandbox | O’Reilly Interactive`;
document.querySelector('#lab-detail-title').textContent=`${detail.name} Sandbox`;
document.querySelector('.lab-detail-start').href=detail.startHref;
document.querySelector('#sandbox-technology').innerHTML=`<h2 id="overview-title">Overview</h2>${detail.overview.map(text=>`<p>${escapeHTML(text)}</p>`).join('')}`;
document.querySelector('#sandbox-environment').innerHTML=`<h2 id="environment-title">About this sandbox</h2><p>${escapeHTML(detail.environment)}</p>`;
renderIcons(document);
const params=new URLSearchParams(location.search);
if(params.has('transitionPreview')){
  window.addEventListener('message',event=>{
    if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='sandbox-detail-preview-enter')return;
    bindDetailMotion({elapsed:Math.max(0,Date.now()-event.data.started)});
  },{once:true});
  parent.postMessage('sandbox-detail-preview-ready',location.origin);
}else{
  const started=Number(params.get('revealStarted'));
  bindDetailMotion({elapsed:started>0?Math.max(0,Date.now()-started):0});
  if(params.has('revealStarted')){
    const clean=new URL(location.href);clean.searchParams.delete('revealStarted');
    history.replaceState(null,'',clean);
  }
}
