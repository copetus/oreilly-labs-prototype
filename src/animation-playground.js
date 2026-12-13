import {defaultTaskFeedback, playTaskFeedback} from './task-feedback.js?v=0.3.46';

const form=document.querySelector('#animation-controls');
const overlay=document.querySelector('.feedback-overlay');
const spec=document.querySelector('#animation-spec');
let animation, alertTimer;
const read=()=>Object.fromEntries(Object.entries(defaultTaskFeedback).map(([name,value])=>[name,typeof value==='number'?Number(form.elements[name].value):form.elements[name].value]));
function update() {
  const settings=read();
  form.querySelectorAll('output').forEach(output=>{
    const name=output.getAttribute('for');
    output.value=`${settings[name]}${name.endsWith('Ms')?' ms':'%'}`;
  });
  document.querySelector('#total-time').textContent=`Total: ${settings.wipeMs+settings.holdMs+settings.fadeMs} ms`;
  spec.value=JSON.stringify(settings,null,2);
  document.querySelector('#copy-status').textContent='';
}
function reset() {
  Object.entries(defaultTaskFeedback).forEach(([name,value])=>{form.elements[name].value=value;});
  update();
}
function replay() {
  animation?.cancel();
  clearTimeout(alertTimer);
  document.querySelector('#preview-alert').style.visibility='visible';
  animation=playTaskFeedback(overlay,read());
  alertTimer=setTimeout(()=>{document.querySelector('#preview-alert').style.visibility='hidden';},read().wipeMs+read().holdMs+read().fadeMs+600);
}
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',update);
form.addEventListener('change',replay);
document.querySelector('#replay').onclick=replay;
document.querySelector('#preview-continue').onclick=replay;
document.querySelector('#reset').onclick=()=>{reset();replay();};
document.querySelector('#copy-settings').onclick=async()=>{
  try {await navigator.clipboard.writeText(spec.value);document.querySelector('#copy-status').textContent='Settings copied';}
  catch {spec.focus();spec.select();document.querySelector('#copy-status').textContent='Select and copy the settings below.';}
};
reset();
