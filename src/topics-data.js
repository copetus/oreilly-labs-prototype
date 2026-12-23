import {catalogTopics,featuredTopics} from './catalog-data.js?v=0.4.189';
const existing=new Map([...featuredTopics,...catalogTopics,['flask','Flask'],['claude','Claude'],['openai','OpenAI']]);
const idsByLabel=new Map([...existing].map(([id,label])=>[label.toLowerCase(),id]));
const logos=new Set([...featuredTopics.map(([id])=>id),'flask','claude','openai']);
const filterTopics=new Set([...catalogTopics,...featuredTopics].map(([id])=>id));
const cloudTopics=new Set(['azure','kubernetes','machine-learning','tensorflow','neural-networks']);
const technical=[
  ['Programming and development',[
    ['Languages and runtimes',['.Net','C#','C++','Elixir','Go','Java','JavaScript','Kotlin','Lua','PHP','Python','Racket','Ruby','Rust','Scala','Swift','TypeScript','WebAssembly']],
    ['Computer science',['Algorithms','Computational thinking','Concurrency','Data structures','Functional programming','Object-oriented programming','Regular Expressions','Systems programming']],
    ['APIs and integration',['API design','API gateways','gRPC','GraphQL','Message queues','OpenAPI','Protocol Buffers','REST APIs','Webhooks']],
    ['Web interfaces',['Angular','Astro','CSS','HTML','Next.js','React','Responsive web design','Svelte','Vue.js','Web components','Web development']],
    ['Application frameworks',['ASP.NET Core','Django','Express.js','FastAPI','Flask','Laravel','Node.js','Rails','Spring']],
    ['Architecture and delivery',['Clean architecture','Dependency injection','Design patterns','Domain-driven design','Event-driven architecture','Microservices','Software architecture','Software documentation']],
    ['Mobile and desktop',['Android development','Cross-platform development','Electron','Flutter','iOS development','React Native','SwiftUI']],
  ]],
  ['AI and machine learning',[
    ['Learning foundations',['Deep learning','Feature engineering','Machine Learning','Model evaluation','Neural networks','Reinforcement learning','Supervised learning','Unsupervised learning']],
    ['Generative AI and language',['AI agents','Embeddings','Foundation models','Generative AI','Large language models','Natural language processing','Prompt engineering','Retrieval-augmented generation']],
    ['Frameworks and platforms',['Claude','Hugging Face','Keras','LangChain','Ollama','OpenAI','PyTorch','Scikit-learn','TensorFlow','Transformers']],
    ['Applied AI',['AI engineering','AI-powered search','Computer vision','Document understanding','Image classification','Recommendation systems','Speech recognition','Time series forecasting']],
    ['AI operations',['AI observability','Experiment tracking','Inference optimization','MLOps','Model deployment','Model monitoring','Vector databases']],
    ['Responsible development',['AI governance','AI safety','Bias and fairness','Explainable AI','Human-in-the-loop systems','Responsible AI']],
  ]],
  ['Cloud and infrastructure',[
    ['Cloud platforms',['Amazon Web Services','Cloud computing','Google Cloud','Hybrid cloud','Microsoft Azure','Multicloud']],
    ['Containers and orchestration',['Container registries','Containers','Docker','Helm','Kubernetes','Service meshes']],
    ['Infrastructure automation',['Ansible','Configuration management','GitOps','Infrastructure as code','Packer','Pulumi','Terraform']],
    ['Operations and reliability',['Capacity planning','DevOps','Disaster recovery','Incident management','Observability','OpenTelemetry','Platform engineering','Prometheus','Site reliability engineering']],
    ['Systems and networks',['Bash','DNS','Linux','Load balancing','Networking','Operating systems','PowerShell','Shell scripting','Virtualization']],
    ['Cloud architecture',['Cloud architecture','Cloud cost management','Cloud migration','Edge computing','High availability','Serverless']],
  ]],
  ['Data and mathematics',[
    ['Data platforms',['Apache Kafka','Apache Spark','BigQuery','Databases','DuckDB','Elasticsearch','MongoDB','MySQL','PostgreSQL','Redis','Snowflake','SQL']],
    ['Data engineering',['CSV','Data engineering','Data integration','Data modeling','Data pipelines','Data processing','Data warehousing','dbt','ETL','Streaming data']],
    ['Analysis and visualization',['Business intelligence','Dashboards','Data analysis','Data storytelling','Data visualization','Excel','Power BI','Tableau']],
    ['Scientific computing',['Data science','Jupyter','NumPy','Pandas','R','SciPy']],
    ['Mathematical foundations',['Calculus','Combinatorics','Discrete mathematics','Linear Algebra','Optimization','Probability','Statistics','Statistical inference']],
    ['Data management',['Data catalogs','Data governance','Data lakes','Data quality','Data retention','Master data management','Metadata management']],
  ]],
  ['Security',[
    ['Secure development',['Application security','Dependency security','DevSecOps','Input validation','Secure coding','Secure software development','Software supply chain security','Threat modeling']],
    ['Infrastructure protection',['Cloud security','Container security','Endpoint security','Network security','Security architecture','Zero trust']],
    ['Identity and access',['Access control','Authentication','Identity and access management','Multifactor authentication','OAuth','OpenID Connect','Secrets management']],
    ['Detection and response',['Detection engineering','Digital forensics','Incident response','Log analysis','Security monitoring','SIEM','Threat intelligence']],
    ['Governance and assurance',['Compliance','Cybersecurity','Data protection','Privacy','Risk management','Security awareness','Security policies','Vulnerability management']],
  ]],
  ['Testing and tools',[
    ['Test strategy',['Accessibility testing','Acceptance testing','Automated testing','Contract testing','End-to-end testing','Integration testing','Quality assurance','Test-driven development','Testing','Unit testing']],
    ['Test frameworks',['Cypress','Jest','JUnit','Playwright','Postman','pytest','Selenium','Vitest']],
    ['Developer workflows',['Agile development','CI/CD','Code review','Debugging','Developer experience','Pair programming','Refactoring','Version control']],
    ['Tools and collaboration',['Git','GitHub','GitLab','IntelliJ IDEA','Package management','Visual Studio Code']],
    ['Quality and performance',['Code coverage','Continuous testing','Load testing','Mutation testing','Performance profiling','Performance testing','Static analysis']],
  ]],
];
const professional=[
  ['Business and strategy',[
    ['Strategy and innovation',['Business models','Business strategy','Competitive analysis','Digital transformation','Innovation','Market research','Scenario planning','Strategic thinking']],
    ['Business operations',['Business analysis','Business process improvement','Operations management','Process mapping','Procurement','Supply chain management']],
    ['Finance and measurement',['Budgeting','Business metrics','Financial modeling','Finance','Forecasting','Return on investment']],
    ['Customers and growth',['Brand strategy','Customer experience','Customer success','Growth strategy','Marketing','Sales']],
    ['Building organizations',['Business ethics','Entrepreneurship','Organizational design','Partnerships','Startup strategy','Sustainability']],
  ]],
  ['Design and product',[
    ['Experience design',['Accessibility','Content design','Information architecture','Interaction design','Service design','User experience','Visual design']],
    ['Research and discovery',['Contextual inquiry','Customer interviews','Design research','Diary studies','Journey mapping','Product discovery','Usability testing','User research']],
    ['Design practice',['Design critique','Design facilitation','Design systems','Design thinking','Figma','Prototyping','Responsive interfaces','Wireframing']],
    ['Product strategy',['Feature prioritization','Outcome-driven product development','Product design','Product management','Product roadmaps','Product strategy']],
    ['Measurement and experimentation',['A/B testing','Behavioral analytics','Experiment design','Product analytics','Product metrics','Survey design']],
  ]],
  ['Leadership and management',[
    ['Leading people',['Coaching','Feedback','Inclusive leadership','Leadership','Managing teams','Mentoring','Servant leadership','Team motivation']],
    ['Managing organizations',['Change management','Engineering management','Organizational culture','Remote leadership','Strategic leadership','Succession planning']],
    ['Hiring and development',['Career coaching','Hiring','Interviewing','Onboarding','Performance management','Talent development']],
    ['Decisions and alignment',['Decision making','Delegation','Executive communication','Goal setting','OKRs','Stakeholder management']],
    ['Delivering together',['Cross-functional leadership','Facilitation','Project management','Psychological safety','Team dynamics','Team effectiveness']],
  ]],
  ['Professional skills',[
    ['Communication',['Active listening','Business writing','Communication','Presentation skills','Public speaking','Storytelling','Technical writing']],
    ['Working with others',['Collaboration','Conflict resolution','Influencing','Interpersonal skills','Negotiation','Professional networking']],
    ['Thinking and problem solving',['Creative thinking','Critical thinking','Decision frameworks','Problem solving','Research skills','Systems thinking']],
    ['Personal effectiveness',['Adaptability','Emotional intelligence','Focus','Learning strategies','Personal productivity','Resilience','Time management']],
    ['Career growth',['Career development','Career planning','Personal branding','Portfolio development','Professional development','Self-advocacy']],
  ]],
];
function category([label,groups]){
  const subtopics=groups.map(([groupLabel,names])=>({label:groupLabel,topics:names.map(name=>{
    const id=idsByLabel.get(name.toLowerCase())||name.toLowerCase().replace(/\+\+/g,'-plus-plus').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const label=existing.get(id)||name;
    return {id,label,subtopic:groupLabel,logo:logos.has(id)?id:null,href:`./listing.html?type=${cloudTopics.has(id)?'cloud':'labs'}&${filterTopics.has(id)?`topic=${id}`:`keyword=${encodeURIComponent(label)}`}`};
  }).sort((a,b)=>a.label.localeCompare(b.label))}));
  return {label,subtopics,topics:subtopics.flatMap(group=>group.topics).sort((a,b)=>a.label.localeCompare(b.label))};
}
export const topicSections=[
  {label:'Technical topics',categories:technical.map(category)},
  {label:'Business and professional topics',categories:professional.map(category)},
];
export const topicCategories=topicSections.flatMap(section=>section.categories);

export function groupTopicsByLetter(topics){
  const groups=new Map();
  for(const topic of [...topics].sort((a,b)=>a.label.localeCompare(b.label))){
    const letter=topic.label.match(/[a-z]/i)?.[0].toUpperCase()||'#';
    if(!groups.has(letter))groups.set(letter,[]);
    groups.get(letter).push(topic);
  }
  return [...groups].sort(([a],[b])=>a.localeCompare(b)).map(([letter,topics])=>{
    const labels=[...new Set(topics.map(topic=>topic.subtopic))].sort((a,b)=>a.localeCompare(b));
    return {letter,topics,subtopics:labels.map(label=>({label,topics:topics.filter(topic=>topic.subtopic===label)}))};
  });
}

export function getTopicSelection(id){
  for(const [categoryIndex,category] of topicCategories.entries()){
    const topic=category.topics.find(topic=>topic.id===id);
    if(topic)return {categoryIndex,topic};
  }
  return null;
}
