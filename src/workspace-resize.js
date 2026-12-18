// Keep both panes usable; reduce the minimum proportionally in short workspaces.
export function workspaceSplit(height, requested, elastic = false, statusHeight = 24) {
  const available = Math.max(0, height - statusHeight);
  const minimum = Math.min(120, available * .3);
  const value = Math.min(available - minimum, Math.max(minimum, requested));
  const excess = requested - value;
  const resistance = elastic ? Math.sign(excess) * Math.min(24, minimum / 3) * (1 - Math.exp(-Math.abs(excess) / 120)) : 0;
  return {available, minimum, value, visual: value + resistance};
}

export function bindWorkspaceResize(workspace, separator) {
  const ide = workspace.querySelector('.ide');
  const statusHeight = () => workspace.querySelector('.status-bar').offsetHeight;
  let pointer, grabOffset = 0, ratio = 2 / 3, resistance = false, reboundTimer;
  function update(requested, elastic = false) {
    const split = workspaceSplit(workspace.offsetHeight, requested, elastic, statusHeight());
    ratio = split.available ? split.value / split.available : 2 / 3;
    resistance = split.visual !== split.value;
    workspace.style.setProperty('--ide-share', split.available ? String(split.visual / split.available) : String(ratio));
    const percentage = value => String(Math.round(split.available ? value / split.available * 100 : 50));
    separator.setAttribute('aria-valuemin', percentage(split.minimum));
    separator.setAttribute('aria-valuemax', percentage(split.available - split.minimum));
    separator.setAttribute('aria-valuenow', percentage(split.value));
  }
  function end() {
    if (pointer === undefined) return;
    pointer = undefined;
    workspace.classList.remove('is-split-resizing');
    if (resistance) {
      workspace.classList.add('is-split-rebounding');
      reboundTimer = setTimeout(() => workspace.classList.remove('is-split-rebounding'), 220);
    }
    workspace.style.setProperty('--ide-share', String(ratio));
    resistance = false;
  }
  function sync() {
    separator.hidden = workspace.classList.contains('terminal-expanded');
    end();
    const available = Math.max(0, workspace.offsetHeight - statusHeight());
    update(available * ratio);
  }
  separator.addEventListener('pointerdown', event => {
    if (event.button !== 0 || separator.hidden) return;
    event.preventDefault();
    clearTimeout(reboundTimer);
    workspace.classList.remove('is-split-rebounding');
    pointer = event.pointerId;
    grabOffset = event.clientY - workspace.getBoundingClientRect().top - ide.getBoundingClientRect().height;
    separator.setPointerCapture(pointer);
    workspace.classList.add('is-split-resizing');
  });
  separator.addEventListener('pointermove', event => {
    if (pointer !== undefined && event.pointerId === pointer) update(event.clientY - workspace.getBoundingClientRect().top - grabOffset, true);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) separator.addEventListener(event, end);
  separator.addEventListener('keydown', event => {
    if (separator.hidden) return;
    const split = workspaceSplit(workspace.offsetHeight, ide.getBoundingClientRect().height, false, statusHeight());
    const requested = {ArrowUp: split.value - 8, ArrowDown: split.value + 8, Home: split.minimum, End: split.available - split.minimum}[event.key];
    if (requested === undefined) return;
    event.preventDefault();
    clearTimeout(reboundTimer);
    workspace.classList.remove('is-split-rebounding');
    update(requested);
  });
  new ResizeObserver(sync).observe(workspace);
  sync();
  return sync;
}
