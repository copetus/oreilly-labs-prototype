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
- Run `python explore.py` in the terminal to validate the example architecture.
- Try terminal commands `help`, `ls`, `pwd`, `cat README.md`, and `clear`.
- Change a layer size or activation and run again to see validation feedback.
- Pause the timer, search lesson content, or inspect local changes.
- Use Ctrl/Cmd+Enter to run the active file, Ctrl/Cmd+S to save, and `/` to focus search.

Code edits, lesson progress, and the timer persist in browser localStorage. Feedback is stored locally. This is a visual and interaction prototype: Python and Bash output are simulated, with a narrow pattern check of the sample Keras structure. No interpreter, container, package installation, authentication service, or cloud lab is included. The countdown advances while the page is active; it does not end access.

## Instruction components

Open [the component preview](components.html) to review command buttons, editor and clipboard copying, YAML highlighting, task warnings, feedback, keyboard hints, and navigation. The same components are used in the mock lab. See [the component API](docs/instruction-components.md) to compose new lessons from reusable content blocks.

Step 2 requires a successful run of `explore.py` before continuing. Incomplete tasks display an inline warning. The instruction header and footer follow the supplied pane references.

## Spacing

Layout spacing uses shared 0, 2, 4, 6, 8, 16, 24, and 32px tokens in `src/spacing.css`. Margins, padding, gaps, and layout offsets use these tokens across both pages and responsive layouts. Intrinsic dimensions, borders, radii, and typography remain separate.

## Typography

All text sizes use the shared 12, 14, 16, 24, 32, and 48px tokens in `src/typography.css`, including responsive rules and the editor size setting. Inter remains the base UI font, Outfit applies to the Instructions pane header and navigation, and Roboto Mono applies to instruction commands and code blocks.

## Logo

The header uses the original [O’Reilly 2019 SVG from Wikimedia Commons](https://commons.wikimedia.org/wiki/File:O%27Reilly_Logo_%282019%29.svg), attributed there to O’Reilly Media. The unchanged source is stored locally at `src/assets/oreilly-logo.svg`.

## Icons

The UI uses only 22 regular-weight SVGs from [Phosphor Icons](https://phosphoricons.com/), bundled locally in `src/phosphor-icons.js`. There is no icon font, CDN runtime, or full-library dependency. `docs/phosphor-icons.json` records the exact source revision and selected names; the MIT license is retained in `docs/PHOSPHOR-LICENSE.txt`. The shared `icon(name)` renderer supplies consistent sizing, current-color styling, and decorative accessibility attributes. To refresh the subset from upstream, run `python3 scripts/vendor-icons.py` and review the resulting diff.

## Deployment and change tracking

GitHub Pages deploys the static site from the root of `main` after each push. Run `npm run check` and `npm test` before committing changes. Use `codex/` branches for subsequent changes and record significant updates in `CHANGELOG.md`.

An optional Actions workflow is included at `docs/pages-workflow.example.yml`. To enable automated checks and artifact deployment later, move it into `.github/workflows/pages.yml` using credentials with workflow permission and switch Pages to GitHub Actions.

The reference branding is reproduced for prototype evaluation. This project is an independent demonstration and is not an official O’Reilly service.
