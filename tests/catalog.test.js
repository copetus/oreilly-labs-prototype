import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogItems,featuredTopics,queryCatalog} from '../src/catalog-data.js';

test('catalog combines content type, topic OR selection and keyword filters',()=>{
  const results=queryCatalog(catalogItems,{type:'cloud',topics:['azure','kubernetes'],keyword:'IDENTITY'});
  assert.ok(results.total>0);
  assert.ok(results.items.every(item=>item.type==='cloud'&&item.topics.includes('azure')&&`${item.title} ${item.description}`.toLowerCase().includes('identity')));
  assert.equal(queryCatalog(catalogItems,{type:'cloud',topics:['python']}).total,10);
  assert.equal(queryCatalog(catalogItems,{type:'cloud',keyword:'TensorFlow'}).items[0].href,'./lab-detail.html');
});
test('sorting and pagination clamp stale pages and count only matching local results',()=>{
  const pages=Array.from({length:4},(_,index)=>queryCatalog(catalogItems,{page:index+1,sort:'title-asc'}));
  assert.equal(pages[0].total,60);
  const last=queryCatalog(catalogItems,{page:999,sort:'title-asc'});
  assert.deepEqual([last.page,last.start,last.end],[4,46,60]);
  const items=pages.flatMap(result=>result.items);
  assert.equal(new Set(items.map(item=>item.id)).size,60);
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
      assert.equal(total,type==='sandboxes'?1:10,`${topic} ${type}`);
      assert.ok(items.every(item=>item.logo===topic&&item.badge===label&&item.description.length>50));
    }
  }
});

test('catalog pagination covers all labs, cloud labs, and programming sandboxes',()=>{
  assert.equal(catalogItems.length,164);
  for (const [type,count] of [['labs',60],['cloud',60],['sandboxes',44]]) {
    const pageSize=15;
    const pages=Array.from({length:Math.ceil(count/pageSize)},(_,index)=>queryCatalog(catalogItems,{type,page:index+1}));
    assert.ok(pages.every((result,index)=>result.total===count&&result.items.length===Math.min(pageSize,count-index*pageSize)));
    assert.equal(pages.length,type==='sandboxes'?3:4);
    assert.equal(new Set(pages.flatMap(result=>result.items.map(item=>item.id))).size,count);
  }
});
