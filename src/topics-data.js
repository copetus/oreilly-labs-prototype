import {catalogTopics,featuredTopics} from './catalog-data.js?v=0.4.27';
const labels=new Map([...featuredTopics,...catalogTopics,['flask','Flask'],['claude','Claude'],['openai','OpenAI']]);
const logos=new Set([...featuredTopics.map(([id])=>id),'flask','claude','openai']);
const keywordTopics=new Set(['flask','claude','openai']);
const cloudTopics=new Set(['azure','kubernetes','machine-learning','tensorflow','neural-networks']);
const groups=[
  ['AI and machine learning',['claude','machine-learning','neural-networks','openai','scikit-learn','tensorflow']],
  ['Cloud and infrastructure',['azure','containers','docker','kubernetes']],
  ['Data and mathematics',['csv','data-processing','linear-algebra','mongodb','sql','statistics']],
  ['Programming and development',['dotnet','algorithms','csharp','flask','go','java','python','regular-expressions','scala','swift']],
  ['Testing and tools',['git','pytest','testing']],
];
export const topicCategories=groups.sort(([a],[b])=>a.localeCompare(b)).map(([label,ids])=>({label,topics:ids.map(id=>({
  id,label:labels.get(id),logo:logos.has(id)?id:null,
  href:`./listing.html?type=${cloudTopics.has(id)?'cloud':'labs'}&${keywordTopics.has(id)?`keyword=${encodeURIComponent(labels.get(id))}`:`topic=${id}`}`,
})).sort((a,b)=>a.label.localeCompare(b.label))}));
