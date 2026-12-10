# Instruction components

`src/instructions.js` exports dependency-free renderers and one delegated action binding. Import `src/instructions.css` after the app's base stylesheet. See `/components.html` for working examples and interaction state comparisons.

## Compose lesson content

```js
import { renderBlocks, bindInstructionActions } from './src/instructions.js';

content.innerHTML = renderBlocks([
  { type: 'paragraph', parts: ['Inspect ', { code: 'pod.yaml' }, '.'] },
  { type: 'command', command: 'kubectl get pods' },
  { type: 'code', language: 'yaml', code: 'kind: Pod', editorFile: 'pod.yaml' },
  { type: 'keyboard', text: 'Copy selected text with', keys: ['Ctrl', 'C'] }
]);

const dispose = bindInstructionActions(document, {
  runCommand: command => mockTerminal.run(command),
  copyToEditor: (code, filename) => mockEditor.replaceFile(filename, code),
  notify: (message, kind) => showToast(message, kind)
});
```

The caller supplies terminal execution and editor replacement. Commands run only through the supplied callback; this prototype uses a simulated runtime. Copy to Editor replaces the named mock file. Omitting `editorFile` leaves only the clipboard copy icon. Clipboard copying uses the browser Clipboard API and confirms success only after it resolves; failures tell the learner to copy manually.

## Available components

| Export | Purpose |
| --- | --- |
| `renderBlocks(blocks)` | Compose paragraphs, commands, code, keyboard hints, and alerts |
| `commandAction(command, {disabled})` | Terminal command button with return icon |
| `editorAction(code, file)` | Copy to Editor action |
| `codeBlock(code, {language, editorFile})` | Highlighted Python/YAML or plain code, clipboard tooltip, optional editor action |
| `inlineCode(text)` | Technical identifiers within prose |
| `keyboardHint(keys, label)` | Semantic keyboard shortcut display |
| `taskAlert(message)` | Inline task warning announced with `role="alert"` |
| `feedbackAction()` | Feedback trigger; host handles `data-dialog="feedback"` |
| `navigationAction({label, previous, finish, id})` | Previous, Continue, and Finish variants; host handles navigation |
| `bindInstructionActions(root, callbacks)` | Bind delegated actions once; returns a cleanup function |

All string content and attribute values are HTML-escaped. `renderBlocks` accepts text and inline-code parts, rather than raw HTML. A lab may combine these components with its own trusted templates for diagrams and special content.

## Interaction contract

- Command: pale surface, hover border, outer keyboard focus ring, dark pressed state, muted native disabled state.
- Copy to Editor: outlined default, darker hover border, outer focus ring, dark pressed state, success toast with checkmark.
- Clipboard: icon button, hover/focus tooltip “Copy Code”, temporary “Copied!” confirmation after a successful write.
- Feedback: speech-bubble icon, subtle hover background and underline, visible focus outline.
- Navigation: Previous hidden on the first step; Continue in intermediate steps; Finish with a checkmark on the final step.
- Task gate: incomplete required tasks keep the current step and display the red inline warning. In this sample, step 2 and Finish require successful validation of `explore.py`.
- Keyboard hints are explanatory. They preserve normal browser selection and copy shortcuts.

The component gallery includes the reference's YAML content as a separate example. The primary lab remains the coherent TensorFlow exercise.
