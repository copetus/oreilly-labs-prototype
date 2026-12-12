// Measure the rendered code so proportional fonts, font changes and long lines stay accurate.
export function bindEditorInputSize({editor, highlight, container}) {
  function fit() {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    const style = getComputedStyle(editor);
    const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const paddingY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    highlight.style.width = 'max-content';
    highlight.style.height = 'auto';
    const naturalWidth = highlight.getBoundingClientRect().width;
    const lines = editor.value.split('\n').length;
    editor.style.width = `${Math.min(width, Math.max(32, naturalWidth + paddingX / 2))}px`;
    editor.style.height = `${Math.min(height, lines * parseFloat(style.lineHeight) + paddingY)}px`;
    // Match the textarea's actual text viewport, excluding any native scrollbars.
    highlight.style.width = `${editor.clientWidth}px`;
    highlight.style.height = `${editor.clientHeight}px`;
    highlight.scrollLeft = editor.scrollLeft;
    highlight.scrollTop = editor.scrollTop;
  }
  new ResizeObserver(fit).observe(container);
  document.fonts?.ready.then(fit);
  return fit;
}
