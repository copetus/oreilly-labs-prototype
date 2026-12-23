import './global-header.js?v=0.4.92';
import {sandboxes,sandboxFiles,executeSandbox} from './sandbox-data.js?v=0.4.189';
import {icon,renderIcons,escapeHTML as escape,highlightCode} from './instructions.js?v=0.3.29';
import {createEditorTabs} from './editor-tabs.js?v=0.3.23';
import {bindEditorInputSize} from './editor-input-size.js?v=0.3.24';
import {bindTerminalTabs} from './terminal-tabs.js?v=0.4.15';
import {bindWorkspaceResize} from './workspace-resize.js?v=0.3.89';
import {bindWorkspaceViews} from './workspace-views.js?v=0.3.26';
import {startSession,transitionSession,sessionStatus,formatTime} from './session.js?v=0.3.29';
const $=selector=>document.querySelector(selector);
const requested=new URLSearchParams(location.search).get('topic');
const id=Object.hasOwn(sandboxes,requested)?requested:'python',config=sandboxes[id];
let version=config.versions[0];
try{const savedVersion=localStorage.getItem(`oreilly-sandbox-${id}-version`);if(config.versions.includes(savedVersion))version=savedVersion;}catch{}
const storageKey=()=>`oreilly-sandbox-${id}-${version}`;
let baseline,files,editorTabs,active,views;
let resources=[];
let session=startSession({state:'connected'});
let lastTick=Date.now();
renderIcons(document);
$('#sandbox-logo').src=config.logoSrc||`src/assets/topics/${id}.svg`;
$('#sandbox-name').textContent=config.name;
const detailHref=`./sandbox-detail.html?topic=${id}`;
$('.sandbox-controls a[aria-label="Close sandbox"]').href=detailHref;
$('#workspace-folder').textContent=`${id}-sandbox`;
$('#toggle-folder').innerHTML=`<span data-icon="down" aria-hidden="true">${icon('down')}</span>${escape(id.toUpperCase())}-SANDBOX`;
$('#sandbox-version-label').textContent=`v${version}`;
$('#sandbox-version-menu').innerHTML=config.versions.map(value=>`<button type="button" role="option" aria-selected="${value===version}" data-version="${value}"><span class="version-check">${value===version?icon('check'):''}</span>v${value}</button>`).join('');
$('#sandbox-info-description').textContent=`${config.name} · ${version}`;
for(const [triggerId,panelId] of [['sandbox-version','sandbox-version-menu'],['sandbox-warnings','sandbox-warnings-panel'],['sandbox-info','sandbox-info-panel']]){
  const trigger=$(`#${triggerId}`),panel=$(`#${panelId}`);
  const position=()=>{const rect=trigger.getBoundingClientRect();panel.style.left=`${Math.max(8,Math.min(rect.left,innerWidth-panel.offsetWidth-8))}px`;panel.style.top=`${Math.max(8,Math.min(rect.bottom+8,innerHeight-panel.offsetHeight-8))}px`;};
  panel.addEventListener('toggle',event=>{const open=event.newState==='open';trigger.setAttribute('aria-expanded',String(open));if(open){position();if(panelId==='sandbox-version-menu')panel.querySelector('[aria-selected=true]').focus();}});
  window.addEventListener('resize',()=>{if(panel.matches(':popover-open'))position();});
  panel.addEventListener('keydown',event=>{if(event.key==='Escape')trigger.focus();});
}
$('#sandbox-version-menu').addEventListener('keydown',event=>{
  const options=[...event.currentTarget.querySelectorAll('[role=option]')],index=options.indexOf(document.activeElement);
  const next={ArrowDown:(index+1)%options.length,ArrowUp:(index+options.length-1)%options.length,Home:0,End:options.length-1}[event.key];
  if(next!==undefined){event.preventDefault();options[next].focus();}
});
$('#sandbox-version').addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();$('#sandbox-version-menu').showPopover();}});
document.title=`${config.name} Sandbox | O’Reilly Interactive`;
const fit=bindEditorInputSize({editor:$('#editor'),highlight:$('#highlighted-code'),container:$('.code-stack')});
function persist(){try{localStorage.setItem(storageKey(),JSON.stringify({files,active,openFiles:editorTabs.openFiles}));localStorage.setItem(`oreilly-sandbox-${id}-version`,version);}catch{}}
function load(){
  baseline=sandboxFiles(id,version);
  let saved;try{saved=JSON.parse(localStorage.getItem(storageKey()));}catch{}
  files={...baseline};
  if(saved?.files&&typeof saved.files==='object')for(const [name,value] of Object.entries(saved.files))if(typeof value==='string'&&/^[\w.-]+$/.test(name))files[name]=value;
  editorTabs=createEditorTabs(files,saved||{openFiles:[config.file],active:config.file});active=editorTabs.active;
  resources=[];
}
function code(){const text=$('#editor').value;$('#highlighted-code').innerHTML=highlightCode(text,active?.endsWith('.py')?'python':active?.endsWith('.yaml')?'yaml':'text');$('#line-numbers').innerHTML=text.split('\n').map((_,index)=>index+1).join('<br>');fit();}
function renderFiles(){
  const fileIcon=name=>`<span class="file-icon">${icon(/\.(py|scala|swift|cs)$/.test(name)?'code':'text')}</span>`;
  $('#file-list').innerHTML=Object.keys(files).map(name=>`<button data-file="${escape(name)}" class="${active===name?'selected':''}">${fileIcon(name)}${escape(name)}</button>`).join('');
  $('#editor-tabs').innerHTML=editorTabs.openFiles.map((name,index)=>`<div class="editor-file-tab ${active===name?'selected':''}"><button type="button" role="tab" id="file-tab-${index}" aria-selected="${active===name}" aria-controls="editor" aria-label="${escape(name)}" tabindex="${active===name?0:-1}" data-file="${escape(name)}" class="editor-file-select">${fileIcon(name)}<span class="editor-file-name">${escape(name)}</span><span class="editor-file-dirty" aria-hidden="true">${files[name]!==baseline[name]?'•':''}</span></button><button type="button" class="editor-file-close" data-close-file="${escape(name)}" aria-label="Close ${escape(name)}">${icon('close')}</button></div>`).join('');
  $('.editor-area').classList.toggle('is-editor-empty',!active);$('#breadcrumb-file').textContent=active||'';$('#editor').disabled=!active;$('#editor').value=active?files[active]:'';code();views?.refresh();
}
function output(text,kind=''){if(!text)return;const row=document.createElement('div');row.textContent=text;row.className=kind;$('#terminal-output').append(row);$('#terminal-output').scrollTop=$('#terminal-output').scrollHeight;}
load();
const terminals=bindTerminalTabs({list:$('#terminal-tabs'),addButton:$('#add-terminal'),output:$('#terminal-output'),input:$('#command'),onCreate:()=>{},onChange:()=>views?.refresh()});
const syncResize=bindWorkspaceResize($('.workspace'),$('#resize-workspace'));
views=bindWorkspaceViews($('.workspace'),{getFiles:()=>files,baseline,terminals});
function run(command){
  if(!command.trim()||session.state!=='connected')return;
  terminals.active.history.push(command);terminals.active.historyIndex=terminals.active.history.length;
  output(`$ ${command}`,'command-line');
  const result=executeSandbox(command,{id,version,files,resources});
  if(result.clear)$('#terminal-output').replaceChildren();else output(result.output,result.error?'error':'');
  if(result.filesChanged){renderFiles();persist();}
  $('#command').value='';
}
$('#terminal-form').onsubmit=event=>{event.preventDefault();run($('#command').value);};
$('#command').onkeydown=event=>{if(event.key==='ArrowUp'||event.key==='ArrowDown'){event.preventDefault();const terminal=terminals.active;terminal.historyIndex=Math.max(0,Math.min(terminal.history.length,terminal.historyIndex+(event.key==='ArrowUp'?-1:1)));event.target.value=terminal.history[terminal.historyIndex]||'';}};
$('.workspace').addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.file){active=editorTabs.open(button.dataset.file);renderFiles();persist();}
  if(button.dataset.closeFile){active=editorTabs.close(button.dataset.closeFile);renderFiles();persist();$('#editor-tabs [aria-selected=true]')?.focus();}
});
$('#editor-tabs').onkeydown=event=>{if(!event.target.matches('[role=tab]'))return;const names=editorTabs.openFiles,index=names.indexOf(event.target.dataset.file);const next={ArrowRight:(index+1)%names.length,ArrowLeft:(index+names.length-1)%names.length,Home:0,End:names.length-1}[event.key];if(next===undefined)return;event.preventDefault();active=editorTabs.open(names[next]);renderFiles();persist();$('#editor-tabs [aria-selected=true]')?.focus();};
$('#editor').oninput=()=>{if(!active)return;files[active]=$('#editor').value;code();views.refresh();persist();const tab=[...$('#editor-tabs [data-file]')].find(el=>el.dataset.file===active);if(tab)tab.querySelector('.editor-file-dirty').textContent=files[active]!==baseline[active]?'•':'';};
$('#editor').onscroll=()=>{$('#highlighted-code').scrollTop=$('#editor').scrollTop;$('#highlighted-code').scrollLeft=$('#editor').scrollLeft;$('#line-numbers').scrollTop=$('#editor').scrollTop;};
let editorTabNavigation=false;
$('#editor').onkeydown=event=>{if(event.key==='Escape')editorTabNavigation=true;if(event.key==='Tab'&&!event.shiftKey&&!editorTabNavigation){event.preventDefault();const editor=event.target;editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');editor.dispatchEvent(new Event('input'));}if(event.key==='Tab')editorTabNavigation=false;if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();run(id==='python'?`python ${active}`:id==='scala'?`scala ${active}`:id==='swift'?`swift ${active}`:id==='dotnet'?'dotnet run':id==='kubernetes'?`kubectl apply -f ${active}`:'az group list');}};
$('#maximize-terminal').onclick=()=>{const expanded=$('.workspace').classList.toggle('terminal-expanded');$('#maximize-terminal').innerHTML=icon(expanded?'collapse':'expand');$('#maximize-terminal').setAttribute('aria-label',expanded?'Restore terminal':'Expand terminal');syncResize();};
$('#toggle-folder').onclick=()=>{const expanded=$('#toggle-folder').getAttribute('aria-expanded')!=='true';$('#toggle-folder').setAttribute('aria-expanded',String(expanded));$('#file-list').hidden=!expanded;$('#toggle-folder [data-icon]').innerHTML=icon(expanded?'down':'next');};
$('#font-size').oninput=event=>{const size=[12,14,16,24,32,48][Number(event.target.value)];$('.editor-surface').style.fontSize=`var(--type-${size})`;event.target.setAttribute('aria-valuetext',`${size} pixels`);fit();};
function dialog(title,body){$('#dialog-content').innerHTML=`<h2>${escape(title)}</h2>${body}`;$('#dialog').showModal();}
$('#new-file').onclick=()=>dialog('Create a file','<form id="create-file-form"><label for="filename">Filename</label><input id="filename" required pattern="[A-Za-z0-9_.-]+"><div class="dialog-actions"><button type="button" data-cancel>Cancel</button><button type="submit" class="primary">Create file</button></div></form>');
$('#dialog-content').addEventListener('submit',event=>{if(event.target.id!=='create-file-form')return;event.preventDefault();const name=$('#filename').value.trim();if(!/^[\w.-]+$/.test(name))return;if(!Object.hasOwn(files,name))files[name]='';active=editorTabs.open(name);renderFiles();persist();$('#dialog').close();});
$('#dialog-content').onclick=event=>{if(event.target.closest('[data-cancel]'))$('#dialog').close();if(event.target.closest('#confirm-sandbox-restart')){try{localStorage.removeItem(storageKey());}catch{}location.reload();}};

function renderSession(){const pill=$('#session-indicator .session-status');if(pill?.dataset.state===session.state&&session.state==='connected')pill.querySelector('[data-session-time]').textContent=formatTime(session.remaining);else $('#session-indicator').innerHTML=sessionStatus(session).replaceAll('Restart lab','Restart sandbox');$('#command').disabled=session.state!=='connected';}
$('#session-indicator').onclick=event=>{if(event.target.closest('.session-restart'))dialog('Restart sandbox?','<p>Restore the original files and start a fresh 10-minute session.</p><div class="dialog-actions"><button type="button" data-cancel>Cancel</button><button type="button" id="confirm-sandbox-restart" class="primary">Restart sandbox</button></div>');};
window.addEventListener('offline',()=>{session=transitionSession(session,'disconnect');renderSession();});
window.addEventListener('online',()=>{session=transitionSession(session,'connected');renderSession();});
setInterval(()=>{const now=Date.now(),elapsed=Math.floor((now-lastTick)/1000);if(!elapsed)return;lastTick=now;session=transitionSession(session,'tick',elapsed);renderSession();},1000);
$('#sandbox-version-menu').onclick=event=>{const option=event.target.closest('[data-version]');if(!option)return;if(option.dataset.version===version){$('#sandbox-version-menu').hidePopover();$('#sandbox-version').focus();return;}persist();const url=new URL(location.href);url.searchParams.set('topic',id);try{localStorage.setItem(`oreilly-sandbox-${id}-version`,option.dataset.version);}catch{}location.href=url.href;};
renderFiles();renderSession();
const ide=$('.ide');
ide.querySelectorAll(':scope > :not(.ide-loading)').forEach(region=>{region.inert=true;});
setTimeout(()=>{
  ide.classList.remove('is-loading');
  ide.setAttribute('aria-busy','false');
  const regions=[...ide.querySelectorAll(':scope > :not(.ide-loading)')];
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    regions.forEach(region=>{region.inert=false;});
  }else{
    const reveal=(element,delay)=>element.animate([{opacity:0},{opacity:1}],{duration:180,delay,easing:'ease-out',fill:'backwards'});
    regions.forEach((region,index)=>{
      const delay=index*60;
      const paneAnimation=reveal(region,delay);
      const content=[...region.querySelectorAll(':scope > button,.explorer-title,#toggle-folder,#file-list > button,.outline,#editor-tabs > .editor-file-tab,.breadcrumbs,.editor-surface')];
      const animations=[paneAnimation,...content.map((element,item)=>reveal(element,delay+60+Math.min(item,5)*30))];
      Promise.allSettled(animations.map(animation=>animation.finished)).then(()=>{region.inert=false;});
    });
  }
  fit();
},2500);
$('#command').placeholder=`${config.name} ${version} sandbox`;

// Prepare the destination behind the opaque workspace, ready to reveal on exit.
let destinationPreview,previewReady;
function prepareDestinationPreview(){
  if(destinationPreview)return previewReady;
  destinationPreview=document.createElement('iframe');
  destinationPreview.className='sandbox-destination-preview';
  destinationPreview.title=`${config.name} sandbox detail preview`;
  destinationPreview.tabIndex=-1;
  destinationPreview.inert=true;
  destinationPreview.setAttribute('aria-hidden','true');
  previewReady=new Promise(resolve=>{
    const ready=event=>{
      if(event.source!==destinationPreview.contentWindow||event.data!=='sandbox-detail-preview-ready')return;
      window.removeEventListener('message',ready);
      resolve();
    };
    window.addEventListener('message',ready);
    const loaded=()=>{window.removeEventListener('message',ready);resolve();};
    destinationPreview.addEventListener('load',loaded,{once:true});
    destinationPreview.addEventListener('error',loaded,{once:true});
  });
  destinationPreview.src=`${detailHref}&transitionPreview=1`;
  document.body.prepend(destinationPreview);
  return previewReady;
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(prepareDestinationPreview,600);

// The brand link goes directly home; save this workspace before leaving.
$('.shared-global-header .brand').addEventListener('click',persist);

// Fade the environment away over its detail screen.
let closingSandbox=false;
$('.sandbox-controls a[aria-label="Close sandbox"]').addEventListener('click',async event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(closingSandbox)return;
  closingSandbox=true;
  persist();
  document.querySelectorAll('.sandbox-popover:popover-open').forEach(panel=>panel.hidePopover());
  const surfaces=[$('.sandbox-control-bar'),$('.workspace')];
  const animations=surfaces.flatMap(surface=>surface.getAnimations()).filter(animation=>animation.animationName==='sandbox-enter');
  let destination=event.currentTarget.href;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    surfaces.forEach(surface=>{surface.inert=true;});
    await prepareDestinationPreview();
    document.body.classList.add('is-exiting-sandbox');
    const started=Date.now();
    destinationPreview.contentWindow.postMessage({type:'sandbox-detail-preview-enter',started},location.origin);
    const returnUrl=new URL(destination);returnUrl.searchParams.set('revealStarted',String(started));
    destination=returnUrl.href;
    animations.forEach(animation=>{
      // Keep the layout stationary while revealing the destination.
      const style=getComputedStyle(animation.effect.target);
      animation.effect.setKeyframes([{opacity:style.opacity},{opacity:0}]);
      animation.effect.updateTiming({duration:180,easing:'cubic-bezier(0,0,.2,1)',direction:'normal'});
      animation.currentTime=0;
      animation.playbackRate=1;
      animation.play();
    });
    await Promise.allSettled(animations.map(animation=>animation.finished));
  }
  location.assign(destination);
});
