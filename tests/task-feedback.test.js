import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultTaskFeedback, feedbackGradient, playTaskFeedback} from '../src/task-feedback.js';

test('shared lab defaults preserve the full-height wipe, hold and fade timing',()=>{
  let frames,options;
  const element={style:{},animate:(f,o)=>{frames=f;options=o;return 'animation';}};
  assert.equal(playTaskFeedback(element),'animation');
  assert.deepEqual(options,{duration:1400,easing:'linear'});
  assert.equal(frames[0].clipPath,'inset(0 0 100% 0)');
  assert.equal(frames[1].offset,300/1400);
  assert.equal(frames[2].offset,320/1400);
  assert.equal(frames[3].opacity,0);
  assert.match(element.style.background,/#ef5b5b54 0%.*#f58b8b00 76%.*#ffb5b542 100%/);
});

test('custom controls reverse direction and preserve chosen colors and phase timing',()=>{
  const settings={...defaultTaskFeedback,direction:'up',wipeMs:400,holdMs:0,fadeMs:400,startColor:'#ff0000',startOpacity:100,endOpacity:0,middleStop:70,easing:'ease-in'};
  let frames,options;
  playTaskFeedback({style:{},animate:(f,o)=>{frames=f;options=o;}},settings);
  assert.equal(frames[0].clipPath,'inset(100% 0 0 0)');
  assert.equal(frames[1].offset,0.5);
  assert.equal(frames[2].offset,0.5);
  assert.deepEqual(options,{duration:800,easing:'ease-in'});
  assert.match(feedbackGradient(settings),/^linear-gradient\(to top, #ff0000ff 0%, .* 70%, #ffb5b500 100%\)$/);
});
