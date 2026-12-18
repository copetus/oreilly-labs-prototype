import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogItems,featuredTopics,queryCatalog} from '../src/catalog-data.js';

test('catalog combines content type, topic OR selection and keyword filters',()=>{
  const results=queryCatalog(catalogItems,{type:'cloud',topics:['azure','kubernetes'],keyword:'IDENTITY'});
  assert.ok(results.total>0);
  assert.ok(results.items.every(item=>item.type==='cloud'&&item.topics.includes('azure')&&`${item.title} ${item.description}`.toLowerCase().includes('identity')));
  assert.equal(queryCatalog(catalogItems,{type:'cloud',topics:['python']}).total,3);
  assert.equal(queryCatalog(catalogItems,{type:'cloud',keyword:'TensorFlow'}).items[0].href,'./lab-detail.html');
});
test('sorting and pagination clamp stale pages and count only matching local results',()=>{
  const pages=Array.from({length:3},(_,index)=>queryCatalog(catalogItems,{page:index+1,sort:'title-asc'}));
  assert.equal(pages[0].total,13);
  const last=queryCatalog(catalogItems,{page:999,sort:'title-asc'});
  assert.deepEqual([last.page,last.start,last.end],[3,13,13]);
  const items=pages.flatMap(result=>result.items);
  assert.equal(new Set(items.map(item=>item.id)).size,13);
  const titles=items.map(item=>item.title);
  assert.deepEqual(titles,[...titles].sort((a,b)=>a.localeCompare(b)));
  const empty=queryCatalog(catalogItems,{keyword:'no-matching-content',page:999});
  assert.deepEqual([empty.total,empty.start,empty.end,empty.page],[0,0,0,1]);
});

test('every featured topic has distinct, descriptive cards and its matching logo in every content type',()=>{
  assert.equal(new Set(catalogItems.map(item=>item.id)).size,catalogItems.length);
  assert.equal(new Set(catalogItems.map(item=>item.title)).size,catalogItems.length);
  for (const [topic,label] of featuredTopics) {
    for (const type of ['cloud','labs','sandboxes']) {
      const {items,total}=queryCatalog(catalogItems,{type,topics:[topic]});
      assert.equal(total,topic==='python'?(type==='labs'?4:type==='cloud'?3:1):(type==='labs'?5:type==='cloud'?2:1),`${topic} ${type}`);
      assert.ok(items.every(item=>item.logo===topic&&item.badge===label&&item.description.length>50));
    }
  }
});

test('the catalog has exactly 48 content units across all content types',()=>{
  assert.equal(catalogItems.length,48);
  for (const [type,count] of [['labs',29],['cloud',13],['sandboxes',6]]) {
    const pages=Array.from({length:Math.ceil(count/6)},(_,index)=>queryCatalog(catalogItems,{type,page:index+1}));
    assert.ok(pages.every(result=>result.total===count&&result.items.length>0&&result.items.length<=6));
    assert.equal(new Set(pages.flatMap(result=>result.items.map(item=>item.id))).size,count);
  }
});
