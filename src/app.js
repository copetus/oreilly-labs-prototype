import './global-header.js?v=0.4.92';
import {bindLabMotion} from './page-motion.js?v=0.4.0';
import {bindInstructionSkeleton} from './instruction-skeleton.js?v=0.3.53';
import {playTaskFeedback} from './task-feedback.js?v=0.3.46';
import {bindWorkspaceViews} from './workspace-views.js?v=0.3.26';
import {bindEditorInputSize} from './editor-input-size.js?v=0.3.24';
import {createEditorTabs} from './editor-tabs.js?v=0.3.23';
import {bindTerminalTabs} from './terminal-tabs.js?v=0.4.15';
import {bindWorkspaceResize} from './workspace-resize.js?v=0.3.6';
import {bindSidebarResize} from './sidebar-resize.js?v=0.3.5';
import {bindImageViewer} from './image-viewer.js?v=0.3.26';
import {startSession, transitionSession, sessionStatus, sessionStates, formatTime, resetSavedLab} from './session.js?v=0.3.29';
import { initialFiles, execute } from './lab.js?v=0.3.0';
import {lessonVersion, lessonSteps, restoreProgress, recordCommand, invalidateModelProgress, isStepComplete, isLabComplete} from './lesson.js?v=0.3.0';
import { escapeHTML, renderBlocks, feedbackAction, navigationAction, taskAlert, setCommandAvailability, icon, renderIcons, bindInstructionActions } from './instructions.js?v=0.4.21';
renderIcons(document);
const $ = selector => document.querySelector(selector);
const fitEditorInput = bindEditorInputSize({editor:$('#editor'),highlight:$('#highlighted-code'),container:$('.code-stack')});
const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const key = 'oreilly-labs-prototype-v2';
let saved;
try { saved = JSON.parse(localStorage.getItem(key) || localStorage.getItem('oreilly-labs-prototype-v1')); } catch { /* Start clean if storage is unavailable. */ }
let files = {...initialFiles, ...(saved?.files || {})};
const legacyReadme = '# TensorFlow lab\n\nLearn to declare a simple neural network.\n\n1. Explore the network architecture.\n2. Declare weights and biases with Keras.\n3. Inspect your model.\n\nRun: python explore.py\n';
if ([legacyReadme, legacyReadme.replace(/\n$/, '') + '\n\nThis prototype simulates Python output.\nIt does not execute Python or install packages.\n'].includes(files['README.md'])) files['README.md'] = initialFiles['README.md'];
const editorTabs = createEditorTabs(files, saved || {});
let active = editorTabs.active;
const currentLesson = saved?.lessonVersion === lessonVersion;
let step = currentLesson ? Math.min(2, Math.max(0, Number(saved?.step) || 0)) : 0;
let taskProgress = restoreProgress(currentLesson ? saved?.taskProgress : null);
const simulation = new URLSearchParams(location.search);
const forcedStatus = sessionStates.includes(simulation.get('status')) ? simulation.get('status') : null;
const secondsParam = simulation.get('seconds');
const requestedSeconds = secondsParam !== null && secondsParam.trim() !== '' ? Number(secondsParam) : NaN;
let session = startSession({state: forcedStatus || 'connecting', requestedSeconds});
let connectionTimeout;
let lastTick = Date.now();
let completed = isLabComplete(taskProgress), toastTimeout;
let workspaceViews;
let checking=false;
const terminalTabs = bindTerminalTabs({list:$('#terminal-tabs'),addButton:$('#add-terminal'),output:$('#terminal-output'),input:$('#command'),onCreate:()=>{},onChange:()=>workspaceViews?.refresh()});
let restarting = false;
function persist() { if(restarting)return; try { localStorage.setItem(key, JSON.stringify({files, active, openFiles:editorTabs.openFiles, step, remaining: session.remaining, completed, lessonVersion, taskProgress})); } catch { /* Storage may be unavailable. */ } }
function toast(message, kind = '') { const element=$('#toast'); element.className=kind; element.innerHTML=(kind==='success'?icon('check'):'')+escapeHTML(message); element.classList.add('visible'); clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>element.classList.remove('visible'),3200); }
let taskPulse;
function showTaskAlert() {
  $('#task-message').innerHTML=taskAlert();
  taskPulse?.cancel();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    taskPulse=playTaskFeedback($('.instruction-task-pulse'));
  }
}
function clearTaskAlert() { taskPulse?.cancel(); $('#task-message').replaceChildren(); }
const network = `<svg class="network" viewBox="0 0 360 175" role="img" aria-label="Three RGB inputs connect to three hidden neurons and one output neuron"><g>${[48,88,128].flatMap(y=>[48,88,128].map(z=>`<line x1="65" y1="${y}" x2="180" y2="${z}"/>`)).join('')}${[48,88,128].map(y=>`<line x1="180" y1="${y}" x2="295" y2="88"/>`).join('')}</g>${[65,180].flatMap(x=>[48,88,128].map(y=>`<circle cx="${x}" cy="${y}" r="12"/>`)).join('')}<circle class="output" cx="295" cy="88" r="16"/><text x="39" y="160">RGB inputs</text><text x="145" y="160">ReLU layer</text><text x="265" y="160">Sigmoid</text></svg>`;
const steps = lessonSteps.map(lesson => ({...lesson,html:`${lesson.diagram ? network : ''}${renderBlocks(lesson.blocks)}`}));
function invalidateModel() { taskProgress = invalidateModelProgress(taskProgress); completed = isLabComplete(taskProgress); renderStepStatus(); }
function renderStepStatus() {
  const status = $('#step-status');
  if (!status) return;
  const done = isStepComplete(taskProgress, step), label = done ? 'Step complete' : 'Step incomplete';
  if (status.getAttribute('aria-label') === label) return;
  status.setAttribute('aria-label', label);
  status.dataset.complete = String(done);
  status.innerHTML = icon('step-check');
}
function renderNavigation() {
  $('#lesson-navigation').innerHTML=navigationAction({id:'previous',label:'Previous',previous:true})+navigationAction({id:'continue',label:checking?'Checking…':step===2?'Finish':'Continue',finish:step===2});
  $('#previous').hidden=step===0;
  $('#previous').disabled=checking;
  $('#continue').disabled=checking;
  $('#continue').classList.toggle('is-checking',checking);
  $('#continue').setAttribute('aria-busy',String(checking));
  if(checking)$('#continue .instruction-navigation-circle').innerHTML=icon('checking');
}
function renderLesson() { const s=steps[step]; $('#step-number').textContent=`Step ${step+1} of ${steps.length}`; $('#step-title').innerHTML=`<span>${escape(s.title)}</span><span id="step-status" class="step-status" role="img" aria-live="polite"></span>`; renderStepStatus(); $('#lesson-content').innerHTML=s.html; renderNavigation(); setCommandAvailability($('#lesson-content'), session.state === 'connected'); clearTaskAlert(); $('#lesson-content').scrollTop=0; }
$('#feedback-action').outerHTML=feedbackAction();
bindImageViewer($('#lesson-content'));
bindInstructionActions(document, {
  runCommand: command => { if(session.state === 'connected') run(command); },
  copyToEditor: (code,file) => { files[file]=code; active=editorTabs.open(file); if(file==='explore.py')invalidateModel(); renderFiles(); renderNavigation(); clearTaskAlert(); persist(); },
  notify: toast
});
function colorize(text) { return text.split(/(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:import|from|as|for|in|def|return|True|False|None)\b|\b\d+\b)/g).map(part=>{const cls=part.startsWith('#')?'comment':/^['"]/.test(part)?'string':/^(import|from|as|for|in|def|return|True|False|None)$/.test(part)?'keyword':/^\d+$/.test(part)?'number':'';return cls?`<span class="token-${cls}">${escape(part)}</span>`:escape(part);}).join(''); }
function renderCode() { const code=$('#editor').value; $('#highlighted-code').innerHTML=active?.endsWith('.py')?colorize(code):escape(code); $('#line-numbers').innerHTML=code.split('\n').map((_,i)=>i+1).join('<br>'); fitEditorInput(); syncScroll(); }
function syncScroll() { $('#highlighted-code').scrollTop=$('#editor').scrollTop; $('#highlighted-code').scrollLeft=$('#editor').scrollLeft; $('#line-numbers').scrollTop=$('#editor').scrollTop; }
function renderFiles() {
  const fileIcon = name => `<span class="file-icon ${escape(name.split('.').at(-1))}">${icon(name.endsWith('.py')?'code':'text')}</span>`;
  $('#file-list').innerHTML = Object.keys(files).map(name => `<button data-file="${escape(name)}" class="${active===name?'selected':''}">${fileIcon(name)}${escape(name)}</button>`).join('');
  $('#editor-tabs').innerHTML = editorTabs.openFiles.map((name,index) => `<div class="editor-file-tab ${active===name?'selected':''}"><button type="button" role="tab" id="file-tab-${index}" aria-selected="${active===name}" aria-controls="editor" aria-label="${escape(name)}" tabindex="${active===name?0:-1}" data-file="${escape(name)}" class="editor-file-select">${fileIcon(name)}<span class="editor-file-name">${escape(name)}</span><span class="editor-file-dirty" aria-hidden="true">${files[name]!==initialFiles[name]?'•':''}</span></button><button type="button" class="editor-file-close" data-close-file="${escape(name)}" aria-label="Close ${escape(name)}">${icon('close')}</button></div>`).join('');
  $('.editor-area').classList.toggle('is-editor-empty', !active);
  $('#breadcrumb-file').textContent = active || '';
  $('#editor').disabled = !active;
  $('#editor').value = active ? files[active] : '';
  renderCode();
  workspaceViews?.refresh();
}
function focusActiveFile() {
  const selected = $('#editor-tabs [aria-selected="true"]');
  if (selected) { selected.focus({preventScroll:true}); selected.scrollIntoView({block:'nearest',inline:'nearest'}); }
  else $('#toggle-folder').focus({preventScroll:true});
}
$('#editor-tabs').addEventListener('click', event => {
  const close = event.target.closest('[data-close-file]');
  if (!close) return;
  active = editorTabs.close(close.dataset.closeFile);
  renderFiles(); persist(); focusActiveFile();
});
$('#editor-tabs').addEventListener('keydown', event => {
  if (!event.target.matches('[role="tab"]')) return;
  const names = editorTabs.openFiles, index = names.indexOf(event.target.dataset.file);
  const next = {ArrowLeft:(index+names.length-1)%names.length,ArrowRight:(index+1)%names.length,Home:0,End:names.length-1}[event.key];
  if (next===undefined) return;
  event.preventDefault(); active=editorTabs.open(names[next]); renderFiles(); persist(); focusActiveFile();
});
function appendOutput(text, cls='') {const div=document.createElement('div'); div.className=cls; div.textContent=text; $('#terminal-output').append(div); $('#terminal-output').scrollTop=$('#terminal-output').scrollHeight;}
function terminalMode() { $('#terminal-form').hidden=false; }
function run(command) {
  terminalMode();
  if (!command.trim() || session.state !== 'connected') return;
  const terminal = terminalTabs.active;
  terminal.history.push(command); terminal.historyIndex=terminal.history.length;
  appendOutput(`$ ${command}`,'command-line');
  const result=execute(command,files);
  if (result.clear) $('#terminal-output').replaceChildren();
  else appendOutput(result.output,result.ok===false?'error':(result.kind || ''));
  taskProgress=recordCommand(taskProgress,step,command,result.ok===true);
  completed=isLabComplete(taskProgress);
  renderStepStatus();
  if (isStepComplete(taskProgress,step)) clearTaskAlert();
  persist();
  $('#command').value='';
}
function dialog(title, body) {$('#dialog-content').innerHTML=`<h2>${title}</h2>${body}`; $('#dialog').showModal();}
function showDialog(type) {
  if(type==='feedback')dialog('Share feedback','<label for="feedback-text">Your feedback</label><textarea id="feedback-text" placeholder="Tell us about your experience…"></textarea><div class="dialog-actions"><button type="button" id="cancel-feedback">Cancel</button><button type="button" id="save-feedback" class="primary">Send feedback</button></div>');
  if(type==='learning'||type==='topics')dialog(type==='topics'?'Machine learning topics':'Your learning lab',steps.map((s,i)=>`<button class="lesson-choice" data-step="${i}"><strong>Step ${i+1}</strong> &nbsp; ${s.title}</button>`).join(''));
  if(type==='profile')dialog('Your learning workspace',`<p>Signed in as a prototype learner.</p><p>Progress: <strong>${completed?'Lab complete':`Step ${step+1} of 3`}</strong><br>Changes and progress are saved on this device.</p>`);
  if(type==='settings')dialog('Lab settings','<p>Choose a comfortable code size.</p><label for="font-size">Editor font size</label><input id="font-size" type="range" min="0" max="5" step="1" value="1" aria-valuetext="14 pixels"><p>This prototype uses a simulated runtime. No cloud environment is provisioned.</p>');
}
document.addEventListener('click',event=>{const button=event.target.closest('button'); if(!button)return; if(button.dataset.dialog)showDialog(button.dataset.dialog); if(button.dataset.step!==undefined){step=Number(button.dataset.step);renderLesson();persist();$('#dialog').close();} if(button.dataset.file){active=editorTabs.open(button.dataset.file);renderFiles();persist();focusActiveFile();} if(button.dataset.command)run(button.dataset.command); if(button.id==='cancel-feedback')$('#dialog').close(); if(button.id==='save-feedback'){try{localStorage.setItem('lab-feedback',$('#feedback-text').value);$('#dialog').close();toast('Thank you for your feedback');}catch{toast('Browser storage unavailable');}}});
$('#lesson-navigation').addEventListener('click', async event => {
  const button=event.target.closest('button');
  if(checking)return;
  if(button?.id==='previous' && step>0) { step--; renderLesson(); persist(); }
  if(button?.id==='continue') {
    if(!isStepComplete(taskProgress,step)) {
      checking=true;clearTaskAlert();renderNavigation();
      await new Promise(resolve=>setTimeout(resolve,1200));
      checking=false;renderNavigation();$('#continue').focus({preventScroll:true});
    }
    if(!isStepComplete(taskProgress,step)) { showTaskAlert(); return; }
    if(step<2) { step++; renderLesson(); persist(); }
    else if(completed) dialog('Lab complete','<p>You explored the lab files, ran the neural network and checked its 16 parameters.</p><button class="primary" id="review-lab">Review the lesson</button>');
    else { step=steps.findIndex((_,index)=>!isStepComplete(taskProgress,index)); renderLesson(); showTaskAlert(); persist(); }
  }
});
document.addEventListener('click',e=>{if(e.target.id==='review-lab'){$('#dialog').close();step=0;renderLesson();persist();}});
$('#editor').addEventListener('input',()=>{if(!active)return;files[active]=$('#editor').value;workspaceViews?.refresh();if(active==='explore.py')invalidateModel();clearTaskAlert();renderCode();persist(); const tab=[...$('#editor-tabs [data-file]')].find(el=>el.dataset.file===active);if(tab)tab.querySelector('.editor-file-dirty').textContent=files[active]!==initialFiles[active]?'•':'';});
$('#editor').addEventListener('scroll',syncScroll);
let editorTabNavigation = false;
$('#editor').addEventListener('keydown',e=>{if(e.key==='Escape')editorTabNavigation=true; if(e.key==='Tab' && !e.shiftKey && !editorTabNavigation){e.preventDefault();const el=e.target,start=el.selectionStart,end=el.selectionEnd;el.setRangeText('    ',start,end,'end');el.dispatchEvent(new Event('input'));}if(e.key==='Tab')editorTabNavigation=false;if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();run(`python ${active}`);}});
$('#terminal-form').onsubmit=e=>{e.preventDefault();run($('#command').value);};
$('#command').onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const terminal=terminalTabs.active;terminal.historyIndex=Math.max(0,Math.min(terminal.history.length,terminal.historyIndex+(e.key==='ArrowUp'?-1:1)));e.target.value=terminal.history[terminal.historyIndex]||'';}};
$('#maximize-terminal').onclick=()=>{const expanded=$('.workspace').classList.toggle('terminal-expanded');$('#maximize-terminal').innerHTML=icon(expanded?'collapse':'expand');$('#maximize-terminal').setAttribute('aria-label',expanded?'Restore terminal':'Expand terminal');syncWorkspaceResize();};
$('#toggle-folder').onclick=()=>{const folder=$('#toggle-folder');const expanded=folder.getAttribute('aria-expanded')!=='true';folder.setAttribute('aria-expanded',String(expanded));$('#file-list').hidden=!expanded;folder.querySelector('[data-icon]').innerHTML=icon(expanded?'down':'next');};
$('#new-file').onclick=()=>dialog('Create a file','<label for="filename">Filename</label><input id="filename" placeholder="experiment.py"><button id="create-file" class="primary">Create file</button>');
document.addEventListener('click',e=>{if(e.target.id==='create-file'){const name=$('#filename').value.trim();if(!/^[a-zA-Z0-9_-]+\.(py|md|txt)$/.test(name)){toast('Use a .py, .md, or .txt filename without spaces.');return;}if(name in files){toast('A file with that name already exists.');return;}files[name]='';active=editorTabs.open(name);renderFiles();persist();$('#dialog').close();}});
document.addEventListener('input',e=>{if(e.target.id==='font-size'){const size=[12,14,16,24,32,48][Number(e.target.value)];$('.editor-surface').style.fontSize=`var(--type-${size})`;e.target.setAttribute('aria-valuetext',`${size} pixels`);fitEditorInput();}});
function renderSession() { const pill=$('#session-indicator .session-status'); if(pill?.dataset.state===session.state && session.state==='connected') pill.querySelector('[data-session-time]').textContent=formatTime(session.remaining); else $('#session-indicator').innerHTML = sessionStatus(session); setCommandAvailability($('#lesson-content'), session.state === 'connected'); }
function changeSession(event, elapsed = 1) {
  session = transitionSession(session, event, elapsed);
  renderSession();
  persist();
}
function connectSession() {
  clearTimeout(connectionTimeout);
  if (session.state === 'expired') return;
  changeSession('connect');
  connectionTimeout = setTimeout(() => changeSession(navigator.onLine ? 'connected' : 'disconnect'), 2500);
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
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#global-keyword').focus();}if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();persist();}});
bindSidebarResize($('.lab-layout'), $('#resize-instructions'));
const syncWorkspaceResize = bindWorkspaceResize($('.workspace'), $('#resize-workspace'));
workspaceViews = bindWorkspaceViews($('.workspace'), {getFiles:()=>files,baseline:initialFiles,terminals:terminalTabs});
renderLesson();renderFiles();renderSession();persist();
const stopSkeleton = bindInstructionSkeleton($('.lesson-panel'));
setTimeout(() => {
  const panel = $('.lesson-panel');
  stopSkeleton();
  const ide=$('.ide');
  ide.classList.remove('is-loading');
  ide.setAttribute('aria-busy','false');
  ide.querySelectorAll(':scope > [inert]').forEach(region=>{region.inert=false;});
  panel.classList.remove('is-loading');
  panel.setAttribute('aria-busy', 'false');
  panel.querySelectorAll('[inert]').forEach(region => { region.inert = false; });
}, 2500);
if (!forcedStatus) connectSession();


$('#session-indicator').addEventListener('click', event => {
  if (!event.target.closest('.session-restart')) return;
  dialog('Restart lab?', '<p>Start again from step 1 with a fresh 10-minute session. Your progress and file changes will be cleared.</p><div class="dialog-actions restart-dialog-actions"><button type="button" id="cancel-restart" autofocus>Cancel</button><button type="button" id="confirm-restart" class="primary">Restart lab</button></div>');
  $('#cancel-restart').focus();
});
document.addEventListener('click', event => {
  const button=event.target.closest('button');
  if (button?.id==='cancel-restart') $('#dialog').close();
  if (button?.id!=='confirm-restart') return;
  try {
    restarting=true;
    const url=resetSavedLab(localStorage, location.href);
    location.replace(url);
  } catch {
    restarting=false;
    $('#dialog').close();
    toast('Unable to restart the lab. Please try again.');
  }
});

bindLabMotion();
