import test from 'node:test';
import assert from 'node:assert/strict';
import {contentForTopic,filterTopicContent} from '../src/topic-content.js';
import {topicSections} from '../src/topics-data.js';

test('each topic has a scrollable selection with unique related sample cards where needed',()=>{
  for(const category of topicSections.flatMap(section=>section.categories)){
    for(const topic of category.topics){
      const cards=contentForTopic(topic);
      assert.ok(cards.length>=8,topic.label);
      const types=new Set(cards.map(card=>card.type==='cloud'?'labs':card.type));
      for(const type of ['book','course','audiobook','labs','sandboxes'])assert.ok(types.has(type),`${topic.label}: ${type}`);
      assert.equal(new Set(cards.map(card=>card.id)).size,cards.length,topic.label);
      for(const card of cards.filter(card=>card.sample)){
        assert.equal(card.badge,topic.label);
        assert.ok(card.title.startsWith(topic.label+':'));
        if(card.type==='audiobook'){
          const url=new URL(card.href,'https://example.test');
          assert.equal(url.pathname,'/audiobook-detail.html');
          assert.equal(url.searchParams.get('topic'),topic.id);
        }else assert.equal(card.href,undefined);
      }
    }
  }
});
test('real catalog matches are retained and short topic names do not match inside other words',()=>{
  const python=contentForTopic({id:'python',label:'Python'});
  assert.ok(python.some(card=>card.id==='python-csv-summary-labs'||card.title==='Summarize Sales Data from a CSV'));
  const go=contentForTopic({id:'go',label:'Go'});
  assert.ok(go.filter(card=>!card.sample).every(card=>card.topics?.includes('go')||/(^|[^a-z0-9])go($|[^a-z0-9])/i.test(card.title+' '+card.description)));
  assert.doesNotThrow(()=>contentForTopic({id:'cpp',label:'C++'}));
});

test('sample metadata follows homepage format rules for durations, authors, and technology logos',()=>{
  const topic={id:'flask',label:'Flask',logo:'flask'};
  const cards=contentForTopic(topic);
  for(const card of cards.filter(card=>card.sample)){
    if(card.type==='course')assert.match(card.duration,/\dh \d+m/);
    if(card.type==='book'){
      assert.ok(card.author);
      assert.match(card.authorImage,/src\/assets\/authors\/sample-author-[12]\.jpg$/);
    }
    if(card.type==='labs')assert.equal(card.logo,'flask');
  }
  assert.ok(contentForTopic({id:'api-design',label:'API design'}).filter(card=>card.type==='labs').every(card=>!card.logo));
});

test('content-type selections combine types and include cloud exercises under Labs',()=>{
  const items=[{id:'b',type:'book'},{id:'a',type:'audiobook'},{id:'c',type:'course'},{id:'l',type:'labs'},{id:'cl',type:'cloud'},{id:'s',type:'sandboxes'},{id:'e',type:'event'}];
  assert.deepEqual(filterTopicContent(items,['labs','audiobook']).map(item=>item.id),['a','l','cl']);
  assert.deepEqual(filterTopicContent(items,[]),[]);
  assert.deepEqual(filterTopicContent(items,['book','audiobook','course','labs','sandboxes','event']),items);
  assert.deepEqual(filterTopicContent(items,['event']).map(item=>item.id),['e']);
  assert.equal(items.length,7);
});
