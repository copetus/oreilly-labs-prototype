import test from 'node:test';
import assert from 'node:assert/strict';
import {topicCategories,topicSections,groupTopicsByLetter,getTopicSelection} from '../src/topics-data.js';
import {catalogTopics,featuredTopics} from '../src/catalog-data.js';
test('topic browsing covers technical and professional subjects with unique alphabetical topics',()=>{
  const labels=topicCategories.map(category=>category.label);
  assert.equal(topicSections[0].label,'Technical topics');
  assert.equal(labels[0],'Programming and development');
  assert.ok(topicCategories.flatMap(category=>category.topics).length>=400);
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

test('focused alphabet groups preserve every topic and place punctuation-led labels under their letter',()=>{
  for(const category of topicCategories){
    const groups=groupTopicsByLetter(category.topics);
    assert.deepEqual(groups.map(group=>group.letter),groups.map(group=>group.letter).sort());
    assert.deepEqual(groups.flatMap(group=>group.topics).map(topic=>topic.id).sort(),category.topics.map(topic=>topic.id).sort());
  }
  const programming=groupTopicsByLetter(topicCategories[0].topics);
  assert.ok(programming.find(group=>group.letter==='N').topics.some(topic=>topic.label==='.Net'));
});

test('expanded topics belong to one meaningful subtopic, retained inside each alphabet group',()=>{
  for(const category of topicCategories){
    assert.ok(category.subtopics.length>=5);
    const ids=category.subtopics.flatMap(group=>group.topics.map(topic=>topic.id));
    assert.equal(new Set(ids).size,category.topics.length);
    for(const group of groupTopicsByLetter(category.topics)){
      assert.deepEqual(group.subtopics.flatMap(subtopic=>subtopic.topics).map(topic=>topic.id).sort(),group.topics.map(topic=>topic.id).sort());
      for(const subtopic of group.subtopics){
        assert.ok(subtopic.label);
        assert.ok(subtopic.topics.every(topic=>topic.subtopic===subtopic.label));
      }
    }
  }
});

test('homepage topic deep links resolve the right category and canonical topic',()=>{
  for(const id of [...featuredTopics.map(([id])=>id),'flask','claude','openai']){
    const selected=getTopicSelection(id);
    assert.equal(selected.topic.id,id);
    assert.ok(topicCategories[selected.categoryIndex].topics.includes(selected.topic));
  }
  assert.equal(getTopicSelection('azure').categoryIndex,2);
  assert.equal(getTopicSelection('claude').categoryIndex,1);
  assert.equal(getTopicSelection('python').categoryIndex,0);
  assert.equal(getTopicSelection(null),null);
  assert.equal(getTopicSelection('unknown-topic'),null);
});
