/** Fit heading placeholders to the layout; keep content placeholders generic. */
export function bindInstructionSkeleton(panel) {
  const heading = panel.querySelector('.lesson-heading');
  const content = panel.querySelector('#lesson-content');
  const contentSkeleton = panel.querySelector('.skeleton-content');
  const footer = panel.querySelector('.lesson-footer');
  let stopped = false;
  function fit(placeholder, target, container, seed = 0) {
    if (!placeholder || !target) return;
    const box = target.getBoundingClientRect(), origin = container.getBoundingClientRect();
    const style = getComputedStyle(target);
    Object.assign(placeholder.style, {
      left: `${box.left - origin.left}px`, top: `${box.top - origin.top}px`,
      width: `${box.width}px`, height: `${box.height}px`,
      margin: 'var(--space-0)'
    });
    const isText = target.matches('h1,h2,.step-label,p');
    placeholder.classList.toggle('skeleton-text', isText);
    placeholder.style.borderRadius = isText ? '4px' : style.borderRadius;
    if (isText) {
      const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
      const textHeight = parseFloat(style.fontSize);
      const widths = target.matches('.step-label') ? [0.28]
        : target.matches('h1') ? [0.94, 0.7, 0.85, 0.6]
        : target.matches('h2') ? [0.76, 0.58] : [0.9, 0.68, 0.82, 0.56];
      const lineCount = target.matches('h1') ? 2 : Math.max(1, Math.round(box.height / lineHeight));
      if (target.matches('h1')) placeholder.style.height = `${lineHeight * 2}px`;
      const lines = Array.from({length:lineCount}, (_, index) => index);
      placeholder.style.backgroundImage = lines.map(() => 'linear-gradient(#f0f0f0,#f0f0f0)').join(',');
      placeholder.style.backgroundSize = lines.map(index => `${box.width * widths[(index + seed) % widths.length]}px ${textHeight}px`).join(',');
      placeholder.style.backgroundPosition = lines.map(index => `left ${index * lineHeight}px`).join(',');
    }
  }
  function update() {
    if (stopped) return;
    const headingSkeleton = panel.querySelector('.skeleton-heading');
    ['h1', '.step-label', '#step-title'].forEach((selector, index) => {
      fit(headingSkeleton.children[index], heading.querySelector(selector), headingSkeleton);
    });
    const contentStyle = getComputedStyle(content);
    contentSkeleton.style.setProperty('--skeleton-content-left', contentStyle.paddingLeft);
    contentSkeleton.style.setProperty('--skeleton-content-right', contentStyle.paddingRight);
    contentSkeleton.style.setProperty('--skeleton-content-top', contentStyle.paddingTop);
    const action = footer.querySelector('#continue');
    if (action) {
      const box = action.getBoundingClientRect(), origin = footer.getBoundingClientRect();
      for (const [name, value] of Object.entries({left:box.left-origin.left, top:box.top-origin.top, width:box.width, height:box.height})) {
        footer.style.setProperty(`--skeleton-action-${name}`, `${value}px`);
      }
    }
  }
  const observer = new ResizeObserver(update);
  [panel, heading, content].forEach(element => observer.observe(element));
  document.fonts?.ready.then(update);
  update();
  return () => { stopped = true; observer.disconnect(); };
}
