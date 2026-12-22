import test from 'node:test';
import assert from 'node:assert/strict';
import {rememberStartedContent,continueLearning} from '../src/learning-history.js';
const fixture=()=>{const values=new Map();return {getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};};
const items=[{id:'tensorflow',href:'./lab-detail.html'},{id:'sandbox-azure',type:'sandboxes',logo:'azure'},{id:'book',type:'book',href:'https://example.com/book'}];
test('continue learning keeps two most recent unique opens and resumes environments directly',()=>{
  const storage=fixture();
  assert.deepEqual(continueLearning(storage,items),[]);
  for(const id of ['book','tensorflow','sandbox-azure','tensorflow'])rememberStartedContent(storage,id);
  const result=continueLearning(storage,items);
  assert.deepEqual(result.map(item=>item.id),['tensorflow','sandbox-azure']);
  assert.equal(result[0].href,'./index.html');
  assert.equal(result[1].href,'./sandbox.html?topic=azure');
  storage.setItem('oreilly-labs-prototype-v2',JSON.stringify({completed:true}));
  assert.deepEqual(continueLearning(storage,items).map(item=>item.id),['sandbox-azure','book']);
});
test('legacy active content migrates without inventing entries, and malformed storage is safe',()=>{
  const storage=fixture();
  storage.setItem('oreilly-active-content',JSON.stringify({kind:'sandbox',topic:'azure'}));
  assert.equal(continueLearning(storage,items)[0].id,'sandbox-azure');
  storage.setItem('oreilly-started-content','["unknown","book","book"]');
  assert.deepEqual(continueLearning(storage,items).map(item=>item.id),['book','sandbox-azure']);
  assert.deepEqual(continueLearning({getItem:()=>'{bad'},items),[]);
  assert.doesNotThrow(()=>rememberStartedContent({getItem:()=>null,setItem:()=>{throw Error();}},'book'));
});
