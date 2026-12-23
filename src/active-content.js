const key='oreilly-active-content';
const sandboxTopics=new Set(['azure','python','kubernetes','scala','swift','dotnet']);
export function activeContent(kind,topic){
  if(kind==='course')return {kind:'course',title:'Deep Learning with TensorFlow, Keras, and PyTorch',logo:'python',href:'./course.html'};
  if(kind==='lab')return {kind:'lab',title:'Neural Networks: Declare a Neural Network in TensorFlow',logo:'python',href:'./index.html'};
  const names={azure:'Azure',python:'Python',kubernetes:'Kubernetes',scala:'Scala',swift:'Swift',dotnet:'.NET'};
  if(kind==='sandbox'&&sandboxTopics.has(topic))return {kind:'sandbox',topic,title:`${names[topic]} Sandbox`,logo:topic,href:`./sandbox.html?topic=${topic}`};
  return null;
}
export function rememberActiveContent(storage,kind,topic){
  const item=activeContent(kind,topic);if(!item)return;
  try{storage.setItem(key,JSON.stringify({kind:item.kind,topic:item.topic}));}catch{}
}
export function readActiveContent(storage){
  try{const item=JSON.parse(storage.getItem(key));return item?activeContent(item.kind,item.topic):null;}catch{return null;}
}
