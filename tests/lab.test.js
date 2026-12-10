import test from 'node:test';
import assert from 'node:assert/strict';
import {initialFiles, inspectModel, execute} from '../src/lab.js';
test('starter model validates with sixteen trainable parameters',()=>{const result=inspectModel(initialFiles['explore.py']);assert.equal(result.ok,true);assert.match(result.output,/Total params: 16/);});
test('changing the hidden layer or activation produces corrective feedback',()=>{for(const code of [initialFiles['explore.py'].replace('Dense(3','Dense(4'),initialFiles['explore.py'].replace("'sigmoid'","'relu'")])assert.equal(inspectModel(code).ok,false);});
test('commands operate on edited files and report missing files',()=>{assert.equal(execute('cat notes.txt',{'notes.txt':'hello'}).output,'hello');assert.match(execute('python missing.py',initialFiles).output,/No such file/);assert.equal(execute('python explore.py',initialFiles).ok,true);assert.equal(execute('clear',initialFiles).clear,true);assert.match(execute('rm -rf /',initialFiles).output,/unavailable/);});
