import test from 'node:test';
import assert from 'node:assert/strict';
import {getLabDetail,labDetails,labTopicHref} from '../src/lab-detail-data.js';
test('related card URLs resolve to their own detail content without launching the TensorFlow environment',()=>{
  for(const id of ['python-csv-summary','python-pytest-validation']) {
    const detail=getLabDetail(id);
    assert.equal(new URL(detail.href,'http://localhost').searchParams.get('lab'),id);
    assert.equal(detail.id,id);
    assert.equal(detail.steps.length,3);
    assert.equal(detail.overview.length,2);
    assert.equal(detail.topics.length,3);
    assert.equal(detail.topics[0],'Python');
    assert.ok(!detail.startHref);
    assert.ok(Object.keys(labDetails).filter(other=>other!==id).length>=2);
  }
  assert.equal(getLabDetail('tensorflow').startHref,'./index.html');
  assert.equal(getLabDetail('unknown').id,'tensorflow');
});

import {catalogItems,catalogTopics,queryCatalog} from '../src/catalog-data.js';
test('every detail topic links to its content type and a matching catalog topic filter',()=>{
  for(const id of Object.keys(labDetails)){
    const detail=getLabDetail(id);
    for(const topic of detail.topics){
      const params=new URL(labTopicHref(detail,topic),'http://localhost').searchParams;
      assert.equal(params.get('type'),detail.type);
      assert.equal(params.has('keyword'),false);
      assert.ok(catalogTopics.some(([id])=>id===params.get('topic')));
      assert.ok(queryCatalog(catalogItems,{type:params.get('type'),topics:params.getAll('topic')}).items.some(item=>item.id===detail.id));
    }
  }
});
