import {catalogItems} from './catalog-data.js?v=0.4.189';
import {recommendedContent} from './recommended-content.js?v=0.4.249';

const sampleTypes=['book','course','audiobook','labs','sandboxes'];
const templates={
  book:['The practical guide','Explore the foundations, common patterns, and worked examples in a practical reference.'],
  audiobook:['An audiobook introduction','Listen to the core ideas, practical examples, and approaches in an audio introduction.'],
  course:['From fundamentals to practice','Follow a video course with demonstrations and a guided project.'],
  labs:['A guided exercise','Apply the concepts in a focused, hands-on exercise and review the results.'],
  sandboxes:['Practice sandbox','Explore a prepared workspace and experiment at your own pace.'],
};
const bucket=type=>type==='cloud'?'labs':type;
export function contentForTopic(topic){
  const label=topic.label.toLocaleLowerCase();
  const escapedLabel=label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const mentionsTopic=new RegExp(`(^|[^a-z0-9])${escapedLabel}($|[^a-z0-9])`,'i');
  const matches=[...catalogItems,...recommendedContent].filter(item=>
    item.topics?.includes(topic.id)||item.badge?.toLocaleLowerCase()===label||
    mentionsTopic.test(`${item.title} ${item.description||''}`)
  );
  const samples=[];
  const addSample=type=>{
    const index=samples.filter(item=>item.type===type).length;
    const [title,description]=templates[type];
    samples.push({id:`topic-example-${topic.id}-${type}-${index}`,type,sample:true,badge:topic.label,
      ...(type==='course'?{duration:index?'1h 24m':'2h 16m'}:{}),
      ...(['book','audiobook'].includes(type)?{author:index?'Jordan Lee':'Alex Morgan',authorImage:`src/assets/authors/sample-author-${index?1:2}.jpg`}:{}),
      ...(type==='audiobook'?{href:`./audiobook-detail.html?topic=${encodeURIComponent(topic.id)}${index?'&sample=1':''}`} :{}),
      ...(type==='labs'&&topic.logo?{logo:topic.logo}:{}),
      title:`${topic.label}: ${title}${index?' — Next steps':''}`,description:`${description} Focus on ${topic.label}.`});
  };
  for(const type of sampleTypes)if(!matches.some(item=>bucket(item.type)===type))addSample(type);
  let nextType=0;
  while(matches.length+samples.length<8)addSample(sampleTypes[nextType++%sampleTypes.length]);
  const queues=new Map();
  for(const item of [...matches,...samples]){
    const type=bucket(item.type);
    if(!queues.has(type))queues.set(type,[]);
    queues.get(type).push(item);
  }
  const order=[...sampleTypes,...[...queues.keys()].filter(type=>!sampleTypes.includes(type))];
  const cards=[];
  while([...queues.values()].some(items=>items.length)){
    for(const type of order){const item=queues.get(type)?.shift();if(item)cards.push(item);}
  }
  return cards;
}

// Cloud labs use the same Labs filter as the other interactive exercises.
export function filterTopicContent(items,selectedTypes){
  const selected=new Set(selectedTypes);
  return items.filter(item=>selected.has(item.type==='cloud'?'labs':item.type));
}
