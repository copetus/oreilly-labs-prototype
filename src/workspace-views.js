import {escapeHTML} from './instructions.js?v=0.2.24';

export function searchWorkspaceFiles(files, query) {
  const needle = query.trim().toLowerCase();
  return needle ? Object.keys(files).filter(name => `${name}\n${files[name]}`.toLowerCase().includes(needle)) : [];
}
export const changedWorkspaceFiles = (files, baseline) => Object.keys(files).filter(name => files[name] !== baseline[name]);

export function bindWorkspaceViews(workspace, {getFiles, baseline, terminals}) {
  const panel = workspace.querySelector('.explorer');
  const controls = [...workspace.querySelectorAll('[data-workspace-view]')];
  const sections = [...panel.querySelectorAll('[data-workspace-pane]')];
  const input = panel.querySelector('#workspace-search');
  let current = 'explorer';
  const titles = {explorer:'EXPLORER',search:'SEARCH',source:'SOURCE CONTROL',terminal:'TERMINAL',settings:'SETTINGS'};
  function rows(names) {
    return names.map(name => `<button type="button" data-file="${escapeHTML(name)}">${escapeHTML(name)}</button>`).join('');
  }
  function refresh() {
    const files = getFiles();
    panel.querySelector('#workspace-search-results').innerHTML = rows(searchWorkspaceFiles(files, input.value)) || (input.value.trim() ? '<p>No results</p>' : '');
    panel.querySelector('#workspace-changes').innerHTML = rows(changedWorkspaceFiles(files, baseline)) || '<p>No changes</p>';
    panel.querySelector('#workspace-terminals').innerHTML = terminals.tabs.map(tab => `<button type="button" data-workspace-terminal="${tab.id}"${tab===terminals.active?' aria-current="true"':''}>${escapeHTML(tab.label)}</button>`).join('');
  }
  function show(view) {
    if (!(view in titles)) return;
    current = view;
    workspace.classList.remove('hide-explorer');
    workspace.classList.add('explorer-open');
    panel.setAttribute('aria-label', titles[view]);
    panel.querySelector('#workspace-view-title').textContent = titles[view];
    panel.querySelector('#new-file').hidden = view !== 'explorer';
    sections.forEach(section => { section.hidden = section.dataset.workspacePane !== view; });
    controls.forEach(control => {
      const active = control.dataset.workspaceView === view;
      control.classList.toggle('active', active);
      control.setAttribute('aria-pressed', String(active));
    });
    refresh();
    if (view === 'search') input.focus({preventScroll:true});
  }
  controls.forEach(control => control.addEventListener('click', () => show(control.dataset.workspaceView)));
  input.addEventListener('input', refresh);
  panel.querySelector('#workspace-terminals').addEventListener('click', event => {
    const button = event.target.closest('[data-workspace-terminal]');
    if (!button) return;
    terminals.activate(Number(button.dataset.workspaceTerminal));
    workspace.querySelector('#command').focus({preventScroll:true});
  });
  show(current);
  // Keep the initial responsive auto-collapse rather than forcing the sidebar open.
  workspace.classList.remove('explorer-open');
  return {show, refresh};
}
