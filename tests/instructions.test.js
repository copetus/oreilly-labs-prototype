import test from 'node:test';
import assert from 'node:assert/strict';
import {renderBlocks, codeBlock, commandAction, highlightCode, bindInstructionActions, setCommandAvailability} from '../src/instructions.js';
test('lesson prose, code and command values cannot inject markup',()=>{
  const value='"><img src=x onerror=alert(1)>';
  for(const html of [renderBlocks([{type:'paragraph',text:value}]),codeBlock(value,{language:'yaml'}),commandAction(value)]) {
    assert.ok(!html.includes('<img'));
    assert.match(html,/&lt;img/);
  }
});
test('clipboard and editor controls carry the exact source and target independently',()=>{
  const html=codeBlock('print("hi")\n',{language:'python',editorFile:'demo.py'});
  assert.match(html,/data-instruction-action="clipboard"/);
  assert.match(html,/data-instruction-action="editor"/);
  assert.match(html,/data-file="demo.py"/);
  assert.match(html,/aria-label="Copy code"/);
  assert.match(html,/role="tooltip"/);
  assert.match(commandAction('ls',{disabled:true}),/ disabled/);
});
test('YAML keys and strings receive different syntax styles',()=>{
  const html=highlightCode('kind: Pod\ncommand: ["/bin/sh"]','yaml');
  assert.match(html,/instruction-token-keyword">kind/);
  assert.match(html,/instruction-token-string">&quot;\/bin\/sh/);
});
test('clipboard rejection reports a failure without a false copied confirmation',async()=>{
  let click;
  const root={contains:()=>true,addEventListener:(_,handler)=>{click=handler;},removeEventListener:()=>{}};
  const notifications=[];
  const dispose=bindInstructionActions(root,{
    clipboard:async()=>{throw new Error('Permission denied');},
    notify:(...message)=>notifications.push(message)
  });
  const button={dataset:{instructionAction:'clipboard',value:'example'},disabled:false};
  await click({target:{closest:()=>button}});
  assert.equal(notifications.length,1);
  assert.equal(notifications[0][1],'error');
  assert.match(notifications[0][0],/Could not copy/);
  dispose();
});

test('resource readiness disables execution and removes/restores exactly one affordance',async()=>{
  let arrow = true, executions = 0, click;
  const button = {
    disabled:false, dataset:{instructionAction:'command',value:'python explore.py'},
    querySelector:()=>arrow ? {remove:()=>{arrow=false;}} : null,
    insertAdjacentHTML:()=>{assert.equal(arrow,false);arrow=true;}
  };
  const root = {querySelectorAll:()=>[button],contains:()=>true,addEventListener:(_,fn)=>{click=fn;},removeEventListener:()=>{}};
  const dispose=bindInstructionActions(root,{runCommand:()=>executions++,notify:()=>{}});
  const event={target:{closest:()=>button}};
  setCommandAvailability(root,false);
  await click(event);
  assert.equal(executions,0);
  assert.equal(arrow,false);
  setCommandAvailability(root,true);
  setCommandAvailability(root,true);
  await click(event);
  assert.equal(executions,1);
  assert.equal(arrow,true);
  setCommandAvailability(root,false);
  await click(event);
  assert.equal(executions,1);
  assert.doesNotMatch(commandAction('ls',{disabled:true}),/<svg/);
  dispose();
});

test('quote excerpts cannot introduce markup',()=>{
  assert.match(renderBlocks([{type:'quote',text:'<script>example</script>'}]),/&lt;script&gt;/);
});

test('clipboard feedback waits for the write and preserves the exact source',async()=>{
  let click, resolveWrite, written;
  const feedback=[], classes=new Set(), tooltip={textContent:'Copy Code'}, labels={};
  const button={dataset:{instructionAction:'clipboard',value:'line 1\nline 2\n'},isConnected:true,
    classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)},
    setAttribute:(key,value)=>{labels[key]=value;},parentElement:{querySelector:()=>tooltip}};
  const root={contains:()=>true,addEventListener:(_,fn)=>{click=fn;},removeEventListener:()=>{}};
  const dispose=bindInstructionActions(root,{
    clipboard:text=>{written=text;return new Promise(resolve=>{resolveWrite=resolve;});},
    notify:message=>feedback.push(message)
  });
  const operation=click({target:{closest:()=>button}});
  assert.equal(written,button.dataset.value);
  assert.equal(feedback.length,0);
  assert.equal(classes.size,0);
  resolveWrite();
  await operation;
  assert.equal(tooltip.textContent,'Copied!');
  assert.equal(labels['aria-label'],'Code copied');
  assert.ok(classes.has('is-copied'));
  dispose();
});
