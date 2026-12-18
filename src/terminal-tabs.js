import {icon} from './instructions.js?v=0.2.24';

export function createTerminalStore() {
  const tabs = [{id:1, label:'Terminal', history:[], historyIndex:0, draft:'', scroll:0}];
  let active = tabs[0];
  let nextId = 2;
  return {
    tabs,
    get active() { return active; },
    add() {
      const id = nextId++;
      active = {id, label:`Terminal ${id}`, history:[], historyIndex:0, draft:'', scroll:0};
      tabs.push(active);
      return active;
    },
    close(id) {
      const index = tabs.findIndex(tab => tab.id === id);
      if (index < 0 || id === 1) return false;
      const [closed] = tabs.splice(index, 1);
      if (active === closed) active = tabs[Math.min(index, tabs.length - 1)];
      closed.history.length = 0;
      closed.historyIndex = 0;
      closed.draft = '';
      closed.scroll = 0;
      return true;
    },
    select(id) {
      active = tabs.find(tab => tab.id === id) || active;
      return active;
    }
  };
}

export function bindTerminalTabs({list, addButton, output, input, onCreate, onChange}) {
  const panel=output.closest('.terminal-panel');
  const syncDocking=()=>panel.classList.toggle('is-prompt-docked',output.childElementCount>0&&output.scrollHeight>output.clientHeight+1);
  const sizeObserver=new ResizeObserver(syncDocking);
  sizeObserver.observe(output);
  sizeObserver.observe(panel);
  new MutationObserver(syncDocking).observe(output,{childList:true,subtree:true,characterData:true});
  syncDocking();
  const store = createTerminalStore();
  const buffers = new Map();
  function save() {
    store.active.draft = input.value;
    store.active.scroll = output.scrollTop;
    const buffer = document.createDocumentFragment();
    buffer.append(...output.childNodes);
    buffers.set(store.active.id, buffer);
  }
  function render(focus = false) {
    list.replaceChildren(...store.tabs.map(tab => {
      const container = document.createElement('div');
      container.className = `terminal-tab${tab === store.active ? ' active' : ''}`;
      container.dataset.terminal = String(tab.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.id = tab.id === 1 ? 'terminal-tab' : `terminal-tab-${tab.id}`;
      button.className = 'terminal-tab-select';
      button.dataset.terminal = String(tab.id);
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(tab === store.active));
      button.setAttribute('aria-controls', output.id);
      button.tabIndex = tab === store.active ? 0 : -1;
      const label = document.createElement('span');
      label.className = 'terminal-tab-label';
      button.textContent = tab.label;
      label.append(button);
      if (tab.id !== 1) {
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'terminal-tab-close';
        close.dataset.closeTerminal = String(tab.id);
        close.setAttribute('aria-label', `Close ${tab.label}`);
        close.innerHTML = icon('close');
        label.append(close);
      }
      container.append(label);
      return container;
    }));
    const selected = list.querySelector('[aria-selected="true"]');
    output.setAttribute('aria-labelledby', selected.id);
    input.value = store.active.draft;
    output.replaceChildren(buffers.get(store.active.id) || document.createDocumentFragment());
    output.scrollTop = store.active.scroll;
    selected.scrollIntoView({block:'nearest', inline:'nearest'});
    if (focus) selected.focus({preventScroll:true});
    onChange?.();
  }
  function select(id) {
    if (id === store.active.id) return;
    save();
    store.select(id);
    render(true);
  }
  addButton.addEventListener('click', () => {
    save();
    store.add();
    render(true);
    onCreate();
  });
  list.addEventListener('click', event => {
    const close = event.target.closest('[data-close-terminal]');
    if (close) {
      save();
      const id = Number(close.dataset.closeTerminal);
      store.close(id);
      buffers.delete(id);
      render(true);
      return;
    }
    const button = event.target.closest('[data-terminal]');
    if (button) select(Number(button.dataset.terminal));
  });
  list.addEventListener('keydown', event => {
    if (!event.target.closest('[role="tab"]')) return;
    const index = store.tabs.indexOf(store.active);
    const next = {ArrowLeft:(index + store.tabs.length - 1) % store.tabs.length, ArrowRight:(index + 1) % store.tabs.length, Home:0, End:store.tabs.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(store.tabs[next].id);
  });
  store.activate = select;
  render();
  return store;
}
