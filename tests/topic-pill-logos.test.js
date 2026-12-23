import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {topicPillLogos} from '../src/topic-pill-logos.js';
import {topicCategories} from '../src/topics-data.js';

test('downloaded pill logos resolve to existing topics and self-contained local SVG assets',()=>{
  const topics=new Map(topicCategories.flatMap(category=>category.topics).map(topic=>[topic.id,topic]));
  assert.ok(Object.keys(topicPillLogos).length>=80);
  for(const [id,path] of Object.entries(topicPillLogos)){
    assert.ok(topics.has(id),id);
    assert.ok(path.startsWith('src/assets/topic-pills/'));
    const svg=readFileSync(new URL('../'+path,import.meta.url),'utf8');
    assert.match(svg,/<svg\b/);
    assert.doesNotMatch(svg,/<(?:script|foreignObject)\b/i);
    assert.doesNotMatch(svg,/\b(?:href|src)\s*=\s*["'](?:https?:|data:)/i);
  }
  const sources=JSON.parse(readFileSync(new URL('../src/assets/topic-pills/sources.json',import.meta.url),'utf8'));
  assert.equal(sources.logos.length,Object.keys(topicPillLogos).length);
});
test('brand logos cover the relevant categories without changing content-card topic metadata',()=>{
  for(const label of ['Programming and development','AI and machine learning','Cloud and infrastructure','Data and mathematics','Security','Testing and tools','Design and product']){
    const category=topicCategories.find(category=>category.label===label);
    assert.ok(category.topics.some(topic=>topicPillLogos[topic.id]),label);
  }
  for(const id of ['csharp','c-plus-plus','java','tensorflow','docker','postgresql','figma']){
    const topic=topicCategories.flatMap(category=>category.topics).find(topic=>topic.id===id);
    assert.equal(topic.logo,null,id);
    assert.ok(topicPillLogos[id]);
  }
  assert.equal(topicPillLogos['csharp'],'src/assets/topic-pills/csharp.svg');
  assert.equal(topicPillLogos['c-plus-plus'],'src/assets/topic-pills/c-plus-plus.svg');
});
