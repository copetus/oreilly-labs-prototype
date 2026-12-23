import {course} from './course-data.js?v=0.4.121';
import {readCourseState,saveCourseState,watchCourse,courseProgress} from './course-state.js?v=0.4.121';
import {rememberStartedContent} from './learning-history.js?v=0.4.114';
import {rememberActiveContent} from './active-content.js?v=0.4.114';
import {icon,renderIcons,escapeHTML as escape} from './instructions.js?v=0.4.133';
const $=selector=>document.querySelector(selector);
let state=readCourseState(localStorage),playing=false,timer,lastTick=0,lastSaved=0,speed=1;
let position=state.watched[course.lessons[state.selected].id];
document.title=`${course.title} | O’Reilly Interactive`;
$('#course-title').textContent=course.title;
$('#course-lessons').innerHTML=course.lessons.map((lesson,index)=>`<li><button class="course-lesson" type="button" data-lesson="${index}" style="--lesson-reveal-delay:${index*35}ms" aria-current="${index===state.selected}" aria-label="${escape(lesson.title)}"><span class="course-lesson-preview" aria-hidden="true"><img src="${escape(lesson.poster)}" alt="" style="object-fit:${lesson.posterFit}" width="280" height="158"><span>${icon('play')}</span></span><span>${escape(lesson.title)}</span></button></li>`).join('');
renderIcons(document);
rememberStartedContent(localStorage,course.id);
rememberActiveContent(localStorage,'course');
function persist(){saveCourseState(localStorage,state);}
function renderProgress(){
  const percent=courseProgress(state);
  $('#course-percentage').textContent=`${percent}% complete`;
  const complete=course.lessons.every(lesson=>state.watched[lesson.id]>=lesson.seconds);
  $('#course-completion').classList.toggle('is-complete',complete);
  $('#course-completion').setAttribute('aria-label',complete?'Content complete':'Content incomplete');
  $('#course-progress').setAttribute('aria-valuenow',String(percent));
  $('#course-progress>span').style.width=`${percent}%`;
}
function renderSelection(scroll=false){
  const lesson=course.lessons[state.selected];
  $('#lesson-title').textContent=lesson.title;
  $('#course-poster').src=lesson.poster;
  $('#course-poster').alt=lesson.posterAlt;
  $('#course-poster').style.objectFit=lesson.posterFit;
  for(const button of document.querySelectorAll('[data-lesson]'))button.setAttribute('aria-current',String(Number(button.dataset.lesson)===state.selected));
  if(scroll)document.querySelector(`[data-lesson="${state.selected}"]`).scrollIntoView({block:'nearest',inline:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function stop(){
  clearInterval(timer);playing=false;
  $('#course-play').innerHTML=icon('play');
  $('#course-play').setAttribute('aria-label','Play video');
  persist();
}
$('#course-play').addEventListener('click',()=>{
  if(playing){stop();return;}
  if(position>=course.lessons[state.selected].seconds)position=0;
  playing=true;lastTick=performance.now();lastSaved=lastTick;
  $('#course-play').innerHTML=icon('pause');
  $('#course-play').setAttribute('aria-label','Pause video');
  timer=setInterval(()=>{
    const now=performance.now(),elapsed=(now-lastTick)/1000*speed;lastTick=now;
    position=Math.min(course.lessons[state.selected].seconds,position+elapsed);
    state=watchCourse(state,elapsed);
    renderProgress();
    if(now-lastSaved>=1000){persist();lastSaved=now;}
    if(position>=course.lessons[state.selected].seconds)stop();
  },250);
});
$('#course-lessons').addEventListener('click',event=>{
  const button=event.target.closest('[data-lesson]');if(!button)return;
  stop();state.selected=Number(button.dataset.lesson);
  position=state.watched[course.lessons[state.selected].id];
  renderSelection(true);persist();
});
$('#toggle-course-contents').addEventListener('click',()=>{
  const hidden=$('#toggle-course-contents').getAttribute('aria-expanded')==='true';
  $('.course-contents').classList.toggle('is-open',!hidden);
  $('#course-contents-reveal').inert=hidden;
  $('#course-contents-reveal').setAttribute('aria-hidden',String(hidden));
  $('#toggle-course-contents').setAttribute('aria-expanded',String(!hidden));
});
$('#course-exit').addEventListener('click',()=>{
  stop();
  // A direct visit has no source screen; return to the course details.
  let hasSource=false,source;
  try{
    source=new URL(document.referrer);
    hasSource=source.origin===location.origin&&source.pathname!==location.pathname&&history.length>1;
  }catch{}
  const target=hasSource?source.href:new URL('./course-detail.html',location.href).href;
  const leave=()=>hasSource?history.back():location.assign(target);
  if(window.courseTransitionNavigate)window.courseTransitionNavigate(target,leave);
  else leave();
});
$('#course-speed').addEventListener('change',event=>{speed=Number(event.target.value);});
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop();});
renderSelection();renderProgress();persist();

// Establish the closed layout before the initial tray reveal.
requestAnimationFrame(()=>requestAnimationFrame(()=>$('.course-contents').classList.add('is-open')));

$('.course-contents').addEventListener('wheel',event=>{
  const strip=$('#course-lessons');
  if(event.ctrlKey||$('#toggle-course-contents').getAttribute('aria-expanded')!=='true'||Math.abs(event.deltaX)>=Math.abs(event.deltaY)||strip.scrollWidth<=strip.clientWidth)return;
  const unit=event.deltaMode===1?16:event.deltaMode===2?strip.clientWidth:1;
  event.preventDefault();
  strip.scrollBy({left:event.deltaY*unit,behavior:'instant'});
},{passive:false});

let courseLoadingTimer;
function startCourseLoading(){
  clearTimeout(courseLoadingTimer);
  document.body.classList.add('course-is-loading');
  $('.course-layout').setAttribute('aria-busy','true');
  $('.course-player').inert=true;
  $('#course-lessons').inert=true;
  $('#course-lessons').scrollLeft=0;
  courseLoadingTimer=setTimeout(()=>{
    document.body.classList.remove('course-is-loading');
    $('.course-layout').setAttribute('aria-busy','false');
    $('.course-player').inert=false;
    $('#course-lessons').inert=false;
    renderSelection(true);
  },900);
}
startCourseLoading();
window.addEventListener('pageshow',event=>{if(event.persisted)startCourseLoading();});
window.addEventListener('pagehide',()=>clearTimeout(courseLoadingTimer));

// Always size the video for the expanded tray, even while that tray is collapsed.
function sizeCourseVideo(){
  const stage=$('.course-player-stage').getBoundingClientRect();
  const revealed=$('#course-contents-reveal').getBoundingClientRect().height;
  const fullTray=$('#course-lessons').getBoundingClientRect().height;
  const group=$('.course-video-group');
  group.style.setProperty('--course-video-height-budget',`${Math.max(0,stage.height+revealed-fullTray)}px`);
  const leading=parseFloat(getComputedStyle($('.course-player')).paddingLeft);
  const inset=group.getBoundingClientRect().left-$('.course-toolbar').getBoundingClientRect().left-leading;
  $('.course-shell').style.setProperty('--course-heading-inset',`${Math.max(0,inset)}px`);
}
const courseVideoSizing=new ResizeObserver(sizeCourseVideo);
for(const element of document.querySelectorAll('.course-player-stage,#course-lessons'))courseVideoSizing.observe(element);
sizeCourseVideo();
