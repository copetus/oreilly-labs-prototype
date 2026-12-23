import test from 'node:test';
import assert from 'node:assert/strict';
import {topicCategories,topicSections} from '../src/topics-data.js';
import {catalogTopics,featuredTopics} from '../src/catalog-data.js';
test('topic browsing covers technical and professional subjects with unique alphabetical topics',()=>{
  const labels=topicCategories.map(category=>category.label);
  assert.equal(topicSections[0].label,'Technical topics');
  assert.equal(labels[0],'Programming and development');
  assert.ok(topicCategories.flatMap(category=>category.topics).length>=150);
  const topics=topicCategories.flatMap(category=>category.topics),ids=topics.map(topic=>topic.id);
  assert.equal(new Set(ids).size,ids.length);
  for(const id of new Set([...catalogTopics,...featuredTopics,['flask'],['claude'],['openai']].map(([id])=>id)))assert.ok(ids.includes(id));
  for(const {topics} of topicCategories)assert.deepEqual(topics.map(topic=>topic.label),topics.map(topic=>topic.label).sort((a,b)=>a.localeCompare(b)));
});
test('topic links use catalog filters or keyword search and logos are limited to existing assets',()=>{
  const knownLogos=new Set(['azure','python','kubernetes','scala','swift','dotnet','flask','claude','openai']);
  for(const topic of topicCategories.flatMap(category=>category.topics)){
    const url=new URL(topic.href,'https://example.test/');
    assert.equal(url.pathname,'/listing.html');
    assert.ok(url.searchParams.has('topic')||url.searchParams.has('keyword'));
    assert.ok(topic.logo===null||knownLogos.has(topic.logo));
  }
});
