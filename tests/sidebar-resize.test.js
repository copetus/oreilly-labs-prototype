import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSidebarResize} from '../src/sidebar-resize.js';

test('drag capture, keyboard limits and compact layouts share the resize contract',()=>{
  const originalMedia=globalThis.matchMedia, originalObserver=globalThis.ResizeObserver;
  const media={matches:false,addEventListener:(_,fn)=>{media.change=fn;}};
  globalThis.matchMedia=()=>media;
  globalThis.ResizeObserver=class{observe(){}};
  try {
    let width=350, captured;
    const handlers={}, attributes={}, classes=new Set();
    const separator={addEventListener:(type,fn)=>{handlers[type]=fn;},setAttribute:(key,value)=>{attributes[key]=value;},setPointerCapture:id=>{captured=id;}};
    const layout={style:{setProperty:(_,value)=>{width=parseFloat(value);}},classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)},getBoundingClientRect:()=>({left:20}),querySelector:()=>({getBoundingClientRect:()=>({width})})};
    bindSidebarResize(layout,separator);
    const event={button:0,pointerId:7,preventDefault(){}};
    handlers.pointerdown(event);
    assert.equal(captured,7);
    handlers.pointermove({...event,clientX:900});
    assert.equal(width,400);
    handlers.pointermove({...event,clientX:120});
    assert.equal(width,330);
    handlers.pointermove({...event,clientX:382});
    assert.equal(width,362);
    handlers.pointercancel();
    handlers.pointermove({...event,clientX:500});
    assert.equal(width,362);
    assert.equal(classes.size,0);
    handlers.keydown({key:'End',preventDefault(){}});
    assert.equal(attributes['aria-valuenow'],'400');
    media.matches=true;media.change();
    assert.equal(separator.hidden,true);
    handlers.keydown({key:'Home',preventDefault(){}});
    assert.equal(width,400);
  } finally {
    globalThis.matchMedia=originalMedia;
    globalThis.ResizeObserver=originalObserver;
  }
});
