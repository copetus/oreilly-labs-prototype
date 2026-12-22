import test from 'node:test';
import assert from 'node:assert/strict';
import {activeContent,rememberActiveContent,readActiveContent} from '../src/active-content.js';
test('return widget restores the latest environment with its dedicated route and logo',()=>{
  const values=new Map(),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};
  assert.equal(readActiveContent(storage),null);
  rememberActiveContent(storage,'sandbox','azure');
  assert.equal(readActiveContent(storage).href,'./sandbox.html?topic=azure');
  assert.equal(readActiveContent(storage).logo,'azure');
  rememberActiveContent(storage,'lab');
  assert.equal(readActiveContent(storage).href,'./index.html');
  assert.equal(readActiveContent(storage).logo,'python');
});
test('unrecognized or unavailable saved content cannot create an external return link',()=>{
  assert.equal(activeContent('sandbox','https://example.com'),null);
  assert.equal(readActiveContent({getItem:()=>'{bad json'}),null);
  assert.equal(readActiveContent({getItem:()=>JSON.stringify({kind:'other',href:'https://example.com'})}),null);
  assert.doesNotThrow(()=>rememberActiveContent({setItem:()=>{throw Error('Unavailable');}},'lab'));
});
