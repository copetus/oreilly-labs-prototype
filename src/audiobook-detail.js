import './global-header.js?v=0.4.92';
import {getTopicSelection} from './topics-data.js?v=0.4.190';
import {getAudiobook} from './audiobook-data.js?v=0.4.235';
import {getAudiobookDetailMetadata} from './audiobook-detail-data.js?v=0.4.301';
import {readAudiobookState,audiobookStorageKey} from './audiobook-state.js?v=0.4.253';
import {renderIcons,escapeHTML,icon} from './instructions.js?v=0.4.114';
import {contentForTopic} from './topic-content.js?v=0.4.249';
import {topicContentCard} from './topic-content-card.js?v=0.4.269';
import {bindCardPlaylists} from './catalog-components.js?v=0.4.269';
import {bindDetailMotion} from './page-motion.js?v=0.4.132';
const params=new URLSearchParams(location.search);
const book=getAudiobook(params.get('topic'),params.get('sample')==='1'?1:0);
const topic=getTopicSelection(params.get('topic'))?.topic||getTopicSelection('data-engineering').topic;
const crumbs=[
  {label:'Topics',href:'./topics.html'},
  {label:topic.label,href:`./topics.html?topic=${encodeURIComponent(topic.id)}`},
];
document.querySelector('.lab-detail-breadcrumb').innerHTML=crumbs.map((crumb,index)=>`${index?'<span aria-hidden="true">/</span>':''}${crumb.href?`<a href="${escapeHTML(crumb.href)}">${escapeHTML(crumb.label)}</a>`:`<span>${escapeHTML(crumb.label)}</span>`}`).join('');

document.title=`${book.title} | O’Reilly Interactive`;
document.querySelector('#lab-detail-title').textContent=book.title;
const viewer=new URL('./audiobook.html',location.href);
viewer.search=new URL(book.authorHref,location.href).search;
document.querySelector('.lab-detail-start').href=viewer.href;
const minutes=Math.round(book.chapters.reduce((sum,chapter)=>sum+chapter.seconds,0)/60);
document.querySelector('#audiobook-detail-duration').textContent=`${Math.floor(minutes/60)}h ${minutes%60}m`;
const metadata=getAudiobookDetailMetadata(book,params.get('topic'));
document.querySelector('#audiobook-detail-difficulty').textContent=metadata.difficulty;
document.querySelector('#audiobook-detail-readers').textContent=new Intl.NumberFormat('en-US').format(metadata.readerCount);
document.querySelector('#audiobook-detail-author-bio').textContent=metadata.authorBio;
const author=document.querySelector('#audiobook-detail-author');
author.href=book.authorHref;
author.innerHTML=`<img src="${escapeHTML(book.authorImage)}" alt="" width="36" height="36"><span>${escapeHTML(book.author)}</span>`;
document.querySelector('#audiobook-detail-overview').textContent=`Listen to ${book.title} by ${book.author}. Explore the core ideas and practical examples chapter by chapter.`;
function renderContents(){
  const state=readAudiobookState(localStorage,book);
  document.querySelector('#audiobook-detail-contents').innerHTML=book.chapters.map(chapter=>{
    const complete=state.completed[chapter.id];
    return `<li class="lab-detail-step${complete?' is-complete':''}"><span role="img" aria-label="${complete?'Chapter complete':'Chapter incomplete'}">${icon('step-check')}</span><span>${escapeHTML(chapter.title)}</span></li>`;
  }).join('');
}
renderContents();
window.addEventListener('pageshow',renderContents);
window.addEventListener('storage',event=>{if(event.key===null||event.key===audiobookStorageKey(book))renderContents();});
const relatedCards=document.querySelector('#audiobook-related-cards');
const related=contentForTopic(topic)
  .filter(item=>item.id!==book.id)
  .sort((a,b)=>Number(Boolean(b.href))-Number(Boolean(a.href)))
  .slice(0,2);
relatedCards.innerHTML=related.map(topicContentCard).join('');
bindCardPlaylists(relatedCards);
renderIcons(document);
bindDetailMotion();
