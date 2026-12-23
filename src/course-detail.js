import {readCourseState,completedCourseLessonIds,courseStorageKey} from './course-state.js?v=0.4.185';
import './global-header.js?v=0.4.92';
import {course} from './course-data.js?v=0.4.121';
import {recommendedContent} from './recommended-content.js?v=0.4.129';
import {renderIcons,escapeHTML,icon} from './instructions.js?v=0.4.114';
import {bindDetailMotion} from './page-motion.js?v=0.4.132';
const detail=recommendedContent.find(item=>item.id===course.id);
document.title=`${course.title} | O’Reilly Interactive`;
document.querySelector('#lab-detail-title').textContent=course.title;
document.querySelector('#course-detail-duration').textContent=detail.duration;
function renderCourseContents(){
  const completed=new Set(completedCourseLessonIds(readCourseState(localStorage)));
  document.querySelector('#course-detail-contents').innerHTML=course.lessons.map(lesson=>{
    const complete=completed.has(lesson.id);
    return `<li class="lab-detail-step${complete?' is-complete':''}"><span role="img" aria-label="${complete?'Lesson complete':'Lesson incomplete'}">${icon('step-check')}</span><span>${escapeHTML(lesson.title)}</span></li>`;
  }).join('');
}
renderCourseContents();
window.addEventListener('pageshow',renderCourseContents);
window.addEventListener('storage',event=>{if(event.key===null||event.key===courseStorageKey)renderCourseContents();});
renderIcons(document);
bindDetailMotion();
