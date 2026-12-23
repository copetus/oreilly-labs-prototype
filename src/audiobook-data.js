import {getTopicSelection} from './topics-data.js?v=0.4.190';
const chapterTitles=['Foundations','Working with data','Models and tradeoffs','Designing for change','Reliability in practice','Scaling systems','Putting the ideas to work','Next steps'];
export function getAudiobook(topicId,sampleIndex=0){
  const topic=getTopicSelection(topicId)?.topic;
  const title=topic?`${topic.label}: An audiobook introduction${sampleIndex?' — Next steps':''}`:'Designing Data-Intensive Applications';
  return {
    id:topic?`topic-example-${topic.id}-audiobook-${sampleIndex}`:'audio-designing-data-intensive',
    title,author:topic?(sampleIndex?'Jordan Lee':'Alex Morgan'):'Martin Kleppmann',
    authorImage:`src/assets/authors/sample-author-${topic&&sampleIndex?1:2}.jpg`,
    authorHref:topic?`./author.html?topic=${encodeURIComponent(topic.id)}${sampleIndex?'&sample=1':''}`:'./author.html',
    cover:topic?null:'src/assets/covers/designing-data-intensive-applications-audio.webp',
    book:topic?null:{title:'Designing Data-Intensive Applications',author:'Martin Kleppmann',cover:'src/assets/covers/designing-data-intensive-applications.webp',href:'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/'},
    chapters:chapterTitles.map((title,index)=>({id:`chapter-${index+1}`,title:`Part ${index+1}. ${title}`,seconds:[1440,1680,1560,1800,1620,1740,1500,1260][index]})),
  };
}
// Illustrative, deterministic waveform geometry; no licensed recording is bundled.
export function waveformHeights(chapterIndex,count=160){
  // Match the selected preview: 100% variation, 28% smoothing, 32% fullness.
  const samples=Array.from({length:160},(_,index)=>{
    const texture=Math.abs(Math.sin((index+1)*12.9898+(chapterIndex+1)*78.233));
    const envelope=.4+.6*Math.abs(Math.sin(index/160*Math.PI*2.4+chapterIndex));
    return .06+texture*envelope*.86;
  });
  const radius=Math.round(.28*12);
  return Array.from({length:count},(_,index)=>{
    const center=Math.min(159,Math.floor(index/count*160));
    let sum=0,weight=0;
    for(let i=Math.max(0,center-radius);i<=Math.min(159,center+radius);i++){
      const w=radius+1-Math.abs(i-center);
      sum+=samples[i]*w;weight+=w;
    }
    return 200*Math.max(.04,Math.min(.96,.32+(sum/weight-.45)));
  });
}

// Original prototype text, not a transcript of the published recording.
export function chapterTranscript(chapter){
  const paragraphs=[
    ['Start with a clear question. What are we trying to understand, and what would a useful answer let us do? Keeping that question in view helps us connect each new idea to a practical goal.', 'In this chapter, we build the explanation one step at a time. First we establish the vocabulary, then we work through a small example and consider how the same approach applies in a larger system.'],
    ['A useful model leaves out some details so that we can focus on the relationship that matters. Before relying on it, identify its assumptions and the conditions in which those assumptions hold.', 'Consider a simple workflow: receive an input, make a decision, and return a result. At each step, ask what information is available and what another part of the system needs to know.'],
    ['Now follow the example through a change. A choice that works well for a small amount of information may behave differently as the workload grows or the requirements become more demanding.', 'Instead of looking for one answer that fits every situation, compare the tradeoffs. Describe what becomes easier, what becomes harder, and what you would measure before making the decision.'],
    ['Make the important boundaries explicit. Clear responsibilities help us reason about the whole system without needing to keep every implementation detail in mind at once.', 'Return to the original question and explain the design in plain language. If the explanation depends on an unstated assumption, bring that assumption into the discussion.'],
    ['Testing an idea means checking more than the expected outcome. Try a smaller input, a missing value, or a change in the order of operations, and observe which parts of the explanation still hold.', 'These observations help distinguish the essential behavior from a detail of the example. Keep a short record of the conditions you tried and the result you expected.'],
    ['To close, choose one practical application of the ideas from this chapter. State the goal, outline the approach, and identify the first piece of evidence you would use to evaluate it.', 'You can revisit the example before moving on. In the next section, we will build on these foundations and explore how the same reasoning carries into a new set of decisions.'],
  ];
  // Repeat the sample passage at roughly 200 words/minute rather than
  // stretching a few paragraphs over the entire simulated chapter.
  const groups=[];
  let totalSeconds=0;
  while(totalSeconds<chapter.seconds){
    const text=paragraphs[groups.length%paragraphs.length];
    groups.push({start:totalSeconds,paragraphs:text});
    totalSeconds+=text.reduce((count,paragraph)=>count+(paragraph.match(/\S+/g)||[]).length,0)/(200/60);
  }
  return groups.map(group=>({seconds:Math.floor(group.start*chapter.seconds/totalSeconds),paragraphs:group.paragraphs}));
}

export function timedChapterTranscript(chapter){
  const blocks=chapterTranscript(chapter);
  return blocks.map((block,index)=>{
    let wordIndex=0;
    const weighted=block.paragraphs.map(paragraph=>{
      const words=paragraph.match(/\S+/g)||[];
      return words.map((text,position)=>{
        const length=text.replace(/[^a-z]/gi,'').length;
        const spoken=length<=3?.55:length<=6?.85:Math.min(1.55,1.1+(length-6)*.035);
        const rhythm=.9+.18*Math.sin(wordIndex*.23+index*.7);
        const articulation=.94+.06*Math.cos(wordIndex*1.7);
        const punctuation=/[.!?]["')]*$/.test(text)?1.5:/[;:]["')]*$/.test(text)?.9:/[,]["')]*$/.test(text)?.65:0;
        const paragraphPause=position===words.length-1?1.25:0;
        wordIndex++;
        return {text,weight:spoken*rhythm*articulation+punctuation+paragraphPause};
      });
    });
    const totalWeight=weighted.flat().reduce((sum,word)=>sum+word.weight,0);
    const end=blocks[index+1]?.seconds??chapter.seconds;
    const count=weighted.flat().length;
    let cursor=block.seconds,seen=0;
    return {...block,paragraphs:weighted.map(words=>words.map(word=>{
      const start=cursor;
      seen++;
      cursor=seen===count?end:cursor+(end-block.seconds)*word.weight/totalWeight;
      return {text:word.text,start,end:cursor};
    }))};
  });
}
