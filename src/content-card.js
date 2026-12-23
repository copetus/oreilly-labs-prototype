import {audiobookCoverIcon} from './audiobook-icons.js?v=0.4.223';
import {cardProgress} from './card-progress.js?v=0.4.94';
import {escapeHTML as escape,icon} from './instructions.js?v=0.3.29';
const modalities={course:'Course',event:'Live Event',book:'Book',audiobook:'Audiobook'};
export function contentCard(item){
  const modality=modalities[item.type];
  if(!modality)throw new Error('Unsupported content card type');
  const author=item.author?`<img class="content-author-avatar" src="${escape(item.authorImage||'src/assets/authors/sample-author-2.jpg')}" alt="" width="36" height="36"><span>By <span class="content-author-name">${escape(item.author)}</span></span>`:'';
  const cover=item.cover?`<img class="content-cover" src="${escape(item.cover)}" alt="${escape(item.title)} cover" width="56" height="80">`:'';
  const coverMarkup=cover&&item.type==='audiobook'?`<span class="audiobook-cover">${cover}${audiobookCoverIcon()}</span>`:cover;
  return `<article class="catalog-card catalog-card-linked content-card content-card-${item.type}" data-item="${escape(item.id)}">${cardProgress(item.progress)}<div class="content-card-heading${item.cover?' has-cover':''}"><div>${item.badge?`<span class="catalog-badge">${escape(item.badge)}</span>`:''}<h2><a href="${escape(item.href)}">${escape(item.title)}</a></h2></div>${coverMarkup}</div>${item.description?`<p>${escape(item.description)}</p>`:''}<div class="content-card-footer"><div class="content-card-metadata">${item.duration?`<span>${escape(item.duration)}</span>`:author}</div><button type="button" data-playlist="${escape(item.id)}" aria-label="Add to playlist: ${escape(item.title)}" aria-haspopup="dialog" aria-controls="playlist-dialog">${icon('plus')}</button></div></article>`;
}
