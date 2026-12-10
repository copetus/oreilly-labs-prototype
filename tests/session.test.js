import test from 'node:test';
import assert from 'node:assert/strict';
import {createSession, transitionSession, formatTime, sessionStatus} from '../src/session.js';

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
  for(const [state,label] of Object.entries({connecting:'Connecting...',connected:'59:00',disconnected:'Disconnected',expired:'Session Expired'})) {
    const html=sessionStatus(createSession({state}));
    assert.ok(html.includes(label));
    assert.ok(!html.includes('disabled'));
  }
});
