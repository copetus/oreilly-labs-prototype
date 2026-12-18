export const playlists = [
  {id:'learning-next',name:'Learning next'},
  {id:'cloud-practice',name:'Cloud practice'},
  {id:'coding-practice',name:'Coding practice'}
];
const key='oreilly-catalog-playlists-v1';
function readSaved(storage) {
  try {const saved=JSON.parse(storage.getItem(key)||'{}');return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};} catch {return {};}
}
export function listPlaylists(storage) {
  const saved=readSaved(storage);
  const custom=Array.isArray(saved._custom)?saved._custom.filter(item=>item&&typeof item.id==='string'&&item.id.startsWith('custom-')&&typeof item.name==='string'&&item.name.trim()):[];
  return [...playlists,...custom.filter((item,index)=>custom.findIndex(other=>other.id===item.id)===index)];
}
export function readPlaylists(storage) {
  const saved=readSaved(storage);
  return Object.fromEntries(listPlaylists(storage).map(({id})=>[id,Array.isArray(saved?.[id])?[...new Set(saved[id].filter(value=>typeof value==='string'))]:[]]));
}
export function addToPlaylists(storage,itemId,selected) {
  const saved=readPlaylists(storage);
  for(const {id} of listPlaylists(storage)) if(selected.includes(id)&&!saved[id].includes(itemId)) saved[id].push(itemId);
  storage.setItem(key,JSON.stringify({...saved,_custom:listPlaylists(storage).filter(item=>item.id.startsWith('custom-'))}));
  return saved;
}

export function createPlaylist(storage,name) {
  const trimmed=name.trim();
  if(!trimmed)throw Error('Enter a playlist name.');
  if(listPlaylists(storage).some(item=>item.name.toLocaleLowerCase()===trimmed.toLocaleLowerCase()))throw Error('A playlist with that name already exists.');
  const playlist={id:`custom-${crypto.randomUUID()}`,name:trimmed};
  const saved=readSaved(storage);
  storage.setItem(key,JSON.stringify({...saved,_custom:[...listPlaylists(storage).filter(item=>item.id.startsWith('custom-')),playlist],[playlist.id]:[]}));
  return playlist;
}
