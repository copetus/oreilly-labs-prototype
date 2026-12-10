import {renderBlocks, commandAction, editorAction, codeBlock, taskAlert, feedbackAction, keyboardHint, navigationAction, bindInstructionActions, escapeHTML, icon, renderIcons} from './instructions.js?v=0.2.24';
renderIcons(document);
const yaml = `apiVersion: v1
kind: Pod
metadata:
  name: app-consuming-pvc
spec:
  volumes:
    - name: app-storage
      persistentVolumeClaim:
        claimName: my-claim
  containers:
    - image: alpine
      name: app
      command: ["/bin/sh"]
      volumeMounts:
        - mountPath: "/mnt/data"
          name: app-storage
  restartPolicy: Never`;
const card = (title, body) => `<section class="component-card"><h2>${title}</h2>${body}</section>`;
const states = render => `<details><summary>Compare interaction states</summary><div class="state-examples">${['hover','focus','pressed'].map(state=>`<div><span class="state-label">${state}</span>${render().replace('<button ', `<button tabindex="-1" data-preview-state="${state}" `)}</div>`).join('')}</div></details>`;
document.querySelector('#component-examples').innerHTML =
  card('Task validation',`${taskAlert()}<p class="component-description">Shown above the instruction body when a required task is incomplete. The learner stays on the current step.</p><button class="instruction-navigation" id="demo-warning">Show task warning</button><div id="demo-task-message"></div>`) +
  card('Command action',`${commandAction('python explore.py')}<p class="component-description">Runs the command in the mock terminal. Disabled commands cannot be activated.</p>${commandAction('python explore.py',{disabled:true})}<div class="component-status" id="command-result" role="status"></div>${states(()=>commandAction('python explore.py'))}`) +
  card('Copy to Editor',`${editorAction(yaml,'pod.yaml')}<p class="component-description">Copies into the selected lab file and confirms “Copied to Editor”. This is separate from the system clipboard.</p><textarea id="editor-preview" aria-label="Example editor" spellcheck="false" placeholder="Copied content appears here"></textarea>${states(()=>editorAction(yaml,'pod.yaml'))}`) +
  card('Feedback',`${feedbackAction()}<p class="component-description">A light gray background indicates hover. Keyboard focus remains clearly visible.</p><div id="feedback-preview" hidden><label for="demo-feedback">Your feedback</label><textarea id="demo-feedback"></textarea><p class="component-description">Example only; this form does not submit feedback.</p></div>`) +
  card('Syntax-highlighted code and clipboard copy',`${codeBlock(yaml,{language:'yaml'})}<p class="component-description">Hover or focus the copy icon for “Copy Code”. Successful clipboard copying temporarily changes the tooltip to “Copied!”.</p>`) +
  card('Keyboard hints and navigation',`${keyboardHint(['Ctrl','C'],'Copy keyboard shortcut')}<p class="component-description">A semantic keyboard hint; normal text selection and browser copy behavior are preserved.</p><div class="navigation-examples">${navigationAction({label:'Previous',previous:true})}${navigationAction()}${navigationAction({label:'Finish',finish:true})}</div><div class="component-status" id="navigation-result" role="status"></div>`) +
  card('Block quote',renderBlocks([{type:'quote',text:'The minimum recommended configuration for a replica set is a three-member set—one primary and two secondary members.'}])) +
  card('Compose a lesson from data',renderBlocks([{type:'paragraph',parts:['Inspect the ',{code:'StorageClass'},' and copy this example into your mock lab.']},{type:'command',command:'kubectl get storageclass'},{type:'code',code:'kind: PersistentVolumeClaim\nmetadata:\n  name: my-claim',language:'yaml',editorFile:'pvc.yaml'}]));
let timeout;
function notify(text,kind='') { const toast=document.querySelector('#toast');toast.className=`visible ${kind}`;toast.innerHTML=(kind==='success'?icon('check'):'')+escapeHTML(text);clearTimeout(timeout);timeout=setTimeout(()=>toast.classList.remove('visible'),2200); }
bindInstructionActions(document,{
  runCommand: command=>{document.querySelector('#command-result').textContent=`Simulated command sent: ${command}`;notify('Command sent to mock terminal');},
  copyToEditor:(text,file)=>{document.querySelector('#editor-preview').value=text;document.querySelector('#editor-preview').setAttribute('aria-label',`Example editor: ${file}`);},
  notify
});
document.querySelector('#demo-warning').onclick=()=>{document.querySelector('#demo-task-message').innerHTML=taskAlert();};
document.querySelector('[data-dialog="feedback"]').onclick=()=>{const preview=document.querySelector('#feedback-preview');preview.hidden=!preview.hidden;if(!preview.hidden)document.querySelector('#demo-feedback').focus();};
document.querySelectorAll('.navigation-examples button').forEach(button=>button.onclick=()=>{document.querySelector('#navigation-result').textContent=`${button.textContent.trim()} selected`;});
