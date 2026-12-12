import test from 'node:test';
import assert from 'node:assert/strict';
import {createTerminalStore} from '../src/terminal-tabs.js';

test('new terminals append and select independently while preserving previous terminal state', () => {
  const store = createTerminalStore();
  const first = store.active;
  first.history.push('ls'); first.historyIndex = 1; first.draft = 'python'; first.scroll = 42;
  const second = store.add();
  assert.deepEqual(store.tabs.map(tab => tab.label), ['Terminal', 'Terminal 2']);
  assert.equal(store.active, second);
  assert.deepEqual(second.history, []);
  assert.equal(second.draft, '');
  second.history.push('pwd');
  store.select(1);
  assert.equal(store.active, first);
  assert.deepEqual(first.history, ['ls']);
  assert.equal(first.historyIndex, 1);
  assert.equal(first.draft, 'python');
  assert.equal(first.scroll, 42);
  store.add();
  assert.equal(store.active.id, 3);
  assert.equal(store.tabs[1], second);
  store.select(999);
  assert.equal(store.active.id, 3);
});
