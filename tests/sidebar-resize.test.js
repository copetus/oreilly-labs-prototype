import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSidebarResize} from '../src/sidebar-resize.js';

test('drag capture, elastic limits, rebound, keyboard and compact layouts share the resize contract',t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const originalMedia=globalThis.matchMedia, originalObserver=globalThis.ResizeObserver;
  const media={matches:false,addEventListener:(_,fn)=>{media.change=fn;}};
  globalThis.matchMedia=()=>media;
  globalThis.ResizeObserver=class{observe(){}};
  try {
    let width=350, captured;
    const handlers={}, attributes={}, styles={}, classes=new Set();
    const separator={addEventListener:(type,fn)=>{handlers[type]=fn;},setAttribute:(key,value)=>{attributes[key]=value;},setPointerCapture:id=>{captured=id;}};
    const layout={style:{setProperty:(name,value)=>{styles[name]=value;if(name==='--instructions-width')width=parseFloat(value);}},classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)},getBoundingClientRect:()=>({left:20}),querySelector:()=>({getBoundingClientRect:()=>({width})})};
    bindSidebarResize(layout,separator);
    const event={button:0,pointerId:7,clientX:374,preventDefault(){}};
    handlers.pointerdown(event);
    assert.equal(captured,7);
    handlers.pointermove({...event,clientX:374});
    assert.equal(width,350);
    handlers.pointermove({...event,clientX:900});
    assert.ok(width>600 && width<624);
    assert.equal(attributes['aria-valuenow'],'600');
    assert.ok(parseFloat(styles['--resize-resistance'])>0);
    assert.ok(parseFloat(styles['--resize-resistance'])<24);
    handlers.pointerup();
    assert.equal(width,600);
    assert.equal(styles['--resize-resistance'],'0px');
    assert.ok(classes.has('is-rebounding'));
    handlers.lostpointercapture();
    assert.ok(classes.has('is-rebounding'));
    t.mock.timers.tick(220);
    assert.equal(classes.size,0);
    handlers.pointerdown({...event,clientX:624});
    handlers.pointermove({...event,clientX:120});
    assert.ok(width<330 && width>306);
    assert.equal(attributes['aria-valuenow'],'330');
    assert.ok(parseFloat(styles['--resize-resistance'])<0);
    assert.ok(parseFloat(styles['--resize-resistance'])>-24);
    handlers.pointermove({...event,clientX:386});
    assert.equal(width,362);
    handlers.pointercancel();
    handlers.pointermove({...event,clientX:500});
    assert.equal(width,362);
    assert.equal(classes.size,0);
    handlers.keydown({key:'End',preventDefault(){}});
    assert.equal(attributes['aria-valuenow'],'600');
    media.matches=true;media.change();
    assert.equal(separator.hidden,true);
    handlers.keydown({key:'Home',preventDefault(){}});
    assert.equal(width,600);
  } finally {
    globalThis.matchMedia=originalMedia;
    globalThis.ResizeObserver=originalObserver;
  }
});
