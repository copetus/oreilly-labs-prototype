const key='oreilly-started-content';
function read(storage){
  try{const saved=JSON.parse(storage.getItem(key));return Array.isArray(saved)?saved.filter(id=>typeof id==='string'):[];}catch{return [];}
}
export function rememberStartedContent(storage,id){
  if(typeof id!=='string'||!id)return;
  try{storage.setItem(key,JSON.stringify([id,...read(storage).filter(saved=>saved!==id)].slice(0,100)));}catch{}
}
export function continueLearning(storage,items){
  const ids=read(storage);
  try{
    const active=JSON.parse(storage.getItem('oreilly-active-content'));
    const legacyId=active?.kind==='lab'?'tensorflow':active?.kind==='sandbox'?`sandbox-${active.topic}`:active?.kind==='course'?'course-deep-learning':null;
    if(legacyId&&!ids.includes(legacyId))ids.push(legacyId);
  }catch{}
  let labComplete=false;
  try{labComplete=JSON.parse(storage.getItem('oreilly-labs-prototype-v2'))?.completed===true;}catch{}
  let savedCourse;
  try{savedCourse=JSON.parse(storage.getItem('oreilly-course-deep-learning'));}catch{}
  const known=new Map(items.map(item=>[item.id,item]));
  return [...new Set(ids)].filter(id=>!(id==='tensorflow'&&labComplete)&&!(id==='course-deep-learning'&&savedCourse?.completed===true)).map(id=>known.get(id)).filter(Boolean).slice(0,2).map(item=>{
    if(item.id==='course-deep-learning'&&Number.isFinite(savedCourse?.progress))return {...item,progress:Math.max(0,Math.min(100,savedCourse.progress))};
    if(item.id==='tensorflow')return {...item,href:'./index.html'};
    if(item.type==='sandboxes')return {...item,href:`./sandbox.html?topic=${item.logo}`};
    return item;
  });
}
