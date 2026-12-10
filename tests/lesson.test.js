import test from 'node:test';
import assert from 'node:assert/strict';
import {initialFiles,execute} from '../src/lab.js';
import {lessonSteps,restoreProgress,recordCommand,invalidateModelProgress,isStepComplete,isLabComplete} from '../src/lesson.js';

test('every lesson step completes through two or three executable blocks with matching terminal output',()=>{
  let progress=restoreProgress();
  for(const [index,step] of lessonSteps.entries()) {
    const commands=step.blocks.filter(block=>block.type==='command').map(block=>block.command);
    assert.ok(commands.length>=2 && commands.length<=3);
    assert.deepEqual(commands,step.required);
    assert.equal(isStepComplete(progress,index),false);
    for(const command of commands) {
      const result=execute(command,initialFiles);
      assert.equal(result.ok,true,command);
      assert.ok(result.output.length>0,command);
      progress=recordCommand(progress,index,command,result.ok);
    }
    assert.equal(isStepComplete(progress,index),true);
  }
  assert.equal(isLabComplete(progress),true);
});

test('repeat, unrelated, failed and out-of-step commands do not bypass requirements',()=>{
  let progress=restoreProgress();
  for(let i=0;i<3;i++) progress=recordCommand(progress,0,'ls',true);
  progress=recordCommand(progress,0,'help',true);
  progress=recordCommand(progress,0,'python explore.py',true);
  progress=recordCommand(progress,0,'cat README.md',false);
  assert.deepEqual(progress,[['ls'],[],[]]);
  assert.equal(isStepComplete(progress,0),false);
  progress=recordCommand(progress,0,'python3 --version',true);
  progress=recordCommand(progress,0,'cat README.md',true);
  assert.equal(isStepComplete(progress,0),true);
  assert.equal(isLabComplete(progress),false);
});

test('model failures and file edits revoke validation while retaining unrelated task progress',()=>{
  let progress=lessonSteps.map(step=>[...step.required]);
  const broken={...initialFiles,'explore.py':initialFiles['explore.py'].replace('Dense(3','Dense(4')};
  const result=execute('python explore.py',broken);
  progress=recordCommand(progress,1,'python explore.py',result.ok);
  assert.equal(result.ok,false);
  assert.equal(isStepComplete(progress,1),false);
  assert.equal(isStepComplete(progress,0),true);
  assert.equal(isStepComplete(progress,2),true);
  progress=recordCommand(progress,1,'python explore.py',execute('python explore.py',initialFiles).ok);
  assert.equal(isLabComplete(progress),true);
  assert.equal(isLabComplete(invalidateModelProgress(progress)),false);
});

test('progress survives serialization and ignores malformed or unrelated saved tasks',()=>{
  const complete=lessonSteps.map(step=>[...step.required]);
  assert.equal(isLabComplete(restoreProgress(JSON.parse(JSON.stringify(complete)))),true);
  assert.deepEqual(restoreProgress([['ls','rm -rf /','ls'],42,'python explore.py']),[['ls'],[],[]]);
});

test('inline command fixtures return the expected version and parameter counts without interpreting arbitrary code',()=>{
  assert.equal(execute('python --version',initialFiles).output,'Python 3.11.8');
  assert.equal(execute('python -c "import tensorflow as tf; print(tf.__version__)"',initialFiles).output,'2.15.0');
  for(const [expression,output] of [['3 * 3 + 3','12'],['3 * 1 + 1','4'],['12 + 4','16']]) {
    assert.equal(execute(`python -c "print(${expression})"`,initialFiles).output,output);
  }
  assert.equal(execute('python -c "print(1 + 1)"',initialFiles).ok,false);
  assert.equal(execute('cat missing.txt',initialFiles).ok,false);
});
