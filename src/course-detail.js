import {readCourseState,completedCourseLessonIds,courseStorageKey} from './course-state.js?v=0.4.185';
import './global-header.js?v=0.4.92';
import {course} from './course-data.js?v=0.4.121';
import {courseDetailMetadata} from './course-detail-data.js?v=0.4.303';
import {catalogItems} from './catalog-data.js?v=0.4.189';
import {catalogCard,bindCardPlaylists} from './catalog-components.js?v=0.4.269';
import {recommendedContent} from './recommended-content.js?v=0.4.129';
import {renderIcons,escapeHTML,icon} from './instructions.js?v=0.4.114';
import {bindDetailMotion} from './page-motion.js?v=0.4.132';
const detail=recommendedContent.find(item=>item.id===course.id);
document.title=`${course.title} | O’Reilly Interactive`;
document.querySelector('#lab-detail-title').textContent=course.title;
document.querySelector('#course-detail-duration').textContent=detail.duration;
const metadata=courseDetailMetadata[course.id];
document.querySelector('#course-detail-difficulty').textContent=metadata.difficulty;
document.querySelector('#course-detail-learners').textContent=new Intl.NumberFormat('en-US').format(metadata.learnerCount);
document.querySelector('#course-detail-author-bio').textContent=metadata.authorBio;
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
const relatedCards=document.querySelector('#course-related-cards');
relatedCards.innerHTML=metadata.relatedContentIds
  .map(id=>catalogItems.find(item=>item.id===id))
  .filter(item=>item&&item.id!==course.id)
  .map(catalogCard).join('');
bindCardPlaylists(relatedCards);
renderIcons(document);
bindDetailMotion();
