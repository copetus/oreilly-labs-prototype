import test from 'node:test';
import assert from 'node:assert/strict';
import {contentCard} from '../src/content-card.js';
import {recommendedContent} from '../src/recommended-content.js';
test('recommendations include four distinct verified formats and use independent playlist identities',()=>{
  assert.deepEqual(new Set(recommendedContent.map(item=>item.type)),new Set(['course','event','book','audiobook']));
  assert.equal(new Set(recommendedContent.map(item=>item.id)).size,4);
  assert.equal(recommendedContent.find(item=>item.type==='course').duration,'7h 19m');
  assert.equal(recommendedContent.find(item=>item.type==='course').href,'./course-detail.html');
  assert.equal(recommendedContent.find(item=>item.type==='audiobook').href,'./audiobook-detail.html');
  for(const item of recommendedContent){assert.equal(new URL(item.sourceHref||item.href).hostname,'www.oreilly.com');assert.ok(item.title);}
  assert.notEqual(recommendedContent.find(item=>item.type==='book').cover,recommendedContent.find(item=>item.type==='audiobook').cover);
});
test('modality cards escape metadata and only render supported optional fields',()=>{
  const html=contentCard({id:'a"b',type:'book',title:'<Title>',author:'A & B',href:'https://example.com/?a=1&b=2'});
  assert.ok(html.includes('&lt;Title&gt;'));
  assert.ok(html.includes('A &amp; B'));
  assert.ok(html.includes('data-playlist="a&quot;b"'));
  assert.ok(!html.includes('class="content-cover"'));
  assert.throws(()=>contentCard({type:'unknown'}));
});

test('only audiobook covers receive the shared Volume 2 marker',()=>{
  const item={id:'covered',title:'Covered title',href:'./audiobook-detail.html',cover:'cover.jpg'};
  assert.ok(contentCard({...item,type:'audiobook'}).includes('class="audiobook-cover-icon"'));
  assert.ok(!contentCard({...item,type:'book'}).includes('class="audiobook-cover-icon"'));
  assert.ok(!contentCard({...item,type:'audiobook',cover:null}).includes('class="audiobook-cover-icon"'));
});
