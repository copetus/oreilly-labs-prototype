/** Shared instruction components. All lesson-provided strings are rendered as text. */
export const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const paths = {
  terminal: '<path d="m4 5 6 6-6 6M12 19h8"/>',
  return: '<path d="M20 5v7H4m5-5-5 5 5 5"/>',
  copy: '<rect x="8" y="3" width="12" height="15" rx="1"/><path d="M4 7v14h12"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/>',
  feedback: '<path d="M3 3h18v14H8l-5 4Z"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  previous: '<path d="m15 5-7 7 7 7"/>'
};
export function icon(name) {
  return `<svg class="instruction-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
}

export function highlightCode(code, language = 'text') {
  // Tokenize before escaping so code strings cannot introduce HTML markup.
  const expression = language === 'yaml'
    ? /("[^"\n]*"|'[^'\n]*'|#[^\n]*|[\w-]+(?=:))/g
    : language === 'python'
      ? /(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:import|from|as|for|in|def|return|True|False|None)\b|\b\d+\b)/g
      : null;
  if (!expression) return escapeHTML(code);
  return String(code).split(expression).map((part, index) => {
    if (index % 2 === 0) return escapeHTML(part);
    const token = part.startsWith('#') ? 'comment' : /^['"]/.test(part) ? 'string' : /^\d+$/.test(part) ? 'number' : 'keyword';
    return `<span class="instruction-token-${token}">${escapeHTML(part)}</span>`;
  }).join('');
}

export function inlineCode(text) { return `<code class="instruction-inline-code">${escapeHTML(text)}</code>`; }
export function keyboardHint(keys, label = 'Keyboard shortcut') {
  return `<span class="instruction-shortcut" role="group" aria-label="${escapeHTML(label)}">${keys.map(key => `<kbd>${escapeHTML(key)}</kbd>`).join('<span class="sr-only"> + </span>')}</span>`;
}
export function commandAction(command, {disabled = false} = {}) {
  return `<button type="button" class="instruction-command" data-instruction-action="command" data-value="${escapeHTML(command)}" aria-label="Run command: ${escapeHTML(command)}"${disabled ? ' disabled' : ''}><code>${escapeHTML(command)}</code>${icon('return')}</button>`;
}
export function editorAction(code, file = 'explore.py') {
  return `<button type="button" class="instruction-editor-action" data-instruction-action="editor" data-value="${escapeHTML(code)}" data-file="${escapeHTML(file)}">${icon('terminal')}<span>Copy to Editor</span></button>`;
}
let tooltipId = 0;
export function codeBlock(code, {language = 'text', editorFile} = {}) {
  const id = `copy-tooltip-${++tooltipId}`;
  return `<div class="instruction-code-block"><div class="instruction-code-actions">${editorFile ? editorAction(code, editorFile) : ''}<span class="instruction-tooltip-anchor"><button type="button" class="instruction-copy" data-instruction-action="clipboard" data-value="${escapeHTML(code)}" aria-label="Copy code" aria-describedby="${id}">${icon('copy')}</button><span role="tooltip" id="${id}" class="instruction-tooltip">Copy Code</span></span></div><pre tabindex="0" aria-label="${escapeHTML(language)} code"><code>${highlightCode(code, language)}</code></pre></div>`;
}
export function feedbackAction() { return `<button type="button" class="instruction-feedback" data-dialog="feedback">${icon('feedback')}<span>Feedback</span></button>`; }
export function taskAlert(message = 'Please complete the task before proceeding') {
  return `<div class="instruction-alert" role="alert">${icon('alert')}<span>${escapeHTML(message)}</span></div>`;
}
export function navigationAction({label = 'Continue', finish = false, previous = false, id = ''} = {}) {
  return `<button type="button" ${id ? `id="${escapeHTML(id)}"` : ''} class="instruction-navigation ${previous ? 'is-previous' : ''}">${previous ? icon('previous') : ''}<span>${escapeHTML(label)}</span>${previous ? '' : `<span class="instruction-navigation-circle">${icon(finish ? 'check' : 'next')}</span>`}</button>`;
}
export function renderBlocks(blocks) {
  return blocks.map(block => {
    if (block.type === 'paragraph') return `<p>${(block.parts || [block.text]).map(part => typeof part === 'string' ? escapeHTML(part) : inlineCode(part.code)).join('')}</p>`;
    if (block.type === 'command') return `<div class="instruction-command-row">${commandAction(block.command, block)}</div>`;
    if (block.type === 'code') return codeBlock(block.code, block);
    if (block.type === 'keyboard') return `<p class="instruction-keyboard-row">${escapeHTML(block.text || '')} ${keyboardHint(block.keys)}</p>`;
    if (block.type === 'alert') return taskAlert(block.message);
    throw new Error(`Unknown instruction block: ${block.type}`);
  }).join('');
}

/** Mount once on a stable ancestor; survives step changes without rebinding. */
export function bindInstructionActions(root, {runCommand, copyToEditor, notify, clipboard = text => navigator.clipboard.writeText(text)}) {
  const timers = new Map();
  const click = async event => {
    const button = event.target.closest('[data-instruction-action]');
    if (!button || !root.contains(button) || button.disabled) return;
    const action = button.dataset.instructionAction;
    try {
      if (action === 'command') { await runCommand(button.dataset.value); return; }
      if (action === 'editor') {
        await copyToEditor(button.dataset.value, button.dataset.file);
        notify('Copied to Editor', 'success');
        return;
      }
      if (action === 'clipboard') {
        await clipboard(button.dataset.value);
        if (!button.isConnected) return;
        const tooltip = button.parentElement.querySelector('[role="tooltip"]');
        button.classList.add('is-copied');
        button.setAttribute('aria-label', 'Code copied');
        tooltip.textContent = 'Copied!';
        notify('Copied!', 'success');
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(() => {
          button.classList.remove('is-copied');
          button.setAttribute('aria-label', 'Copy code');
          tooltip.textContent = 'Copy Code';
          timers.delete(button);
        }, 2000));
      }
    } catch {
      notify(action === 'clipboard' ? 'Could not copy. Select the code and use your keyboard to copy.' : 'The action could not be completed. Please try again.', 'error');
    }
  };
  root.addEventListener('click', click);
  return () => { root.removeEventListener('click', click); for (const timer of timers.values()) clearTimeout(timer); };
}
