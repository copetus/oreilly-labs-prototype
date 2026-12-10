import test from 'node:test';
import assert from 'node:assert/strict';
import {renderBlocks, codeBlock, commandAction, highlightCode, bindInstructionActions} from '../src/instructions.js';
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
