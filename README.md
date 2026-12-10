# O’Reilly Labs interactive prototype

A browser-based prototype of the supplied O’Reilly learning lab interface. It pairs a three-step TensorFlow lesson with a VS Code-inspired workspace, editable files, and a simulated terminal.

## Run locally

Requires Python 3 and Node.js 24 for checks. No package installation is needed.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Run `npm run check` and `npm test` for validation.

## Try the experience

- Navigate the three lesson steps and copy the Keras example into the editor.
- Edit files, create a Python/Markdown/text file, or change editor font size.
- Run `python explore.py` or click **Run Python File** to validate the example architecture.
- Try terminal commands `help`, `ls`, `pwd`, `cat README.md`, and `clear`.
- Change a layer size or activation and run again to see validation feedback.
- Pause the timer, search lesson content, inspect local changes, or reset the lab.
- Use Ctrl/Cmd+Enter to run the active file, Ctrl/Cmd+S to save, and `/` to focus search.

Code edits, lesson progress, and the timer persist in browser localStorage. Feedback is stored locally. This is a visual and interaction prototype: Python and Bash output are simulated, with a narrow pattern check of the sample Keras structure. No interpreter, container, package installation, authentication service, or cloud lab is included. The countdown advances while the page is active; it does not end access.

## Instruction components

Open [the component preview](components.html) to review command buttons, editor and clipboard copying, YAML highlighting, task warnings, feedback, keyboard hints, and navigation. The same components are used in the mock lab. See [the component API](docs/instruction-components.md) to compose new lessons from reusable content blocks.

Step 2 requires a successful run of `explore.py` before continuing. Incomplete tasks display an inline warning. The instruction header and footer follow the supplied pane references.

## Deployment and change tracking

GitHub Pages deploys the static site from the root of `main` after each push. Run `npm run check` and `npm test` before committing changes. Use `codex/` branches for subsequent changes and record significant updates in `CHANGELOG.md`.

An optional Actions workflow is included at `docs/pages-workflow.example.yml`. To enable automated checks and artifact deployment later, move it into `.github/workflows/pages.yml` using credentials with workflow permission and switch Pages to GitHub Actions.

The reference branding is reproduced for prototype evaluation. This project is an independent demonstration and is not an official O’Reilly service.
