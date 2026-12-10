// Drag limits follow the current sidebar specification; compact layouts retain their own rules.
export const clampSidebarWidth = width => Math.min(600, Math.max(330, width));

export function bindSidebarResize(layout, separator) {
  const compact = matchMedia('(max-width:800px)');
  let pointer, grabOffset = 0, resistance = 0, settledWidth, reboundTimer;
  function update(width, elastic = false) {
    const value = clampSidebarWidth(width);
    const excess = width - value;
    resistance = elastic ? Math.sign(excess) * 24 * (1 - Math.exp(-Math.abs(excess) / 120)) : 0;
    layout.style.setProperty('--resize-resistance', `${resistance}px`);
    settledWidth = value;
    layout.style.setProperty('--instructions-width', `${value + resistance}px`);
    layout.style.setProperty('--instructions-current-width', `${value}px`);
    separator.setAttribute('aria-valuenow', String(Math.round(value)));
  }
  function sync() {
    separator.hidden = compact.matches;
    if (compact.matches) end();
    const width = layout.querySelector('.lesson-panel').getBoundingClientRect().width;
    layout.style.setProperty('--instructions-current-width', `${width}px`);
    separator.setAttribute('aria-valuenow', String(Math.round(clampSidebarWidth(width))));
  }
  separator.addEventListener('pointerdown', event => {
    if (event.button !== 0 || compact.matches) return;
    event.preventDefault();
    clearTimeout(reboundTimer);
    layout.classList.remove('is-rebounding');
    resistance = 0;
    layout.style.setProperty('--resize-resistance', '0px');
    pointer = event.pointerId;
    grabOffset = event.clientX - layout.getBoundingClientRect().left - layout.querySelector('.lesson-panel').getBoundingClientRect().width;
    separator.setPointerCapture(pointer);
    layout.classList.add('is-resizing');
  });
  separator.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) update(event.clientX - layout.getBoundingClientRect().left - grabOffset, true);
  });
  function end() {
    if (pointer === undefined) return;
    pointer = undefined;
    layout.classList.remove('is-resizing');
    if (resistance !== 0) {
      layout.classList.add('is-rebounding');
      reboundTimer = setTimeout(() => layout.classList.remove('is-rebounding'), 220);
    }
    resistance = 0;
    if (settledWidth !== undefined) layout.style.setProperty('--instructions-width', `${settledWidth}px`);
    layout.style.setProperty('--resize-resistance', '0px');
  }
  separator.addEventListener('pointerup', end);
  separator.addEventListener('pointercancel', end);
  separator.addEventListener('lostpointercapture', end);
  separator.addEventListener('keydown', event => {
    const current = layout.querySelector('.lesson-panel').getBoundingClientRect().width;
    const next = {ArrowLeft: current - 8, ArrowRight: current + 8, Home: 330, End: 600}[event.key];
    if (next === undefined || compact.matches) return;
    event.preventDefault();
    update(next);
  });
  compact.addEventListener('change', sync);
  new ResizeObserver(sync).observe(layout);
  sync();
}
