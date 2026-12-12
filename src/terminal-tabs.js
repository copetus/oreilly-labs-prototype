export function createTerminalStore() {
  const tabs = [{id:1, label:'Terminal', history:[], historyIndex:0, draft:'', scroll:0}];
  let active = tabs[0];
  return {
    tabs,
    get active() { return active; },
    add() {
      active = {id:tabs.length + 1, label:`Terminal ${tabs.length + 1}`, history:[], historyIndex:0, draft:'', scroll:0};
      tabs.push(active);
      return active;
    },
    select(id) {
      active = tabs.find(tab => tab.id === id) || active;
      return active;
    }
  };
}

export function bindTerminalTabs({list, addButton, output, input, onCreate}) {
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
      const button = document.createElement('button');
      button.type = 'button';
      button.id = tab.id === 1 ? 'terminal-tab' : `terminal-tab-${tab.id}`;
      button.className = `terminal-tab${tab === store.active ? ' active' : ''}`;
      button.dataset.terminal = String(tab.id);
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(tab === store.active));
      button.setAttribute('aria-controls', output.id);
      button.tabIndex = tab === store.active ? 0 : -1;
      const label = document.createElement('span');
      label.className = 'terminal-tab-label';
      label.textContent = tab.label;
      button.append(label);
      return button;
    }));
    const selected = list.querySelector('[aria-selected="true"]');
    output.setAttribute('aria-labelledby', selected.id);
    input.value = store.active.draft;
    output.replaceChildren(buffers.get(store.active.id) || document.createDocumentFragment());
    output.scrollTop = store.active.scroll;
    selected.scrollIntoView({block:'nearest', inline:'nearest'});
    if (focus) selected.focus({preventScroll:true});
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
    const button = event.target.closest('[data-terminal]');
    if (button) select(Number(button.dataset.terminal));
  });
  list.addEventListener('keydown', event => {
    const index = store.tabs.indexOf(store.active);
    const next = {ArrowLeft:(index + store.tabs.length - 1) % store.tabs.length, ArrowRight:(index + 1) % store.tabs.length, Home:0, End:store.tabs.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(store.tabs[next].id);
  });
  render();
  return store;
}
