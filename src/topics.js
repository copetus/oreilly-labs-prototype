import './global-header.js?v=0.4.92';
import {topicCategories} from './topics-data.js?v=0.4.69';
import {escapeHTML as escape} from './instructions.js?v=0.3.29';
document.querySelector('#topic-categories').innerHTML=topicCategories.map(({label,topics},index)=>`<section aria-labelledby="topic-category-${index}"><h2 id="topic-category-${index}">${escape(label)}</h2><div class="topic-browse-tags">${topics.map(({label,logo,href})=>`<a class="topic-browse-tag" href="${escape(href)}">${logo?`<img src="src/assets/topics/${logo}.svg" alt="" width="24" height="24">`:''}<span>${escape(label)}</span></a>`).join('')}</div></section>`).join('');
