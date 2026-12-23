import test from 'node:test';
import assert from 'node:assert/strict';
import {course} from '../src/course-data.js';
import {restoreCourseState,watchCourse,courseProgress,readCourseState,saveCourseState,courseStorageKey,completedCourseLessonIds} from '../src/course-state.js';
import {continueLearning,rememberStartedContent} from '../src/learning-history.js';
import {activeContent} from '../src/active-content.js';
const storage=()=>{const map=new Map();return {getItem:key=>map.get(key),setItem:(key,value)=>map.set(key,value)};};
test('course selection does not complete lessons; watched time is bounded and survives resume',()=>{
  let state=restoreCourseState(null);
  state=watchCourse(state,22.5);
  assert.equal(courseProgress(state),6);
  state.selected=2;
  assert.equal(courseProgress(state),6);
  state=watchCourse(state,1000);
  assert.equal(state.watched[course.lessons[2].id],45);
  assert.equal(courseProgress(state),18);
  const saved=storage();saveCourseState(saved,state);
  assert.deepEqual(readCourseState(saved),state);
  assert.equal(JSON.parse(saved.getItem(courseStorageKey)).completed,false);
});
test('completed courses leave Continue learning and the active-course link is a fixed local route',()=>{
  const saved=storage();let state=restoreCourseState(null);
  for(let index=0;index<course.lessons.length;index++){state.selected=index;state=watchCourse(state,45);}
  saveCourseState(saved,state);rememberStartedContent(saved,course.id);
  assert.equal(courseProgress(state),100);
  assert.equal(JSON.parse(saved.getItem(courseStorageKey)).completed,true);
  assert.deepEqual(continueLearning(saved,[{id:course.id,href:'./course.html'}]),[]);
  assert.equal(activeContent('course').href,'./course.html');
});
test('invalid course state and unavailable storage recover without trusting saved completion flags',()=>{
  const state=restoreCourseState({selected:200,watched:{introduction:-3,keras:Infinity,training:'45'},completed:true});
  assert.equal(state.selected,0);assert.equal(courseProgress(state),0);
  assert.equal(courseProgress(readCourseState({getItem:()=>'{bad'})),0);
  assert.doesNotThrow(()=>saveCourseState({setItem:()=>{throw Error();}},state));
});

test('lesson completion indicators require the full lesson duration rather than selection or saved flags',()=>{
  const state=restoreCourseState({selected:2,completed:true,watched:{introduction:45,'neural-networks':44.9,keras:0}});
  assert.deepEqual(completedCourseLessonIds(state),['introduction']);
  assert.deepEqual(completedCourseLessonIds(null),[]);
});
