import test from 'node:test';
import assert from 'node:assert/strict';
import {topicContentCard} from '../src/topic-content-card.js';
const sample={id:'sample',sample:true,badge:'API design',title:'Practical API design',description:'A guided introduction.'};
test('sample books and courses display the same metadata structure as homepage cards',()=>{
  const book=topicContentCard({...sample,type:'book',author:'Alex & Morgan',authorImage:'src/assets/authors/sample-author-2.jpg'});
  assert.ok(book.includes('content-author-avatar'));
  assert.ok(book.includes('By <span class="content-author-name">Alex &amp; Morgan</span>'));
  const course=topicContentCard({...sample,type:'course',duration:'2h 16m'});
  assert.ok(course.includes('content-card-metadata"><span>2h 16m</span>'));
  assert.ok(!course.includes('>Video course<'));
});
test('lab metadata uses only an available technology logo, without a Lab fallback',()=>{
  const without=topicContentCard({...sample,type:'labs'});
  assert.ok(without.includes('content-card-metadata"></div>'));
  assert.ok(!without.includes('class="topic-logo"'));
  assert.ok(!without.includes('>Lab<'));
  const withLogo=topicContentCard({...sample,type:'labs',logo:'flask'});
  assert.ok(withLogo.includes('src/assets/topics/flask.svg'));
  assert.ok(!withLogo.includes('>Lab<'));
});

test('every sample format includes one lower-right playlist action with its stable item identity',()=>{
  for(const type of ['book','course','audiobook','labs','sandboxes']){
    const html=topicContentCard({...sample,type});
    assert.equal((html.match(/data-playlist=/g)||[]).length,1);
    assert.ok(html.includes('data-playlist="sample"'));
    assert.ok(html.includes('aria-label="Add to playlist: Practical API design"'));
    assert.ok(html.includes('aria-controls="playlist-dialog"'));
  }
});

test('sandbox samples group their name and format label in the footer beside the playlist action',()=>{
  const html=topicContentCard({...sample,type:'sandboxes'});
  assert.ok(html.includes('<div class="sandbox-card-details"><h2>API design</h2><span>Sandbox</span></div>'));
  assert.equal((html.match(/<h2>/g)||[]).length,1);
  assert.ok(html.includes('data-playlist="sample"'));
});

test('sample audiobook cards link to their viewer and retain author and playlist metadata',()=>{
  const html=topicContentCard({...sample,type:'audiobook',author:'Alex Morgan',authorImage:'src/assets/authors/sample-author-2.jpg',href:'./audiobook-detail.html?topic=api-design'});
  assert.ok(html.includes('<a href="./audiobook-detail.html?topic=api-design">'));
  assert.ok(html.includes('content-author-avatar'));
  assert.ok(html.includes('data-playlist="sample"'));
});

test('sample audiobook covers use the same audio marker while book samples do not',()=>{
  assert.ok(topicContentCard({...sample,type:'audiobook'}).includes('class="audiobook-cover-icon"'));
  assert.ok(!topicContentCard({...sample,type:'book'}).includes('class="audiobook-cover-icon"'));
});
