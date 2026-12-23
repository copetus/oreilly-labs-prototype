import {cardProgress} from './card-progress.js?v=0.4.94';
import {contentCard} from './content-card.js?v=0.4.223';
import {escapeHTML as escape,icon,renderIcons} from './instructions.js?v=0.3.29';
import {listPlaylists,readPlaylists,addToPlaylists,createPlaylist} from './catalog-playlists.js?v=0.3.68';
const topicLogo=(id,source)=>source||id?`<img class="topic-logo" src="${escape(source||`src/assets/topics/${id}.svg`)}" alt="" width="32" height="32">`:'';
export const sandboxCard=item=>`<article class="catalog-card catalog-sandbox-card${item.href?' catalog-card-linked':''}" data-item="${escape(item.id)}">${cardProgress(item.progress)}${topicLogo(item.logo,item.logoSrc)}${item.description?`<p id="description-${escape(item.id)}"${item.sample?'':' hidden'}>${escape(item.description)}</p>`:''}<div class="catalog-card-footer"><div class="sandbox-card-details"><h2>${item.href?`<a href="${escape(item.href)}">${escape(item.badge||item.title)}</a>`:escape(item.badge||item.title)}</h2><span>Sandbox</span></div><button type="button" data-playlist="${escape(item.id)}" aria-label="Add to playlist: ${escape(item.title)}" aria-haspopup="dialog" aria-controls="playlist-dialog">${icon('plus')}</button></div></article>`;
export const catalogCard=item=>['course','event','book','audiobook'].includes(item.type)?contentCard(item):item.type==='sandboxes'?sandboxCard(item):`<article class="catalog-card${item.href?' catalog-card-linked':''}" data-item="${item.id}">${cardProgress(item.progress)}<span class="catalog-badge">${escape(item.badge)}</span><h2>${item.href?`<a href="${item.href}">${escape(item.title)}</a>`:escape(item.title)}</h2>${item.description?`<p id="description-${item.id}">${escape(item.description)}</p>`:''}<div class="catalog-card-bottom">${topicLogo(item.logo,item.logoSrc)}<div class="catalog-card-footer">${item.author?`<span>By ${escape(item.author)}</span>`:''}${item.description?`<button type="button" data-playlist="${item.id}" aria-label="Add to playlist: ${escape(item.title)}" aria-haspopup="dialog" aria-controls="playlist-dialog">${icon('plus')}</button>`:''}</div></div></article>`;

export function bindCardPlaylists(list) {
  list.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(event.target.closest('a,button,input,select,textarea')||window.getSelection()?.toString())return;
    const card=event.target.closest('.catalog-card-linked');
    if(card&&list.contains(card))card.querySelector('h2 a')?.click();
  });
  const $=selector=>document.querySelector(selector);
  if(!$('#playlist-dialog'))document.body.insertAdjacentHTML('beforeend', '<dialog id="playlist-dialog" aria-labelledby="playlist-dialog-title"><form method="dialog"><button class="dialog-close" aria-label="Close dialog" autofocus><span data-icon="close"></span></button></form><h2 id="playlist-dialog-title">Add to playlist</h2><form id="playlist-form"><div id="playlist-options" role="group" aria-label="Playlists"></div><button type="button" id="show-new-playlist">Create new playlist</button><div id="new-playlist-fields" hidden><label for="new-playlist-name">Playlist name</label><div class="new-playlist-row"><input id="new-playlist-name" type="text" maxlength="100"><button type="button" id="create-playlist">Create</button></div></div><p id="playlist-error" role="alert" hidden></p><div class="playlist-actions"><button type="button" id="cancel-playlist">Cancel</button><button type="submit" id="add-to-playlist" class="primary" disabled>Add to playlist</button></div></form></dialog>');
  renderIcons($('#playlist-dialog'));
list.addEventListener('click',event=>{const button=event.target.closest('[data-playlist]');if(!button)return;const itemId=button.dataset.playlist;$('#playlist-dialog').dataset.item=itemId;const saved=readPlaylists(localStorage);renderPlaylistOptions(new Set(listPlaylists(localStorage).filter(({id})=>saved[id].includes(itemId)).map(({id})=>id)));$('#new-playlist-fields').hidden=true;$('#new-playlist-name').value='';$('#playlist-error').hidden=true;updatePlaylistAction();$('#playlist-dialog').showModal();});
function updatePlaylistAction() {$('#add-to-playlist').disabled=!$('#playlist-options input:checked');}
$('#playlist-options').addEventListener('change',updatePlaylistAction);
$('#cancel-playlist').onclick=()=>$('#playlist-dialog').close();
$('#playlist-form').onsubmit=event=>{
  event.preventDefault();
  const selected=[...document.querySelectorAll('#playlist-options input:checked')].map(input=>input.value);
  if(!selected.length)return;
  try {
    addToPlaylists(localStorage,$('#playlist-dialog').dataset.item,selected);
    $('#playlist-dialog').close();
  } catch {
    $('#playlist-error').textContent='Unable to save. Please try again.';
    $('#playlist-error').hidden=false;
  }
};

function renderPlaylistOptions(selected) {
  $('#playlist-options').innerHTML=listPlaylists(localStorage).map(({id,name})=>`<label class="topic-option"><input type="checkbox" name="playlist" value="${escape(id)}"${selected.has(id)?' checked':''}><span>${escape(name)}</span></label>`).join('');
}
$('#show-new-playlist').onclick=()=>{
  $('#new-playlist-fields').hidden=false;
  $('#new-playlist-name').focus();
};
function createNewPlaylist() {
  try {
    const playlist=createPlaylist(localStorage,$('#new-playlist-name').value);
    const selected=new Set([...document.querySelectorAll('#playlist-options input:checked')].map(input=>input.value));
    selected.add(playlist.id);
    renderPlaylistOptions(selected);
    $('#new-playlist-fields').hidden=true;
    $('#new-playlist-name').value='';
    $('#playlist-error').hidden=true;
    updatePlaylistAction();
    $('#add-to-playlist').focus();
  } catch(error) {
    $('#playlist-error').textContent=error.message==='Enter a playlist name.'||error.message==='A playlist with that name already exists.'?error.message:'Unable to create playlist. Please try again.';
    $('#playlist-error').hidden=false;
  }
}
$('#create-playlist').onclick=createNewPlaylist;
$('#new-playlist-name').onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();createNewPlaylist();}};

}
