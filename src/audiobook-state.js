export const audiobookSpeeds=Object.freeze([.5,.75,1,1.25,1.75]);
export const audiobookStorageKey=book=>`oreilly-audiobook-${book.id}`;
const bounded=(value,max)=>Number.isFinite(value)?Math.max(0,Math.min(max,value)):0;
export function restoreAudiobookState(book,saved){
  return {
    selected:Number.isInteger(saved?.selected)&&saved.selected>=0&&saved.selected<book.chapters.length?saved.selected:0,
    positions:Object.fromEntries(book.chapters.map(chapter=>[chapter.id,bounded(saved?.positions?.[chapter.id],chapter.seconds)])),
    watched:Object.fromEntries(book.chapters.map(chapter=>[chapter.id,bounded(saved?.watched?.[chapter.id],chapter.seconds)])),
    furthest:Object.fromEntries(book.chapters.map(chapter=>[chapter.id,Math.max(bounded(saved?.furthest?.[chapter.id],chapter.seconds),bounded(saved?.positions?.[chapter.id],chapter.seconds))])),
    completed:Object.fromEntries(book.chapters.map(chapter=>[chapter.id,saved?.completed?.[chapter.id]===true||bounded(saved?.positions?.[chapter.id],chapter.seconds)>=chapter.seconds||bounded(saved?.watched?.[chapter.id],chapter.seconds)>=chapter.seconds])),
    speed:audiobookSpeeds.includes(saved?.speed)?saved.speed:1,
  };
}
export function audiobookSpeedChoices(speed){
  return audiobookSpeeds.filter(value=>value!==speed);
}
export function seekAudiobook(book,state,seconds){
  const next=restoreAudiobookState(book,state),chapter=book.chapters[next.selected];
  next.positions[chapter.id]=bounded(seconds,chapter.seconds);
  next.furthest[chapter.id]=Math.max(next.furthest[chapter.id],next.positions[chapter.id]);
  if(next.positions[chapter.id]>=chapter.seconds)next.completed[chapter.id]=true;
  return next;
}
export function tickAudiobook(book,state,elapsed){
  const next=restoreAudiobookState(book,state),chapter=book.chapters[next.selected];
  const seconds=Math.min(Math.max(0,Number.isFinite(elapsed)?elapsed:0),chapter.seconds-next.positions[chapter.id]);
  next.positions[chapter.id]+=seconds;
  next.watched[chapter.id]=Math.min(chapter.seconds,next.watched[chapter.id]+seconds);
  next.furthest[chapter.id]=Math.max(next.furthest[chapter.id],next.positions[chapter.id]);
  if(next.positions[chapter.id]>=chapter.seconds)next.completed[chapter.id]=true;
  return next;
}
export function audiobookProgress(book,state){
  const safe=restoreAudiobookState(book,state);
  return 100*book.chapters.reduce((sum,chapter)=>sum+(safe.completed[chapter.id]?chapter.seconds:Math.max(safe.furthest[chapter.id],safe.watched[chapter.id])),0)/book.chapters.reduce((sum,chapter)=>sum+chapter.seconds,0);
}
export function readAudiobookState(storage,book){
  try{return restoreAudiobookState(book,JSON.parse(storage.getItem(audiobookStorageKey(book))));}catch{return restoreAudiobookState(book,null);}
}
export function saveAudiobookState(storage,book,state){
  const safe=restoreAudiobookState(book,state);
  try{storage.setItem(audiobookStorageKey(book),JSON.stringify({...safe,progress:audiobookProgress(book,safe)}));}catch{}
}
export function formatAudioTime(seconds){
  const value=Math.max(0,Math.floor(Number.isFinite(seconds)?seconds:0));
  const h=Math.floor(value/3600),m=Math.floor(value%3600/60),s=String(value%60).padStart(2,'0');
  return h?`${h}:${String(m).padStart(2,'0')}:${s}`:`${m}:${s}`;
}

export function resetAudiobookProgress(book,state){
  return restoreAudiobookState(book,{speed:state.speed});
}
