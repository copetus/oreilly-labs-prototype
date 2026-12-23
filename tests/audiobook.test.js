import test from 'node:test';
import assert from 'node:assert/strict';
import {getAudiobook,waveformHeights} from '../src/audiobook-data.js';
import {restoreAudiobookState,seekAudiobook,tickAudiobook,audiobookProgress,readAudiobookState,saveAudiobookState,formatAudioTime} from '../src/audiobook-state.js';
const book=getAudiobook();
test('waveforms cover each chapter deterministically without depending on a recording',()=>{
  const heights=waveformHeights(0);
  assert.equal(heights.length,160);
  assert.ok(heights.every(height=>height>=8&&height<=192));
  assert.deepEqual(heights,waveformHeights(0));
  assert.notDeepEqual(heights,waveformHeights(1));
});
test('seeking clamps to chapter bounds without counting skipped audio as listened',()=>{
  const state=restoreAudiobookState(book,null);
  assert.equal(seekAudiobook(book,state,999999).positions[book.chapters[0].id],book.chapters[0].seconds);
  assert.equal(seekAudiobook(book,state,-50).positions[book.chapters[0].id],0);
  assert.equal(seekAudiobook(book,state,800).watched[book.chapters[0].id],0);
  assert.equal(state.positions[book.chapters[0].id],0);
});
test('playback tracks elapsed audio, respects chapter boundaries, and survives resume',()=>{
  let state=seekAudiobook(book,restoreAudiobookState(book,null),book.chapters[0].seconds-2);
  state=tickAudiobook(book,state,10);
  assert.equal(state.positions[book.chapters[0].id],book.chapters[0].seconds);
  assert.equal(state.watched[book.chapters[0].id],2);
  const values=new Map(),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};
  state.speed=1.25;saveAudiobookState(storage,book,state);
  assert.deepEqual(readAudiobookState(storage,book),state);
  assert.equal(readAudiobookState({getItem:()=>'{bad'},book).selected,0);
  assert.doesNotThrow(()=>saveAudiobookState({setItem:()=>{throw Error();}},book,state));
});
test('audiobook routes select topic metadata safely and time formatting supports long chapters',()=>{
  assert.equal(getAudiobook('python').title,'Python: An audiobook introduction');
  assert.equal(getAudiobook('python',1).id,'topic-example-python-audiobook-1');
  assert.equal(getAudiobook('unknown').id,book.id);
  assert.equal(formatAudioTime(3661),'1:01:01');
  assert.equal(formatAudioTime(65),'1:05');
  assert.equal(formatAudioTime(NaN),'0:00');
});

 test('transcript blocks have ordered chapter-relative timestamps and paragraph groups',async()=>{
  const {chapterTranscript}=await import('../src/audiobook-data.js');
  const book=getAudiobook('python');
  for(const chapter of book.chapters){
    const blocks=chapterTranscript(chapter);
    assert.equal(blocks[0].seconds,0);
    blocks.forEach((block,index)=>{
      assert.ok(block.seconds<chapter.seconds);
      if(index)assert.ok(block.seconds>blocks[index-1].seconds);
      assert.ok(block.paragraphs.length>=2);
      assert.ok(block.paragraphs.every(text=>typeof text==='string'&&text.length>0));
    });
  }
});

test('transcript word timing preserves paragraphs and covers the chapter without overlapping active words',async()=>{
  const {chapterTranscript,timedChapterTranscript}=await import('../src/audiobook-data.js');
  for(const chapter of book.chapters){
    const original=chapterTranscript(chapter),blocks=timedChapterTranscript(chapter);
    const words=blocks.flatMap(block=>block.paragraphs.flat());
    assert.equal(words[0].start,0);
    assert.equal(words.at(-1).end,chapter.seconds);
    blocks.forEach((block,index)=>block.paragraphs.forEach((paragraph,p)=>assert.equal(paragraph.map(word=>word.text).join(' '),original[index].paragraphs[p])));
    words.forEach((word,index)=>{
      assert.ok(word.end>word.start);
      if(index)assert.equal(word.start,words[index-1].end);
      const elapsed=(word.start+word.end)/2;
      assert.ok(elapsed>=word.start&&elapsed<word.end);
      if(index)assert.ok(words[index-1].end<=elapsed);
      if(index+1<words.length)assert.ok(words[index+1].start>elapsed);
      assert.ok(word.end-word.start>=.06&&word.end-word.start<=2);
    });
  }
});

