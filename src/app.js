import {bindSidebarResize} from './sidebar-resize.js?v=0.2.24';
import {bindImageViewer} from './image-viewer.js?v=0.2.16';
import {createSession, transitionSession, sessionStatus, sessionStates} from './session.js?v=0.2.24';
import { initialFiles, snippet, execute } from './lab.js';
import { escapeHTML, renderBlocks, feedbackAction, navigationAction, taskAlert, setCommandAvailability, icon, renderIcons, bindInstructionActions } from './instructions.js?v=0.2.24';
renderIcons(document);
const $ = selector => document.querySelector(selector);
const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const key = 'oreilly-labs-prototype-v1';
let saved;
try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* Start clean if storage is unavailable. */ }
let files = {...initialFiles, ...(saved?.files || {})};
const priorReadme = initialFiles['README.md'].replace(/\n$/, '') + '\n\nThis prototype simulates Python output.\nIt does not execute Python or install packages.\n';
if (files['README.md'] === priorReadme) files['README.md'] = initialFiles['README.md'];
let active = saved?.active in files ? saved.active : 'explore.py';
let step = Math.min(2, Math.max(0, Number(saved?.step) || 0));
const simulation = new URLSearchParams(location.search);
const forcedStatus = sessionStates.includes(simulation.get('status')) ? simulation.get('status') : null;
const requestedSeconds = simulation.has('seconds') ? Number(simulation.get('seconds')) : NaN;
let session = createSession({state: forcedStatus || 'connecting', remaining: Number.isFinite(requestedSeconds) && requestedSeconds >= 0 ? requestedSeconds : (saved?.remaining ?? 3540)});
let connectionTimeout;
let lastTick = Date.now();
let completed = Boolean(saved?.completed), history = [], historyIndex = 0, toastTimeout;
function persist() { try { localStorage.setItem(key, JSON.stringify({files, active, step, remaining: session.remaining, completed})); } catch { /* Storage may be unavailable. */ } }
function toast(message, kind = '') { const element=$('#toast'); element.className=kind; element.innerHTML=(kind==='success'?icon('check'):'')+escapeHTML(message); element.classList.add('visible'); clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>element.classList.remove('visible'),3200); }
function showTaskAlert() { $('#task-message').innerHTML=taskAlert(); }
function clearTaskAlert() { $('#task-message').replaceChildren(); }
const network = `<svg class="network" viewBox="0 0 360 175" role="img" aria-label="Three RGB inputs connect to three hidden neurons and one output neuron"><g>${[48,88,128].flatMap(y=>[48,88,128].map(z=>`<line x1="65" y1="${y}" x2="180" y2="${z}"/>`)).join('')}${[48,88,128].map(y=>`<line x1="180" y1="${y}" x2="295" y2="88"/>`).join('')}</g>${[65,180].flatMap(x=>[48,88,128].map(y=>`<circle cx="${x}" cy="${y}" r="12"/>`)).join('')}<circle class="output" cx="295" cy="88" r="16"/><text x="39" y="160">RGB inputs</text><text x="145" y="160">ReLU layer</text><text x="265" y="160">Sigmoid</text></svg>`;
const steps = [
  {title:'Explore the network architecture', html:`${network}<p>Build a simple neural network that predicts whether a color is light or dark. Each color has three input values: red, green, and blue.</p><p>The inputs connect to a hidden layer with <strong>3 neurons</strong>. A single output neuron gives us a value between 0 and 1.</p>`},
  {title:'Declaring Weights and Biases', html:`${network}<p>An output value between 0 and 1 can represent the probability of belonging to the “dark” color category. How do we declare this structure in TensorFlow?</p><p>Use TensorFlow’s Keras API to declare a neural network with <strong>3 nodes in the hidden layer</strong> and <strong>1 node in the output layer</strong>. The layers use ReLU and sigmoid activation functions, respectively.</p>${renderBlocks([{type:'code',language:'python',code:`import tensorflow as tf\n\n${snippet}\n\nmodel.summary()\n`,editorFile:'explore.py'}])}<p>The <code>Sequential</code> constructor stacks the layers in order. Keras creates the weights and biases when the model is built.</p>`},
  {title:'Inspect and validate your model', html:`<p>Your model is ready to inspect. Run the Python file with this command:</p>${renderBlocks([{type:'command',command:'python explore.py'}])}<p>The hidden layer has <strong>12 parameters</strong>: 3 × 3 weights plus 3 biases. The output layer adds <strong>4 parameters</strong>: 3 weights plus 1 bias.</p>`}
];
function renderNavigation() { $('#lesson-navigation').innerHTML=navigationAction({id:'previous',label:'Previous',previous:true})+navigationAction({id:'continue',label:step===2?'Finish':'Continue',finish:step===2}); $('#previous').hidden=step===0; }
function renderLesson() { const s=steps[step]; $('#step-number').textContent=`Step ${step+1} of ${steps.length}`; $('#step-title').textContent=s.title; $('#lesson-content').innerHTML=s.html; renderNavigation(); setCommandAvailability($('#lesson-content'), session.state === 'connected'); clearTaskAlert(); $('#lesson-content').scrollTop=0; }
$('#feedback-action').outerHTML=feedbackAction();
bindImageViewer($('#lesson-content'));
bindInstructionActions(document, {
  runCommand: command => { if(session.state === 'connected') run(command); },
  copyToEditor: (code,file) => { active=file; files[file]=code; completed=false; renderFiles(); renderNavigation(); clearTaskAlert(); persist(); },
  notify: toast
});
function colorize(text) { return text.split(/(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:import|from|as|for|in|def|return|True|False|None)\b|\b\d+\b)/g).map(part=>{const cls=part.startsWith('#')?'comment':/^['"]/.test(part)?'string':/^(import|from|as|for|in|def|return|True|False|None)$/.test(part)?'keyword':/^\d+$/.test(part)?'number':'';return cls?`<span class="token-${cls}">${escape(part)}</span>`:escape(part);}).join(''); }
function renderCode() { const code=$('#editor').value; $('#highlighted-code').innerHTML=active.endsWith('.py')?colorize(code):escape(code); $('#line-numbers').innerHTML=code.split('\n').map((_,i)=>i+1).join('<br>'); syncScroll(); }
function syncScroll() { $('#highlighted-code').scrollTop=$('#editor').scrollTop; $('#highlighted-code').scrollLeft=$('#editor').scrollLeft; $('#line-numbers').scrollTop=$('#editor').scrollTop; }
function renderFiles() { const fileIcon=name=>`<span class="file-icon ${name.split('.').at(-1)}">${icon(name.endsWith('.py')?'code':'text')}</span>`; $('#file-list').innerHTML=Object.keys(files).map(name=>`<button data-file="${escape(name)}" class="${active===name?'selected':''}">${fileIcon(name)}${escape(name)}</button>`).join(''); $('#editor-tabs').innerHTML=Object.keys(files).map(name=>`<button data-file="${escape(name)}" class="${active===name?'selected':''}">${fileIcon(name)}${escape(name)} ${files[name]!==initialFiles[name]?'•':''}</button>`).join(''); $('#breadcrumb-file').textContent=active; $('#editor').value=files[active]; renderCode(); }
function appendOutput(text, cls='') {const div=document.createElement('div'); div.className=cls; div.textContent=text; $('#terminal-output').append(div); $('#terminal-output').scrollTop=$('#terminal-output').scrollHeight;}
function terminalMode() { $('#terminal-form').hidden=false; }
function run(command) { terminalMode(); if(!command.trim())return; history.push(command); historyIndex=history.length; appendOutput(`$ ${command}`,'command-line'); const result=execute(command,files); if(result.clear)$('#terminal-output').replaceChildren(); else appendOutput(result.output,result.ok?'success':''); if(/^python3?\s/.test(command)){ if(command.trim().match(/^python3?\s+explore\.py$/)){completed=Boolean(result.ok);persist();}if(result.ok){clearTaskAlert();}} $('#command').value=''; }
function dialog(title, body) {$('#dialog-content').innerHTML=`<h2>${title}</h2>${body}`; $('#dialog').showModal();}
function showDialog(type) {
  if(type==='feedback')dialog('Share feedback','<p>What would make this learning environment better?</p><label for="feedback-text">Your feedback</label><textarea id="feedback-text" placeholder="Tell us about your experience…"></textarea><button id="save-feedback" class="primary">Save feedback locally</button><p><small>Prototype feedback is saved in this browser.</small></p>');
  if(type==='learning'||type==='topics')dialog(type==='topics'?'Machine learning topics':'Your learning lab',steps.map((s,i)=>`<button class="lesson-choice" data-step="${i}"><strong>Step ${i+1}</strong> &nbsp; ${s.title}</button>`).join(''));
  if(type==='profile')dialog('Your learning workspace',`<p>Signed in as a prototype learner.</p><p>Progress: <strong>${completed?'Model validated':`Step ${step+1} of 3`}</strong><br>Changes and progress are saved on this device.</p>`);
  if(type==='settings')dialog('Lab settings','<p>Choose a comfortable code size.</p><label for="font-size">Editor font size</label><input id="font-size" type="range" min="0" max="5" step="1" value="1" aria-valuetext="14 pixels"><p>This prototype uses a simulated runtime. No cloud environment is provisioned.</p>');
}
document.addEventListener('click',event=>{const button=event.target.closest('button'); if(!button)return; if(button.dataset.dialog)showDialog(button.dataset.dialog); if(button.dataset.step!==undefined){step=Number(button.dataset.step);renderLesson();persist();$('#dialog').close();} if(button.dataset.file){active=button.dataset.file;renderFiles();persist();} if(button.dataset.command)run(button.dataset.command); if(button.id==='save-feedback'){try{localStorage.setItem('lab-feedback',$('#feedback-text').value);$('#dialog').close();toast('Feedback saved in this browser');}catch{toast('Browser storage unavailable');}}});
$('#lesson-navigation').addEventListener('click', event => {
  const button=event.target.closest('button');
  if(button?.id==='previous' && step>0) { step--; renderLesson(); persist(); }
  if(button?.id==='continue') {
    if(step===1 && !completed) { showTaskAlert(); return; }
    if(step<2) { step++; renderLesson(); persist(); }
    else if(completed) dialog('Lab complete','<p>You declared a neural network with two Dense layers and validated its 16 trainable parameters.</p><button class="primary" id="review-lab">Review the lesson</button>');
    else showTaskAlert();
  }
});
document.addEventListener('click',e=>{if(e.target.id==='review-lab'){$('#dialog').close();step=0;renderLesson();persist();}});
$('#editor').addEventListener('input',()=>{files[active]=$('#editor').value;if(active==='explore.py')completed=false;clearTaskAlert();renderCode();persist(); const tab=[...$('#editor-tabs').children].find(el=>el.dataset.file===active);if(tab&&!tab.textContent.endsWith('•'))tab.append(' •');});
$('#editor').addEventListener('scroll',syncScroll);
let editorTabNavigation = false;
$('#editor').addEventListener('keydown',e=>{if(e.key==='Escape')editorTabNavigation=true; if(e.key==='Tab' && !e.shiftKey && !editorTabNavigation){e.preventDefault();const el=e.target,start=el.selectionStart,end=el.selectionEnd;el.setRangeText('    ',start,end,'end');el.dispatchEvent(new Event('input'));}if(e.key==='Tab')editorTabNavigation=false;if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();run(`python ${active}`);}});
$('#terminal-form').onsubmit=e=>{e.preventDefault();run($('#command').value);};
$('#command').onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();historyIndex=Math.max(0,Math.min(history.length,historyIndex+(e.key==='ArrowUp'?-1:1)));e.target.value=history[historyIndex]||'';}};
$('#maximize-terminal').onclick=()=>{const expanded=$('.workspace').classList.toggle('terminal-expanded');$('#maximize-terminal').innerHTML=icon(expanded?'collapse':'expand');$('#maximize-terminal').setAttribute('aria-label',expanded?'Restore terminal':'Expand terminal');};
$('#toggle-explorer').onclick=()=>{const workspace=$('.workspace');const hidden=getComputedStyle($('.explorer')).display==='none';workspace.classList.toggle('hide-explorer',!hidden);workspace.classList.toggle('explorer-open',hidden);};
$('#toggle-folder').onclick=()=>{const folder=$('#toggle-folder');const expanded=folder.getAttribute('aria-expanded')!=='true';folder.setAttribute('aria-expanded',String(expanded));$('#file-list').hidden=!expanded;folder.querySelector('[data-icon]').innerHTML=icon(expanded?'down':'next');};
$('#show-help').onclick=()=>run('help');
$('#show-changes').onclick=()=>{const changed=Object.keys(files).filter(name=>files[name]!==initialFiles[name]);dialog('Local changes',`<p>${changed.length?changed.map(escape).join('<br>'):'No files changed from the starter.'}</p><p>These are browser-local edits. Source changes to the prototype itself are tracked in GitHub.</p>`);};
$('#find-file').onclick=()=>dialog('Open a file',Object.keys(files).map(name=>`<button class="lesson-choice" data-file="${escape(name)}" onclick="this.closest('dialog').close()">${escape(name)}</button>`).join(''));
$('#new-file').onclick=()=>dialog('Create a file','<label for="filename">Filename</label><input id="filename" placeholder="experiment.py"><button id="create-file" class="primary">Create file</button>');
document.addEventListener('click',e=>{if(e.target.id==='create-file'){const name=$('#filename').value.trim();if(!/^[a-zA-Z0-9_-]+\.(py|md|txt)$/.test(name)){toast('Use a .py, .md, or .txt filename without spaces.');return;}if(name in files){toast('A file with that name already exists.');return;}files[name]='';active=name;renderFiles();persist();$('#dialog').close();}});
document.addEventListener('input',e=>{if(e.target.id==='font-size'){const size=[12,14,16,24,32,48][Number(e.target.value)];$('.editor-surface').style.fontSize=`var(--type-${size})`;e.target.setAttribute('aria-valuetext',`${size} pixels`);}});
function renderSession() { $('#session-indicator').innerHTML = sessionStatus(session); setCommandAvailability($('#lesson-content'), session.state === 'connected'); }
function changeSession(event, elapsed = 1) {
  session = transitionSession(session, event, elapsed);
  renderSession();
  persist();
}
function connectSession() {
  clearTimeout(connectionTimeout);
  if (session.state === 'expired') return;
  changeSession('connect');
  connectionTimeout = setTimeout(() => changeSession(navigator.onLine ? 'connected' : 'disconnect'), 1200);
}
window.addEventListener('offline', () => { clearTimeout(connectionTimeout); changeSession('disconnect'); });
window.addEventListener('online', connectSession);
setInterval(() => {
  const now = Date.now();
  const elapsed = Math.floor((now - lastTick) / 1000);
  if (!elapsed) return;
  lastTick = now;
  if (session.state === 'connected') changeSession('tick', elapsed);
}, 1000);
$('#search-form').onsubmit=e=>{e.preventDefault();const q=$('#search').value.trim().toLowerCase();const found=steps.map((s,i)=>({...s,i})).filter(s=>(s.title+' '+s.html).toLowerCase().includes(q));dialog('Search this lab',found.length?found.map(s=>`<button class="lesson-choice" data-step="${s.i}">Step ${s.i+1}: ${s.title}</button>`).join(''):'<p>No matching lessons. Try “layers” or “model”.</p>');};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#search').focus();}if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();persist();}});
bindSidebarResize($('.lab-layout'), $('#resize-instructions'));
renderLesson();renderFiles();renderSession();
if (!forcedStatus) connectSession();
appendOutput('Your Interactive Learning Environment Bash Terminal','welcome');
