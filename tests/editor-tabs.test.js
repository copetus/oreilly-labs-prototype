import test from 'node:test';
import assert from 'node:assert/strict';
import {createEditorTabs} from '../src/editor-tabs.js';

test('closing viewers preserves files and reopening appends without duplicates', () => {
  const files = {'a.py':'edited content', 'b.md':'notes', 'c.txt':'text'};
  const tabs = createEditorTabs(files, {active:'b.md'});
  assert.equal(tabs.close('b.md'), 'c.txt');
  assert.equal(files['b.md'], 'notes');
  assert.deepEqual(tabs.openFiles, ['a.py', 'c.txt']);
  tabs.open('b.md'); tabs.open('b.md');
  assert.deepEqual(tabs.openFiles, ['a.py', 'c.txt', 'b.md']);
  tabs.close('a.py');
  assert.equal(tabs.active, 'b.md');
  tabs.close('b.md'); tabs.close('c.txt');
  assert.equal(tabs.active, null);
  assert.deepEqual(tabs.openFiles, []);
  assert.equal(files['a.py'], 'edited content');
  assert.equal(tabs.open('a.py'), 'a.py');
  files['new.py'] = '';
  assert.equal(tabs.open('new.py'), 'new.py');
  assert.equal(tabs.open('missing.py'), 'new.py');
});

test('saved open tabs restore in order, remove stale duplicates and preserve an empty editor', () => {
  const files = {'a.py':'', 'b.md':''};
  const tabs = createEditorTabs(files, {openFiles:['b.md','missing','b.md','a.py'],active:'b.md'});
  assert.deepEqual(tabs.openFiles, ['b.md','a.py']);
  assert.equal(tabs.active, 'b.md');
  const empty = createEditorTabs(files, {openFiles:[], active:'a.py'});
  assert.equal(empty.active, null);
  const restored = createEditorTabs(files, JSON.parse(JSON.stringify({openFiles:empty.openFiles,active:empty.active})));
  assert.deepEqual(restored.openFiles, []);
  assert.equal(restored.active, null);
  assert.equal(createEditorTabs(files, {openFiles:['b.md'],active:'missing'}).active, 'b.md');
});
