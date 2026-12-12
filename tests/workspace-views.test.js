import test from 'node:test';
import assert from 'node:assert/strict';
import {searchWorkspaceFiles,changedWorkspaceFiles} from '../src/workspace-views.js';

test('workspace search finds names and file content literally without changing files', () => {
  const files={'model.py':'import tensorflow as tf','README.md':'Guide to the lab','notes.txt':'[a-z] is literal'};
  assert.deepEqual(searchWorkspaceFiles(files,'  README '),['README.md']);
  assert.deepEqual(searchWorkspaceFiles(files,'TENSORFLOW'),['model.py']);
  assert.deepEqual(searchWorkspaceFiles(files,'[a-z]'),['notes.txt']);
  assert.deepEqual(searchWorkspaceFiles(files,''),[]);
  assert.deepEqual(searchWorkspaceFiles(files,'missing'),[]);
  assert.equal(files['model.py'],'import tensorflow as tf');
});

test('source control reports edited and newly created files, and removes restored changes', () => {
  const baseline={'model.py':'original','README.md':'guide'};
  const files={...baseline,'new.txt':''};
  assert.deepEqual(changedWorkspaceFiles(files,baseline),['new.txt']);
  files['model.py']='edited';
  assert.deepEqual(changedWorkspaceFiles(files,baseline),['model.py','new.txt']);
  files['model.py']='original';
  assert.deepEqual(changedWorkspaceFiles(files,baseline),['new.txt']);
});
