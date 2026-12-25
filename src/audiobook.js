import {transcriptIcon,audiobookMoreIcon} from './audiobook-icons.js?v=0.4.251';
import {getAudiobook,waveformHeights,timedChapterTranscript} from './audiobook-data.js?v=0.4.235';
import {audiobookSpeeds,resetAudiobookProgress,readAudiobookState,saveAudiobookState,seekAudiobook,tickAudiobook,audiobookProgress,formatAudioTime,audiobookSpeedChoices} from './audiobook-state.js?v=0.4.253';
import {icon,renderIcons,escapeHTML as escape} from './instructions.js?v=0.4.133';
const $=selector=>document.querySelector(selector);
const params=new URLSearchParams(location.search);
const book=getAudiobook(params.get('topic'),params.get('sample')==='1'?1:0);
let state=readAudiobookState(localStorage,book),playing=false,lastTick=0,timer,lastSaved=0,dragging=null,hover=null;
let transcriptWords=[],transcriptElements=[],activeTranscriptWord=-1,transcriptFollowing=true;
const current=()=>book.chapters[state.selected];
const position=()=>state.positions[current().id];
const persist=()=>saveAudiobookState(localStorage,book,state);
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.title=`${book.title} | O’Reilly Interactive`;
$('#course-title').textContent=book.title;
$('#audio-author').href=book.authorHref;
$('#audio-author').innerHTML=`<img src="${escape(book.authorImage)}" alt="" width="36" height="36"><span class="audio-author-name">${escape(book.author)}</span>`;
const counterCharacters=Math.max(...book.chapters.map(chapter=>formatAudioTime(chapter.seconds).length))+2;
$('#audio-remaining').style.setProperty('--audio-time-width',`${counterCharacters}ch`);
renderIcons(document);
$('#audio-transcript-toggle').innerHTML=transcriptIcon(true);
$('#course-settings').innerHTML=audiobookMoreIcon();
function drawWaveform(svg,index,mini=false){
  const style=getComputedStyle(svg);
  const width=svg.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const height=svg.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
  if(width<=0||height<=0)return;
  const scale=mini?0.65:1,thickness=2.2*scale,gap=3.2*scale;
  const count=Math.max(2,Math.floor(width/(thickness+gap)));
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  const heights=waveformHeights(index,count).map(value=>value/200*height);
  if(!mini)svg.parentElement.style.setProperty('--audio-playhead-height',`${Math.max(...heights)}px`);
  svg.innerHTML=heights.map((barHeight,bar)=>`<rect x="${bar*(thickness+gap)}" y="${(height-barHeight)/2}" width="${thickness}" height="${barHeight}" rx="${Math.min(thickness/2,3)}"/>`).join('');
  if(!mini){
    const top=[],bottom=[];
    heights.forEach((barHeight,bar)=>{
      const left=bar*(thickness+gap),right=bar===count-1?width:(bar+1)*(thickness+gap);
      top.push(`${left},${(height-barHeight)/2}`,`${right},${(height-barHeight)/2}`);
      bottom.push(`${left},${(height+barHeight)/2}`,`${right},${(height+barHeight)/2}`);
    });
    svg.insertAdjacentHTML('beforeend',`<path class="audio-waveform-hit-area" d="M${top.join(' L')} L${bottom.reverse().join(' L')} Z"/>`);
  }
}
$('#audio-chapters').innerHTML=book.chapters.map((chapter,index)=>`<li><button class="course-lesson" type="button" data-chapter="${index}" aria-current="${index===state.selected}" aria-label="${escape(chapter.title)}"><span class="course-lesson-preview" aria-hidden="true"><svg class="audio-chapter-waveform" preserveAspectRatio="none"></svg><span>${icon('play')}</span><span class="audio-chapter-completion" aria-hidden="true">${icon('step-check')}</span></span><span>${escape(chapter.title)}</span></button></li>`).join('');
let chapterPreviewBars=[];
function updateTranscriptMask(){
  const panel=$('#audio-transcript'),wave=$('#audio-waveform');
  const bounds=panel.getBoundingClientRect(),waveBounds=wave.getBoundingClientRect();
  if(bounds.width<=0||waveBounds.height<=0||waveBounds.width<=0)return;
  const bars=[...$('#audio-waveform-svg').querySelectorAll('rect')];
  if(!bars.length)return;
  const offset=18,feather=28;
  const waveCenter=waveBounds.top+waveBounds.height/2-bounds.top;
  const maskHeight=Math.max(1,waveCenter+feather);
  panel.style.height=`${maskHeight}px`;
  const contour=[];
  for(let x=0;x<=bounds.width+2;x+=2){
    const fraction=Math.max(0,Math.min(1,(bounds.left+x-waveBounds.left)/waveBounds.width));
    const bar=bars[Math.min(bars.length-1,Math.floor(fraction*bars.length))];
    const barHeight=Number(bar.getAttribute('height'));
    contour.push(`${x.toFixed(1)},${(waveCenter-barHeight/2-offset).toFixed(1)}`);
  }
  const width=bounds.width.toFixed(1),height=maskHeight.toFixed(1);
  const rightY=contour.at(-1).split(',')[1],leftY=contour[0].split(',')[1];
  const shape=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><filter id="feather" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="${feather/2}"/></filter></defs><polygon fill="white" filter="url(#feather)" points="-64,-128 ${Number(width)+64},-128 ${Number(width)+64},${rightY} ${contour.reverse().join(' ')} -64,${leftY}"/></svg>`;
  panel.style.setProperty('--audio-transcript-contour',`url("data:image/svg+xml,${encodeURIComponent(shape)}")`);
  alignAuthor();
}
function alignAuthor(){
  const row=$('.audio-bottom-row'),wave=$('#audio-waveform');
  const waveBounds=wave.getBoundingClientRect(),rowBounds=row.getBoundingClientRect();
  const tallest=Math.max(0,...[...$('#audio-waveform-svg').querySelectorAll('rect')].map(bar=>Number(bar.getAttribute('height'))));
  row.style.setProperty('--audio-author-inset',`${Math.max(0,waveBounds.left-rowBounds.left)}px`);
  row.style.setProperty('--audio-author-offset',`${waveBounds.top+(waveBounds.height+tallest)/2+16-rowBounds.top}px`);
  const controlsRow=$('.audio-waveform-row'),controlsBounds=controlsRow.getBoundingClientRect();
  const speedWidth=$('.audio-speed-wrap').getBoundingClientRect().width;
  controlsRow.style.setProperty('--audio-speed-left',`${waveBounds.left-controlsBounds.left-speedWidth-8}px`);
  controlsRow.style.setProperty('--audio-speed-top',`${waveBounds.top+waveBounds.height/2-controlsBounds.top}px`);
}
function redrawWaveforms(){
  drawWaveform($('#audio-waveform-svg'),state.selected);
  chapterPreviewBars=[...document.querySelectorAll('.audio-chapter-waveform')].map((svg,index)=>{
    drawWaveform(svg,index,true);return [...svg.children];
  });
  paint();
  updateTranscriptMask();
}
function paintTranscript(force=false){
  const elapsed=position();
  const active=transcriptWords.findIndex(word=>elapsed>=word.start&&elapsed<word.end);
  if(!force&&active===activeTranscriptWord)return;
  activeTranscriptWord=active;
  transcriptElements.forEach((element,index)=>{
    element.classList.toggle('is-past',elapsed>=transcriptWords[index].end);
    element.classList.toggle('is-active',index===active);
  });
  const panel=$('#audio-transcript'),element=transcriptElements[active];
  if(transcriptFollowing&&$('#audio-transcript-toggle').getAttribute('aria-expanded')==='true'&&element){
    const bounds=panel.getBoundingClientRect(),wordBounds=element.getBoundingClientRect();
    const topInset=Math.min(32,bounds.height*.2),bottomInset=Math.min(bounds.height*.45,Math.max(64,$('#audio-waveform').clientHeight*.5));
    if(wordBounds.top<bounds.top+topInset||wordBounds.bottom>bounds.bottom-bottomInset){
      const readingLine=Math.max(topInset,bounds.height*.4-wordBounds.height/2);
      const target=panel.scrollTop+wordBounds.top-bounds.top-readingLine;
      panel.scrollTo({top:Math.max(0,Math.min(panel.scrollHeight-panel.clientHeight,target)),behavior:reducedMotion.matches?'instant':'smooth'});
    }
  }
}
function paint(){
  paintTranscript();
  const chapter=current(),elapsed=position(),fraction=elapsed/chapter.seconds;
  $('#audio-elapsed').textContent=formatAudioTime(elapsed);
  $('#audio-remaining').textContent=`−${formatAudioTime(chapter.seconds-elapsed)}`;
  $('#audio-waveform').setAttribute('aria-valuemax',String(chapter.seconds));
  $('#audio-waveform').setAttribute('aria-valuenow',String(Math.floor(elapsed)));
  $('#audio-waveform').setAttribute('aria-valuetext',`${formatAudioTime(elapsed)} of ${formatAudioTime(chapter.seconds)}`);
  $('#audio-waveform').style.setProperty('--playback-position',`${fraction*100}%`);
  const bars=[...$('#audio-waveform-svg').querySelectorAll('rect')];
  bars.forEach((bar,index)=>{
    const point=(index+0.5)/bars.length;
    bar.classList.toggle('is-played',point<=fraction);
    bar.classList.toggle('is-preview',hover!==null&&point<=hover);
  });
  book.chapters.forEach((item,chapterIndex)=>{
    const chapterFraction=state.positions[item.id]/item.seconds;
    const button=document.querySelector(`[data-chapter="${chapterIndex}"]`);
    button.querySelector('.audio-chapter-completion').classList.toggle('is-complete',state.completed[item.id]);
    button.setAttribute('aria-label',`${item.title}${state.completed[item.id]?', complete':''}`);
    const previewBars=chapterPreviewBars[chapterIndex];
    previewBars.forEach((bar,index)=>bar.classList.toggle('is-played',(index+0.5)/previewBars.length<=chapterFraction));
  });
  const progress=audiobookProgress(book,state);
  $('#course-percentage').textContent=`${Math.floor(progress)}% complete`;
  const complete=book.chapters.every(chapter=>state.completed[chapter.id]);
  $('#course-completion').classList.toggle('is-complete',complete);
  $('#course-completion').setAttribute('aria-label',complete?'Content complete':'Content incomplete');
  $('#course-progress').setAttribute('aria-valuenow',String(progress));
  $('#course-progress>span').style.width=`${progress}%`;
}
function renderChapter(scroll=false){
  $('#lesson-title').textContent=current().title;
  const blocks=timedChapterTranscript(current());
  transcriptWords=blocks.flatMap(block=>block.paragraphs.flat());
  let wordIndex=0;
  $('#audio-transcript').innerHTML=blocks.map(block=>`<div class="audio-transcript-block"><time>${formatAudioTime(block.seconds)}</time>${block.paragraphs.map(words=>`<p>${words.map(word=>`<button type="button" class="audio-transcript-word" data-transcript-word="${wordIndex++}" aria-label="Play from ${formatAudioTime(word.start)}: ${escape(word.text)}">${escape(word.text)}</button>`).join(' ')}</p>`).join('')}</div>`).join('');
  transcriptElements=[...document.querySelectorAll('.audio-transcript-word')];
  activeTranscriptWord=-2;
  $('#audio-transcript').scrollTop=0;
  drawWaveform($('#audio-waveform-svg'),state.selected);
  updateTranscriptMask();
  hover=null;
  $('#audio-scrub-time').hidden=true;
  document.querySelectorAll('[data-chapter]').forEach(button=>button.setAttribute('aria-current',String(Number(button.dataset.chapter)===state.selected)));
  paint();
  if(scroll)document.querySelector(`[data-chapter="${state.selected}"]`).scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion.matches?'instant':'smooth'});
}
function stop(){
  const wasPlaying=playing;
  clearInterval(timer);playing=false;
  $('#audio-play').classList.remove('is-playing');
  $('#audio-play').classList.toggle('is-filling',wasPlaying&&!reducedMotion.matches);
  $('#audio-play').setAttribute('aria-pressed','false');
  $('#audio-play .audio-play-glyph').innerHTML=icon('play');
  $('#audio-play').setAttribute('aria-label','Play audiobook');
  persist();
}
function seek(seconds,save=true){
  state=seekAudiobook(book,state,seconds);
  lastTick=performance.now();
  paint();
  if(save)persist();
}
function play(){
  if(position()>=current().seconds)seek(0);
  playing=true;lastTick=performance.now();
  $('#audio-play').classList.remove('is-filling');
  $('#audio-play').classList.add('is-playing');
  $('#audio-play').setAttribute('aria-pressed','true');
  $('#audio-play .audio-play-glyph').innerHTML=icon('pause');
  $('#audio-play').setAttribute('aria-label','Pause audiobook');
  timer=setInterval(()=>{
    const now=performance.now(),elapsed=(now-lastTick)/1000*state.speed;
    lastTick=now;
    state=tickAudiobook(book,state,elapsed);
    if(position()>=current().seconds){
      if(state.selected<book.chapters.length-1){state.selected++;state=seekAudiobook(book,state,0);renderChapter(true);}else stop();
    }
    paint();
    if(now-lastSaved>1000){persist();lastSaved=now;}
  },100);
}
let playBounce;
$('#audio-play').addEventListener('click',()=>{
  playBounce?.cancel();
  playing?stop():play();
  if(reducedMotion.matches)return;
  const skin=$('#audio-play .audio-play-skin');
  const d=playing ? .24 : .35;
  playBounce=skin.animate([
    {transform:'scale(1,1)'},
    {transform:`scale(${1+d},${1/(1+d)})`,offset:.3},
    {transform:`scale(${1-d*.45},${1/(1-d*.45)})`,offset:.58},
    {transform:`scale(${1+d*.16},${1/(1+d*.16)})`,offset:.8},
    {transform:'scale(1,1)'},
  ],{duration:800,delay:20,easing:'cubic-bezier(.22,1,.36,1)'});
});
$('#audio-transcript').addEventListener('click',event=>{
  const target=event.target.closest('[data-transcript-word]');
  if(!target)return;
  const word=transcriptWords[Number(target.dataset.transcriptWord)];
  if(!word)return;
  seek(word.start);
  if(!playing)play();
});
$('#audio-back').addEventListener('click',()=>seek(position()-15));
$('#audio-forward').addEventListener('click',()=>seek(position()+30));
let speedOptionsOpen=false;
function syncSpeed(){
  $('#audio-speed').textContent=`${state.speed}×`;
}
function setSpeedOptions(open){
  speedOptionsOpen=open;
  $('#audio-speed').setAttribute('aria-expanded',String(open));
  const menu=$('#audio-speed-options');
  if(open){
    menu.innerHTML=audiobookSpeedChoices(state.speed).map(speed=>{
      const step=audiobookSpeeds.indexOf(speed)-audiobookSpeeds.indexOf(state.speed);
      return `<button type="button" role="menuitem" class="audio-speed-option" data-speed="${speed}" style="--speed-step:${step};--speed-direction:${step<0?1:-1};--speed-delay:${(Math.abs(step)-1)*60}ms">${speed}×</button>`;
    }).join('');
  }
  menu.hidden=!open;
}
function applySpeed(speed){
  if(!audiobookSpeeds.includes(speed))return;
  state.speed=speed;lastTick=performance.now();syncSpeed();persist();setSpeedOptions(false);
}
syncSpeed();
$('#audio-speed').addEventListener('click',()=>setSpeedOptions(!speedOptionsOpen));
$('#audio-speed-options').addEventListener('click',event=>{
  const button=event.target.closest('[data-speed]');if(!button||button.disabled)return;
  applySpeed(Number(button.dataset.speed));$('#audio-speed').focus({preventScroll:true});
});
$('#audio-speed').addEventListener('keydown',event=>{
  if(!['ArrowUp','ArrowDown'].includes(event.key))return;
  event.preventDefault();setSpeedOptions(true);
  const options=$('#audio-speed-options').querySelectorAll('button');
  const candidates=[...options].filter(option=>event.key==='ArrowUp'?Number(option.dataset.speed)<state.speed:Number(option.dataset.speed)>state.speed);
  (event.key==='ArrowUp'?candidates.at(-1)||options[0]:candidates[0]||options[options.length-1]).focus({preventScroll:true});
});
$('.audio-speed-wrap').addEventListener('keydown',event=>{
  if(event.key==='Escape'&&speedOptionsOpen){event.preventDefault();event.stopPropagation();setSpeedOptions(false);$('#audio-speed').focus({preventScroll:true});return;}
  if(!event.target.matches('[data-speed]')||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
  event.preventDefault();
  const options=[...$('#audio-speed-options').querySelectorAll('button:not(:disabled)')];
  const index=options.indexOf(event.target);
  const next=event.key==='Home'?0:event.key==='End'?options.length-1:Math.max(0,Math.min(options.length-1,index+(event.key==='ArrowUp'?-1:1)));
  options[next]?.focus({preventScroll:true});
});
document.addEventListener('pointerdown',event=>{if(speedOptionsOpen&&!event.target.closest('.audio-speed-wrap'))setSpeedOptions(false);});
const wave=$('#audio-waveform');
function fractionAt(event){const bounds=wave.getBoundingClientRect();return Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width));}
function preview(fraction){
  hover=fraction;
  const tooltip=$('#audio-scrub-time');
  tooltip.hidden=false;
  tooltip.textContent=formatAudioTime(fraction*current().seconds);
  tooltip.style.setProperty('--scrub-x',`${fraction*100}%`);
}
wave.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0)return;
  event.preventDefault();dragging=event.pointerId;
  wave.setPointerCapture(event.pointerId);
  const fraction=fractionAt(event);preview(fraction);seek(fraction*current().seconds,false);
});
wave.addEventListener('pointermove',event=>{
  const fraction=fractionAt(event);preview(fraction);
  if(dragging===event.pointerId)seek(fraction*current().seconds,false);else paint();
});
function endDrag(event){
  if(dragging!==event.pointerId)return;
  if(event.type!=='pointercancel')seek(fractionAt(event)*current().seconds);
  if(wave.hasPointerCapture(event.pointerId))wave.releasePointerCapture(event.pointerId);
  dragging=null;persist();
}
wave.addEventListener('pointerup',endDrag);
wave.addEventListener('pointercancel',endDrag);
wave.addEventListener('pointerleave',()=>{if(dragging===null){hover=null;$('#audio-scrub-time').hidden=true;paint();}});
wave.addEventListener('keydown',event=>{
  const seconds={ArrowLeft:position()-5,ArrowDown:position()-5,ArrowRight:position()+5,ArrowUp:position()+5,Home:0,End:current().seconds}[event.key];
  if(seconds===undefined)return;
  event.preventDefault();hover=null;$('#audio-scrub-time').hidden=true;seek(seconds);
});
$('#audio-chapters').addEventListener('click',event=>{
  const button=event.target.closest('[data-chapter]');if(!button)return;
  stop();state.selected=Number(button.dataset.chapter);renderChapter(true);play();persist();
});
let contentsOpen=true;

function setContents(){
  $('.course-contents').classList.toggle('is-open',contentsOpen);
  $('#toggle-course-contents').setAttribute('aria-expanded',String(contentsOpen));
  $('#audio-chapters').inert=!contentsOpen;
}
$('#toggle-course-contents').addEventListener('click',()=>{contentsOpen=!contentsOpen;setContents();});
$('#audio-chapters').addEventListener('wheel',event=>{
  if(event.ctrlKey||Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
  const list=event.currentTarget;if(list.scrollWidth<=list.clientWidth)return;
  event.preventDefault();list.scrollLeft+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?list.clientWidth:1);
},{passive:false});
$('#course-exit').addEventListener('click',()=>{
  stop();let previous;
  try{const ref=new URL(document.referrer);if(ref.origin===location.origin&&ref.pathname!==location.pathname)previous=ref;}catch{}
  const target=previous?.href||'./home.html',leave=()=>previous?history.back():location.assign(target);
  if(window.courseTransitionNavigate)window.courseTransitionNavigate(target,leave);else leave();
});
function updateResumeScrolling(){
  $('#audio-resume-scroll').hidden=transcriptFollowing||$('#audio-transcript-toggle').getAttribute('aria-expanded')!=='true';
}
function pauseTranscriptFollowing(){
  if(!transcriptFollowing)return;
  transcriptFollowing=false;
  const panel=$('#audio-transcript');
  panel.scrollTo({top:panel.scrollTop,behavior:'instant'});
  updateResumeScrolling();
}
$('#audio-transcript').addEventListener('wheel',event=>{
  if(!event.ctrlKey&&event.deltaY!==0)pauseTranscriptFollowing();
},{passive:true});
let transcriptTouchY=null;
$('#audio-transcript').addEventListener('touchstart',event=>{transcriptTouchY=event.touches[0]?.clientY??null;},{passive:true});
$('#audio-transcript').addEventListener('touchmove',event=>{
  if(transcriptTouchY!==null&&Math.abs((event.touches[0]?.clientY??transcriptTouchY)-transcriptTouchY)>4)pauseTranscriptFollowing();
},{passive:true});
$('#audio-transcript').addEventListener('touchend',()=>{transcriptTouchY=null;},{passive:true});
$('#audio-transcript').addEventListener('keydown',event=>{
  const scrollKey=['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key);
  if(scrollKey&&!(event.key===' '&&event.target.closest('button')))pauseTranscriptFollowing();
});
$('#audio-transcript').addEventListener('pointerdown',event=>{
  const panel=event.currentTarget,bounds=panel.getBoundingClientRect();
  if(event.pointerType==='mouse'&&event.target===panel&&event.clientX>=bounds.right-16)pauseTranscriptFollowing();
});
$('#audio-resume-scroll').addEventListener('click',()=>{
  transcriptFollowing=true;updateResumeScrolling();
  $('#audio-transcript').focus({preventScroll:true});
  paintTranscript(true);
});
$('#audio-transcript-toggle').addEventListener('click',()=>{
  const toggle=$('#audio-transcript-toggle'),open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Hide transcript':'Show transcript');
  $('#audio-transcript-tooltip').textContent=toggle.getAttribute('aria-label');
  toggle.innerHTML=transcriptIcon(open);
  $('.audio-transcript-reveal').inert=!open;
  $('.audio-transcript-reveal').setAttribute('aria-hidden',String(!open));
  $('.audiobook-app').classList.toggle('audio-transcript-open',open);
  updateResumeScrolling();
  sizeAudioPlayer();
  if(open)paintTranscript(true);
});
$('.audio-transcript-reveal').addEventListener('transitionend',event=>{
  if(event.propertyName==='height'&&$('#audio-transcript-toggle').getAttribute('aria-expanded')==='true')paintTranscript(true);
});
function sizeAudioPlayer(){
  const stage=$('.course-player-stage'),group=$('.audio-player-group');
  const gap=parseFloat(getComputedStyle(group).rowGap);
  const fixed=$('#lesson-title').getBoundingClientRect().height+$('.audio-bottom-row').getBoundingClientRect().height+gap*3;
  const mobile=matchMedia('(max-width:800px)').matches;
  const controlHeight=$('.audio-playback-controls').getBoundingClientRect().height;
  const playHeight=$('#audio-play').getBoundingClientRect().height;
  const remainingReserve=mobile?$('.audio-remaining-controls').getBoundingClientRect().height+parseFloat(getComputedStyle($('.audio-waveform-row')).rowGap):0;
  const reserve=mobile?controlHeight+remainingReserve+parseFloat(getComputedStyle($('.audio-waveform-row')).rowGap)+80:controlHeight*2-playHeight;
  const open=!mobile&&$('#audio-transcript-toggle').getAttribute('aria-expanded')==='true';
  const minimumTranscript=open?80:0;
  const available=Math.max(reserve+minimumTranscript,stage.clientHeight-fixed);
  const waveformReserve=mobile?reserve+120:Math.max(reserve,200);
  const transcriptHeight=open?Math.max(minimumTranscript,available-waveformReserve):0;
  group.style.minHeight=`${fixed+reserve+minimumTranscript}px`;
  group.style.setProperty('--audio-transcript-height',`${transcriptHeight}px`);
}
function alignTitle(){
  const compact=matchMedia('(max-width:800px)').matches;
  const shell=$('.course-shell'),stage=$('.course-player-stage'),row=$('.audio-waveform-row');
  const brand=$('.course-brand').getBoundingClientRect(),stageBounds=stage.getBoundingClientRect();
  const playWidth=$('#audio-play').getBoundingClientRect().width;
  const controlsWidth=$('.audio-playback-controls').getBoundingClientRect().width;
  const leading=compact?0:40+brand.width+parseFloat(getComputedStyle($('.course-toolbar')).columnGap)*2;
  const playLeft=brand.left+brand.width/2-playWidth/2;
  const speedWidth=$('.audio-speed-wrap').getBoundingClientRect().width;
  const controlClearance=playLeft-stageBounds.left+controlsWidth+speedWidth+16;
  const rightClearance=$('.audio-remaining-controls').getBoundingClientRect().width+24;
  const inset=compact?speedWidth+16:Math.max(leading,controlClearance,rightClearance);
  shell.style.setProperty('--audio-reading-width',`${Math.max(0,Math.min(960,stage.clientWidth-inset*2))}px`);
  const reading=$('#lesson-title').getBoundingClientRect(),rowBounds=row.getBoundingClientRect();
  row.style.setProperty('--audio-play-left',`${playLeft-rowBounds.left}px`);
  row.style.setProperty('--audio-left-track',`${Math.max(0,reading.left-rowBounds.left-8)}px`);
  row.style.setProperty('--audio-right-track',`${Math.max(0,rowBounds.right-reading.right-8)}px`);
  const titleInset=reading.left-$('.course-toolbar').getBoundingClientRect().left-leading;
  shell.style.setProperty('--course-heading-inset',`${Math.max(0,titleInset)}px`);
}
const audioLayoutObserver=new ResizeObserver(()=>{alignTitle();sizeAudioPlayer();alignAuthor();});
audioLayoutObserver.observe($('.course-player-stage'));
audioLayoutObserver.observe($('.audio-bottom-row'));
audioLayoutObserver.observe($('#lesson-title'));
audioLayoutObserver.observe($('.audio-playback-controls'));
audioLayoutObserver.observe($('.audio-speed-wrap'));
audioLayoutObserver.observe($('.course-brand'));
audioLayoutObserver.observe($('.audio-remaining-controls'));
redrawWaveforms();
const waveformResizeObserver=new ResizeObserver(redrawWaveforms);
waveformResizeObserver.observe($('#audio-waveform'));
const transcriptMaskObserver=new ResizeObserver(updateTranscriptMask);
transcriptMaskObserver.observe($('#audio-transcript'));
transcriptMaskObserver.observe($('.audio-transcript-reveal'));
document.querySelectorAll('.audio-chapter-waveform').forEach(svg=>waveformResizeObserver.observe(svg));
renderChapter();setContents();alignTitle();sizeAudioPlayer();
let loadingTimer;
function startLoading(){
  document.body.classList.add('course-is-loading');
  $('.course-layout').setAttribute('aria-busy','true');
  $('.course-player').inert=true;$('#audio-chapters').inert=true;
  clearTimeout(loadingTimer);
  loadingTimer=setTimeout(()=>{
    document.body.classList.remove('course-is-loading');
    $('.course-layout').setAttribute('aria-busy','false');
    $('.course-player').inert=false;$('#audio-chapters').inert=!contentsOpen;
    renderChapter(true);
  },900);
}
startLoading();
window.addEventListener('pageshow',event=>{if(event.persisted)startLoading();});
window.addEventListener('pagehide',()=>{clearTimeout(loadingTimer);stop();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});

const optionsMenu=$('#audio-settings'),resetDialog=$('#audio-reset-dialog');
let resumeAfterResetDialog=false;
optionsMenu.addEventListener('toggle',event=>{
  const open=event.newState==='open';
  $('#course-settings').setAttribute('aria-expanded',String(open));
  if(open){
    const bounds=$('#course-settings').getBoundingClientRect();
    optionsMenu.style.top=`${bounds.bottom+8}px`;
    optionsMenu.style.right=`${document.documentElement.clientWidth-bounds.right}px`;
    $('#audio-reset-progress').focus({preventScroll:true});
  }
});
$('#course-settings').addEventListener('keydown',event=>{
  if(!['ArrowDown','ArrowUp'].includes(event.key))return;
  event.preventDefault();optionsMenu.showPopover();
});
$('#audio-reset-progress').addEventListener('click',()=>{
  optionsMenu.hidePopover();
  resumeAfterResetDialog=playing;
  if(playing)stop();
  resetDialog.returnValue='';
  resetDialog.showModal();
});
$('#audio-reset-close').addEventListener('click',()=>resetDialog.close('cancel'));
resetDialog.addEventListener('close',()=>{
  if(resetDialog.returnValue==='reset'){
    stop();state=resetAudiobookProgress(book,state);transcriptFollowing=true;
    renderChapter(true);syncSpeed();persist();
  }else if(resumeAfterResetDialog)play();
  resumeAfterResetDialog=false;
  $('#course-settings').focus({preventScroll:true});
});

$('#audio-play').addEventListener('animationend',event=>{if(event.animationName==='audio-fill-outward')$('#audio-play').classList.remove('is-filling');});
