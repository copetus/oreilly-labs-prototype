import test from 'node:test';
import assert from 'node:assert/strict';
import {createSession, startSession, transitionSession, formatTime, sessionStatus, resetSavedLab} from '../src/session.js';

test('connecting and disconnected do not consume session time',()=>{
  for(const state of ['connecting','disconnected']) {
    const session=createSession({state,remaining:60});
    assert.deepEqual(transitionSession(session,'tick',10),session);
  }
});
test('connection and reconnection preserve remaining time',()=>{
  let session=createSession({remaining:60});
  session=transitionSession(session,'connected');
  session=transitionSession(session,'tick',5);
  session=transitionSession(session,'disconnect');
  session=transitionSession(session,'connect');
  session=transitionSession(session,'connected');
  assert.deepEqual(session,{state:'connected',remaining:55});
});
test('zero time expires the session and prevents network events from reviving it',()=>{
  const session=transitionSession(createSession({state:'connected',remaining:1}),'tick');
  assert.deepEqual(session,{state:'expired',remaining:0});
  assert.deepEqual(transitionSession(session,'connected'),session);
  assert.equal(createSession({state:'connected',remaining:0}).state,'expired');
});
test('all four badges have the correct state label and full-strength error semantics',()=>{
  assert.equal(formatTime(3540),'59:00');
  for(const [state,label] of Object.entries({connecting:'Connecting...',connected:'10:00',disconnected:'Disconnected',expired:'Session Expired'})) {
    const html=sessionStatus(createSession({state}));
    assert.ok(html.includes(label));
    assert.ok(!html.includes('disabled'));
  }
});


test('every reload starts a full ten-minute session regardless of saved time',()=>{
  const expired=transitionSession(createSession({state:'connected',remaining:1}),'tick');
  const reloaded=startSession({savedRemaining:expired.remaining});
  assert.deepEqual(reloaded,{state:'connecting',remaining:600});
  assert.deepEqual(transitionSession(reloaded,'connected'),{state:'connected',remaining:600});
  assert.equal(startSession({savedRemaining:128}).remaining,600);
  for(const savedRemaining of [undefined,null,-1,0,.5,'0',NaN,1,128,599,600,3540]) {
    assert.equal(startSession({savedRemaining}).remaining,600);
  }
});

test('intentional expiry fixtures take precedence over renewed saved time',()=>{
  assert.deepEqual(startSession({state:'expired',savedRemaining:100}),{state:'expired',remaining:0});
  assert.deepEqual(startSession({state:'connected',savedRemaining:0,requestedSeconds:0}),{state:'expired',remaining:0});
  const short=startSession({state:'connected',savedRemaining:0,requestedSeconds:1});
  assert.equal(transitionSession(short,'tick').state,'expired');
  assert.equal(startSession({savedRemaining:100,requestedSeconds:3540}).remaining,600);
});


test('new sessions last ten minutes and legacy timers cannot exceed that limit',()=>{
  assert.equal(createSession().remaining,600);
  assert.equal(startSession().remaining,600);
  assert.equal(startSession({savedRemaining:3540}).remaining,600);
  assert.equal(startSession({requestedSeconds:3540}).remaining,600);
  assert.equal(formatTime(startSession().remaining),'10:00');
});

test('restart clears current and legacy lab work without deleting unrelated browser data',()=>{
  const values=new Map([['oreilly-labs-prototype-v2','saved files and progress'],['oreilly-labs-prototype-v1','legacy progress'],['lab-feedback','keep this']]);
  const href=resetSavedLab({removeItem:key=>values.delete(key)},'https://example.com/lab/?v=0.3.29&status=expired&seconds=0#lesson');
  assert.deepEqual([...values],[['lab-feedback','keep this']]);
  assert.equal(href,'https://example.com/lab/?v=0.3.29#lesson');
  const badge=sessionStatus(startSession());
  assert.match(badge,/aria-label="Restart lab"/);
  assert.equal(startSession().remaining,600);
});
