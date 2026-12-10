# Future option: real editor and terminal

Saved on 2026-12-10 for later consideration. This is a feasibility note, not authorization to provision services or replace the current simulated workspace.

## Preferred initial experiment

Keep the existing app header and Instructions pane. Replace the simulated workspace with an iframe containing a self-hosted [code-server](https://coder.com/docs/code-server) instance, which provides a browser-accessible VS Code experience and integrated terminal. Run it locally in a container first; the editor and terminal should share the same lab files and runtime.

Configure the hosted editor and its proxy to permit embedding from the app's origin. Verify iframe security headers, authentication, cookies, HTTPS, WebSocket connections and clipboard permissions in the target browser. Embedding a third-party public URL cannot be assumed to work.

The public [vscode.dev editor](https://code.visualstudio.com/docs/remote/vscode-web) alone does not supply a runtime for a real terminal. It needs a connected remote environment for those capabilities. [OpenVSCode Server](https://github.com/gitpod-io/openvscode-server) is another self-hosted option to evaluate.

## If the terminal must remain separate

[ttyd](https://github.com/tsl0922/ttyd) exposes a real shell through a web interface and could be hosted and embedded in the terminal pane. It must use the same workspace files as the editor.

[xterm.js](https://xtermjs.org/) supplies a terminal emulator UI, including the terminal UI used by VS Code. It does not by itself run Bash or Python: it needs a transport to a running shell, commonly a WebSocket connection to a server-side pseudo-terminal. Prefer the integrated code-server terminal for the first experiment to avoid maintaining that extra integration.

## Hosting and app integration

- GitHub Pages can continue serving our static interface, but cannot host the running editor, shell or Python environment. A local machine or separate container/server host is required. See [GitHub Pages limitations](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
- Public use requires authenticated, isolated workspace sessions with resource limits and cleanup; do not expose the developer machine's shell publicly.
- Connect Copy to Editor and executable instruction commands to the real workspace through a supported integration or a narrowly scoped extension/message bridge. An iframe alone does not provide these app-specific actions. Cross-origin embedding prevents direct DOM access, and same-origin placement alone does not provide a stable editor API.
- Replace localStorage-only file handling, simulated validation and timer/resource assumptions only as needed for the real environment. Real lesson execution also requires the appropriate installed dependencies, such as TensorFlow for the current sample.
- Full VS Code embeds control their own internal UI. Verify layout fidelity, resizing, focus transitions and keyboard shortcuts before replacing the current workspace.

## Suggested acceptance checks for a future experiment

1. Embed the editor beside the unchanged Instructions pane.
2. Edit and save a lab file, then run it in the integrated terminal and confirm actual output.
3. Verify instruction copy/run actions target that same workspace.
4. Check responsive sizing, keyboard navigation, reconnect behavior and session cleanup.
5. Choose public hosting and session isolation only after the local experiment succeeds.

No runtime installation, infrastructure deployment or workspace replacement was performed when this note was saved.
