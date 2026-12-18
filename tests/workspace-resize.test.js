import test from 'node:test';
import assert from 'node:assert/strict';
import {workspaceSplit, bindWorkspaceResize} from '../src/workspace-resize.js';

test('workspace height limits resist overshoot while keeping short panes usable', () => {
  assert.deepEqual(workspaceSplit(624, 400), {available:600, minimum:120, value:400, visual:400});
  const low = workspaceSplit(624, -200, true), high = workspaceSplit(624, 900, true);
  assert.equal(low.value, 120);
  assert.ok(low.visual > 96 && low.visual < 120);
  assert.equal(high.value, 480);
  assert.ok(high.visual > 480 && high.visual < 504);
  const short = workspaceSplit(224, 0, true);
  assert.equal(short.minimum, 60);
  assert.ok(short.visual > 0);
  assert.equal(workspaceSplit(24, 0).visual, 0);
  assert.equal(workspaceSplit(632, 400, false, 32).available, 600);
});

test('workspace divider captures drag, rebounds, resizes proportionally and restores after maximizing', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const originalObserver = globalThis.ResizeObserver;
  let observe;
  globalThis.ResizeObserver = class { constructor(callback) { observe = callback; } observe() {} };
  try {
    let height = 624, share = 2 / 3, captured;
    const handlers = {}, attributes = {}, classes = new Set();
    const separator = {hidden:false, addEventListener:(event, fn) => {handlers[event] = fn;}, setAttribute:(key, value) => {attributes[key] = value;}, setPointerCapture:id => {captured = id;}};
    const workspace = {get offsetHeight(){return height;}, querySelector:selector => selector === '.status-bar' ? {offsetHeight:24} : ({getBoundingClientRect:() => ({height:(height - 24) * share})}), getBoundingClientRect:() => ({height, top:88}), style:{setProperty:(_, value) => {share = Number(value);}}, classList:{add:value => classes.add(value), remove:value => classes.delete(value), contains:value => classes.has(value)}};
    const sync = bindWorkspaceResize(workspace, separator);
    const event = {button:0, pointerId:5, clientY:514, preventDefault(){}};
    handlers.pointerdown(event);
    assert.equal(captured, 5);
    handlers.pointermove(event);
    assert.equal(share, 2 / 3);
    handlers.pointermove({...event, pointerId:6, clientY:900});
    assert.equal(share, 2 / 3);
    handlers.pointermove({...event, clientY:900});
    assert.ok(share > .8 && share < .84);
    assert.equal(attributes['aria-valuenow'], '80');
    handlers.pointerup();
    assert.equal(share, .8);
    assert.ok(classes.has('is-split-rebounding'));
    handlers.lostpointercapture();
    t.mock.timers.tick(220);
    assert.equal(classes.size, 0);
    height = 1024; observe();
    assert.equal(share, .8);
    handlers.keydown({key:'Home', preventDefault(){}});
    assert.equal(share, .12);
    handlers.keydown({key:'ArrowDown', preventDefault(){}});
    assert.equal(share, .128);
    classes.add('terminal-expanded'); sync();
    assert.equal(separator.hidden, true);
    handlers.keydown({key:'End', preventDefault(){}});
    assert.equal(share, .128);
    classes.delete('terminal-expanded'); sync();
    assert.equal(separator.hidden, false);
    assert.equal(share, .128);
    handlers.pointerdown({...event, clientY:240});
    handlers.pointermove({...event, clientY:-100});
    assert.ok(share < .12);
    handlers.pointercancel();
    assert.equal(share, .12);
  } finally {globalThis.ResizeObserver = originalObserver;}
});
