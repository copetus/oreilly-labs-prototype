import {catalogTopics,featuredTopics} from './catalog-data.js?v=0.4.27';
const existing=new Map([...featuredTopics,...catalogTopics,['flask','Flask'],['claude','Claude'],['openai','OpenAI']]);
const idsByLabel=new Map([...existing].map(([id,label])=>[label.toLowerCase(),id]));
const logos=new Set([...featuredTopics.map(([id])=>id),'flask','claude','openai']);
const filterTopics=new Set([...catalogTopics,...featuredTopics].map(([id])=>id));
const cloudTopics=new Set(['azure','kubernetes','machine-learning','tensorflow','neural-networks']);
const technical=[
  ['Programming and development',['.Net','Algorithms','API design','C#','C++','CSS','Django','Flask','Functional programming','Go','GraphQL','HTML','Java','JavaScript','Kotlin','Node.js','Object-oriented programming','PHP','Python','React','Regular Expressions','Ruby','Rust','Scala','Software architecture','Spring','Swift','TypeScript','Web development']],
  ['AI and machine learning',['AI agents','AI engineering','Claude','Computer vision','Deep learning','Generative AI','Large language models','Machine Learning','MLOps','Natural language processing','Neural networks','OpenAI','Prompt engineering','PyTorch','Responsible AI','Retrieval-augmented generation','Scikit-learn','TensorFlow']],
  ['Cloud and infrastructure',['Amazon Web Services','Ansible','Cloud architecture','Cloud computing','Containers','DevOps','Docker','Google Cloud','Infrastructure as code','Kubernetes','Linux','Microsoft Azure','Networking','Observability','Platform engineering','Serverless','Site reliability engineering','Terraform']],
  ['Data and mathematics',['Apache Spark','Business intelligence','CSV','Data analysis','Data engineering','Data governance','Data modeling','Data processing','Data science','Data visualization','Data warehousing','Databases','Excel','Linear Algebra','MongoDB','Pandas','PostgreSQL','Probability','R','SQL','Statistics','Streaming data']],
  ['Security',['Application security','Cloud security','Cybersecurity','DevSecOps','Identity and access management','Incident response','Network security','Privacy','Risk management','Secure coding','Security architecture','Zero trust']],
  ['Testing and tools',['Accessibility testing','Agile development','Automated testing','CI/CD','Code review','Debugging','Git','GitHub','Performance testing','pytest','Quality assurance','Refactoring','Test-driven development','Testing','Version control']],
];
const professional=[
  ['Business and strategy',['Business analysis','Business models','Business strategy','Digital transformation','Entrepreneurship','Finance','Innovation','Marketing','Operations management','Sales','Strategic thinking','Sustainability']],
  ['Design and product',['Accessibility','Content design','Design systems','Design thinking','Information architecture','Interaction design','Product analytics','Product design','Product discovery','Product management','Prototyping','Service design','Usability testing','User experience','User research','Visual design']],
  ['Leadership and management',['Change management','Coaching','Decision making','Engineering management','Feedback','Hiring','Inclusive leadership','Leadership','Managing teams','Mentoring','Organizational culture','Project management','Remote leadership','Stakeholder management']],
  ['Professional skills',['Career development','Collaboration','Communication','Critical thinking','Emotional intelligence','Negotiation','Personal productivity','Presentation skills','Problem solving','Public speaking','Technical writing','Time management']],
];
function category([label,names]){
  return {label,topics:names.map(name=>{
    const id=idsByLabel.get(name.toLowerCase())||name.toLowerCase().replace(/\+\+/g,'-plus-plus').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const label=existing.get(id)||name;
    return {id,label,logo:logos.has(id)?id:null,href:`./listing.html?type=${cloudTopics.has(id)?'cloud':'labs'}&${filterTopics.has(id)?`topic=${id}`:`keyword=${encodeURIComponent(label)}`}`};
  }).sort((a,b)=>a.label.localeCompare(b.label))};
}
export const topicSections=[
  {label:'Technical topics',categories:technical.map(category)},
  {label:'Business and professional topics',categories:professional.map(category)},
];
export const topicCategories=topicSections.flatMap(section=>section.categories);
