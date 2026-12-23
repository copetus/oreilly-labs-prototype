import {course} from './course-data.js?v=0.4.121';
export const courseStorageKey='oreilly-course-deep-learning';
export function restoreCourseState(saved){
  const selected=Number.isInteger(saved?.selected)&&saved.selected>=0&&saved.selected<course.lessons.length?saved.selected:0;
  const watched=Object.fromEntries(course.lessons.map(lesson=>{
    const value=saved?.watched?.[lesson.id];
    return [lesson.id,typeof value==='number'&&Number.isFinite(value)?Math.max(0,Math.min(lesson.seconds,value)):0];
  }));
  return {selected,watched};
}
export function courseProgress(state){
  const safe=restoreCourseState(state);
  return Math.floor(100*course.lessons.reduce((sum,lesson)=>sum+safe.watched[lesson.id],0)/course.lessons.reduce((sum,lesson)=>sum+lesson.seconds,0));
}
export function watchCourse(state,seconds){
  const next=restoreCourseState(state),lesson=course.lessons[next.selected];
  const elapsed=Number.isFinite(seconds)?Math.max(0,seconds):0;
  next.watched[lesson.id]=Math.min(lesson.seconds,next.watched[lesson.id]+elapsed);
  return next;
}
export function readCourseState(storage){
  try{return restoreCourseState(JSON.parse(storage.getItem(courseStorageKey)));}catch{return restoreCourseState(null);}
}
export function saveCourseState(storage,state){
  const safe=restoreCourseState(state),progress=courseProgress(safe);
  const completed=course.lessons.every(lesson=>safe.watched[lesson.id]===lesson.seconds);
  try{storage.setItem(courseStorageKey,JSON.stringify({...safe,progress,completed}));}catch{}
}

export function completedCourseLessonIds(state){
  const safe=restoreCourseState(state);
  return course.lessons.filter(lesson=>safe.watched[lesson.id]>=lesson.seconds).map(lesson=>lesson.id);
}
