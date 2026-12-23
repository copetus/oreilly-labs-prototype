import {audiobookCoverIcon} from './audiobook-icons.js?v=0.4.223';
import {catalogCard} from './catalog-components.js?v=0.4.269';
import {escapeHTML as escape,icon} from './instructions.js?v=0.3.29';
function metadata(item){
  if(item.type==='course'&&item.duration)return `<span>${escape(item.duration)}</span>`;
  if(['book','audiobook'].includes(item.type)&&item.author)return `<img class="content-author-avatar" src="${escape(item.authorImage)}" alt="" width="36" height="36"><span>By <span class="content-author-name">${escape(item.author)}</span></span>`;
  if(item.type==='labs'&&item.logo)return `<img class="topic-logo" src="src/assets/topics/${escape(item.logo)}.svg" alt="" width="32" height="32">`;
  if(item.type==='sandboxes')return '<span>Sandbox</span>';
  return '';
}
export function topicContentCard(item){
  if(!item.sample||item.type==='sandboxes')return catalogCard(item);
  const book=['book','audiobook'].includes(item.type);
  const details=metadata(item);
  return `<article class="catalog-card content-card content-card-${item.type}${item.href?' catalog-card-linked':''}" data-item="${escape(item.id)}"><div class="content-card-heading${book?' has-cover':''}"><div><span class="catalog-badge">${escape(item.badge)}</span><h2>${item.href?`<a href="${escape(item.href)}">${escape(item.title)}</a>`:escape(item.title)}</h2></div>${book?`<div class="topic-sample-cover" aria-hidden="true"><span>${escape(item.badge)}</span>${item.type==='audiobook'?audiobookCoverIcon():''}</div>`:''}</div><p>${escape(item.description)}</p><div class="content-card-footer"><div class="content-card-metadata">${details}</div><button type="button" data-playlist="${escape(item.id)}" aria-label="Add to playlist: ${escape(item.title)}" aria-haspopup="dialog" aria-controls="playlist-dialog">${icon('plus')}</button></div></article>`;
}