test('playback speeds stay within the fixed five choices for every selection',async()=>{
  const {audiobookSpeedChoices,audiobookSpeeds}=await import('../src/audiobook-state.js');
  const expected=[.5,.75,1,1.25,1.75];
  assert.deepEqual(audiobookSpeeds,expected);
  for(const speed of expected){
    const choices=audiobookSpeedChoices(speed);
    assert.equal(choices.length,4);
    assert.deepEqual([...choices,speed].sort((a,b)=>a-b),expected);
    assert.equal(restoreAudiobookState(book,{speed}).speed,speed);
  }
  for(const speed of [Infinity,-1,.25,1.5,3.094,16])assert.equal(restoreAudiobookState(book,{speed}).speed,1);
});

test('narration timing varies with phrase rhythm, word length, and punctuation at about 200 wpm',async()=>{
  const {timedChapterTranscript}=await import('../src/audiobook-data.js');
  const chapter=book.chapters[0],blocks=timedChapterTranscript(chapter);
  const words=blocks.flatMap(block=>block.paragraphs.flat());
  const durations=words.map(word=>word.end-word.start);
  assert.ok(words.length/chapter.seconds*60>=195&&words.length/chapter.seconds*60<=210);
  assert.ok(Math.max(...durations)>Math.min(...durations)*4);
  const ending=words.filter(word=>/[.!?]$/.test(word.text));
  const short=words.filter(word=>/^[A-Za-z]{1,3}$/.test(word.text));
  const average=items=>items.reduce((sum,word)=>sum+word.end-word.start,0)/items.length;
  assert.ok(average(ending)>average(short)*2);
  assert.deepEqual(blocks,timedChapterTranscript(chapter));
});

test('chapter completion persists after reaching the end by playback or seeking',()=>{
  const first=book.chapters[0],second=book.chapters[1];
  const initial=restoreAudiobookState(book,null);
  assert.equal(initial.completed[first.id],false);
  assert.equal(seekAudiobook(book,initial,first.seconds/2).completed[first.id],false);
  const completed=seekAudiobook(book,initial,first.seconds);
  assert.equal(completed.completed[first.id],true);
  assert.equal(completed.completed[second.id],false);
  const rewound=seekAudiobook(book,completed,0);
  assert.equal(restoreAudiobookState(book,JSON.parse(JSON.stringify(rewound))).completed[first.id],true);
  const nearEnd=seekAudiobook(book,initial,first.seconds-1);
  assert.equal(tickAudiobook(book,nearEnd,1).completed[first.id],true);
  assert.equal(restoreAudiobookState(book,{positions:{[first.id]:first.seconds}}).completed[first.id],true);
});


test('overall audiobook progress reflects chapter navigation, completion, and fractional playback',()=>{
  const total=book.chapters.reduce((sum,chapter)=>sum+chapter.seconds,0);
  const first=book.chapters[0];
  let state=tickAudiobook(book,restoreAudiobookState(book,null),1);
  assert.equal(audiobookProgress(book,state),100/total);
  state=seekAudiobook(book,state,first.seconds/2);
  assert.equal(audiobookProgress(book,state),100*(first.seconds/2)/total);
  state=seekAudiobook(book,state,0);
  assert.equal(audiobookProgress(book,state),100*(first.seconds/2)/total);
  state=restoreAudiobookState(book,JSON.parse(JSON.stringify(state)));
  assert.equal(audiobookProgress(book,state),100*(first.seconds/2)/total);
  for(let index=0;index<book.chapters.length;index++){
    state.selected=index;
    state=seekAudiobook(book,state,book.chapters[index].seconds);
  }
  assert.equal(audiobookProgress(book,state),100);
  const legacy=restoreAudiobookState(book,{completed:{[first.id]:true},positions:{[first.id]:0}});
  assert.equal(audiobookProgress(book,legacy),100*first.seconds/total);
});


test('resetting an audiobook clears every chapter and preserves playback speed',async()=>{
  const {resetAudiobookProgress}=await import('../src/audiobook-state.js');
  let state=restoreAudiobookState(book,{speed:1.25,selected:3});
  state=seekAudiobook(book,state,book.chapters[3].seconds);
  state.selected=1;state=tickAudiobook(book,state,30);
  const reset=resetAudiobookProgress(book,state);
  assert.equal(reset.selected,0);
  assert.equal(reset.speed,1.25);
  assert.equal(audiobookProgress(book,reset),0);
  for(const chapter of book.chapters){
    assert.equal(reset.positions[chapter.id],0);
    assert.equal(reset.watched[chapter.id],0);
    assert.equal(reset.furthest[chapter.id],0);
    assert.equal(reset.completed[chapter.id],false);
  }
  assert.ok(audiobookProgress(book,state)>0);
});
