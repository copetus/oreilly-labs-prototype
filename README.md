# O’Reilly Labs interactive prototype

A browser-based prototype of the supplied O’Reilly learning lab interface. It pairs a simple three-step TensorFlow exercise with a VS Code-inspired workspace, editable files, and a simulated Bash terminal.

## Run locally

Requires Python 3 and Node.js 24 for checks. No package installation is needed.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Run `npm run check` and `npm test` for validation.

## Try the experience

- Complete the three steps by running their executable blocks: three commands to explore files, two to run the ready-made model, and three to check parameter counts. No code editing is required.
- Click a lesson image or diagram to expand it over the interface. The image animates from its source into the centered lightbox and back, unless reduced motion is preferred. Escape or clicking the overlay closes it; Enter/Space opens a focused image.
- Edit files, create a Python/Markdown/text file, or change editor font size. Explorer opens files as tabs; the X appears on tab hover or keyboard focus and closes only the viewer, preserving the file and its edits. Closed files can be reopened from Explorer. The open tab list persists on reload, including an empty editor. The editor input fits its content with 8px padding, growing and shrinking as text changes; larger files scroll within the available editor viewport.
- Run `python explore.py` in the terminal to validate the example architecture.
- Use the plus after the terminal tab group to append and select a terminal. Tabs retain separate output, command history, input drafts and scroll positions for the current page; files and lesson progress are shared. Left/Right and Home/End switch focused tabs. Added terminals reveal an X inside the label container on hover or keyboard focus, with its space always reserved; closing discards that terminal’s simulated session and selects a neighboring tab when needed. The original terminal remains available.
- Try terminal commands `help`, `python --version`, `ls`, `pwd`, `cat README.md`, and `clear`. The lesson also includes supported `python -c` examples.
- Change a layer size or activation and run again to see validation feedback.
- Search lessons from the header. Activity icons switch one sidebar between Explorer, file/content Search, Source Control, Terminal sessions and Settings. Changes and search results open files in the editor.
- Drag the instructions/workspace boundary between 330–600px on desktop; focus it and use Left/Right or Home/End for keyboard resizing.
- Use Escape then Tab to leave the code editor, or Shift+Tab to move backward; normal Tab still indents code.
- Use Ctrl/Cmd+Enter to run the active file, Ctrl/Cmd+S to save, and `/` to focus search.

Code edits and lesson progress persist in browser localStorage. The timer resets to 10:00 on every page reload. Feedback is stored locally. This is a visual and interaction prototype: Python and Bash output are simulated, with a narrow pattern check of the sample Keras structure. No interpreter, container, package installation, authentication service, or cloud lab is included. The simulated session countdown advances while connected and switches the indicator to Session Expired at zero.

The Instructions pane shows sparse, static gray skeleton placeholders for 2.5 seconds on every reload. Lesson content and navigation remain inaccessible during loading; the back control and connection status stay visible. Resizing remains available. Step navigation does not repeat the initial loading state.

## Instruction components

Open [the component preview](components.html) to review command buttons, editor and clipboard copying, YAML highlighting, task warnings, feedback, keyboard hints, and navigation. The same components are used in the mock lab. See [the component API](docs/instruction-components.md) to compose new lessons from reusable content blocks.

A muted filled check beside the step heading turns green when that step’s required commands are complete, including restored progress. Editing the model revokes its step’s completion marker until a successful rerun.

Each step requires successful execution of its own two or three commands before Continue or Finish. Repeating one command cannot complete the others. Commands may be clicked or entered in the terminal; `python3` is accepted as an alias. Failed runs do not satisfy tasks. Editing or restoring `explore.py` requires running that model again. The optional Copy to Editor example restores the ready-made model if it was changed. Incomplete tasks retain the existing inline warning; no progress badges were added.

Command progress persists per step. The new lesson resets legacy exercise completion once while preserving edited files and session time. It migrates into a new storage version so an older open tab cannot overwrite the new command progress. Simulated Python/TensorFlow versions and arithmetic outputs are explicit fixtures, not a general interpreter; every executable block in `src/lesson.js` has corresponding output in `src/lab.js`.

## Responsive layout

The lab fills the viewport. The Instructions pane can be dragged between 330px and 600px on desktop, with a primary-color border highlight and horizontal resize cursor. Dragging beyond either limit stretches the pane itself by up to 24px with increasing resistance, then springs back to 330px or 600px on release. Reduced-motion preferences disable the rebound animation. Its initial width remains unchanged. Compact layouts retain their responsive sizing. Workspace/editor and terminal areas share the remaining height proportionally, with scrolling inside each content area. Narrow portrait screens stack the panes; short screens keep them beside each other. The explorer collapses automatically in narrow workspaces and can be reopened with its existing control.

Drag the lower edge of the blue IDE status strip to allocate height between the IDE and terminal. Both panes keep a 120px minimum where space permits, reduced proportionally in short workspaces. The whole split stretches with elastic resistance at its limits and springs back on release, respecting reduced motion. Focus the divider and use Up/Down in 8px steps or Home/End for the limits. The chosen proportion responds to viewport resizing and survives terminal maximize/restore within the page.

## Session status simulation

Sessions last 10 minutes. The badge starts in Connecting and automatically becomes connected after 2.5 seconds. The connected state shows the remaining time; disconnected and expired states do not consume time. Browser offline/online events simulate disconnecting and reconnecting. Expired sessions remain expired for the current page session. Every normal reload starts a fresh 10-minute session, regardless of the previously remaining time. Files and lesson progress are retained. Explicit status/seconds URL fixtures still take precedence within the 10-minute maximum.

No simulation controls are added to the lab UI. Use these URL parameters:

- `?status=connecting`: hold the Connecting state.
- `?status=connected&seconds=600`: connected timer, starting at 10:00.
- `?status=disconnected`: show the red Disconnected badge.
- `?status=expired`: show Session Expired.
- `?status=connected&seconds=3`: watch the countdown expire after three seconds.

Only the four requested states are implemented. All connection behavior is simulated; this prototype has no remote lab session.

## Spacing

Layout spacing uses shared 0, 2, 4, 6, 8, 16, 24, and 32px tokens in `src/spacing.css`. Margins, padding, gaps, and layout offsets use these tokens across both pages and responsive layouts. Intrinsic dimensions, borders, radii, and typography remain separate.

## Typography

All text sizes use the shared 12, 14, 16, 24, 32, and 48px tokens in `src/typography.css`, including responsive rules and the editor size setting. Inter remains the base UI font, Outfit applies to the Instructions pane header and navigation, and Roboto Mono applies to instruction commands and code blocks.

## Logo

The header uses the original [O’Reilly 2019 SVG from Wikimedia Commons](https://commons.wikimedia.org/wiki/File:O%27Reilly_Logo_%282019%29.svg), attributed there to O’Reilly Media. The unchanged source is stored locally at `src/assets/oreilly-logo.svg`.

The favicon uses the supplied [O’Reilly SVG from Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/oreilly-2.svg), stored unchanged at `src/assets/oreilly-favicon.svg`.

## Icons

The UI uses only the selected bold SVGs and the explicitly requested filled step check from [Phosphor Icons](https://phosphoricons.com/), bundled locally in `src/phosphor-icons.js`. There is no icon font, CDN runtime, or full-library dependency. `docs/phosphor-icons.json` records the exact source revision and selected names; the MIT license is retained in `docs/PHOSPHOR-LICENSE.txt`. The shared `icon(name)` renderer supplies current-color styling and decorative accessibility attributes. `src/icons.css` enforces the shared 24 × 24px icon footprint, with the explicit size exceptions recorded in AGENTS.md. To refresh the subset from upstream, run `python3 scripts/vendor-icons.py` and review the resulting diff.

## Deployment and change tracking

GitHub Pages deploys the static site from the root of `main` after each push. Run `npm run check` and `npm test` before committing changes. Use `codex/` branches for subsequent changes and record significant updates in `CHANGELOG.md`.

An optional Actions workflow is included at `docs/pages-workflow.example.yml`. To enable automated checks and artifact deployment later, move it into `.github/workflows/pages.yml` using credentials with workflow permission and switch Pages to GitHub Actions.

The reference branding is reproduced for prototype evaluation. This project is an independent demonstration and is not an official O’Reilly service.

## Annotated requirements audit

See [the LAB audit and verification report](docs/lab-requirements-audit.md) for the baseline classifications, scoped changes, repository-precedence exceptions and deferred items against [the requirements brief](docs/figma-implementation-brief.md). Command affordances follow simulated session readiness; no external execution resource is required.

The restart icon inside the session pill opens a confirmation dialog. Cancel preserves the lab; Restart lab clears this lab’s saved progress and file changes, reloads the default workspace and terminal, and starts a fresh ten-minute session. It also removes status/time simulation parameters while preserving unrelated browser data.

Open `animation-playground.html` for an isolated wireframe to tune the task feedback wipe. Adjust direction, wipe/hold/fade timing, easing, three colors and their opacity, and the middle gradient position. Replay or click Continue to preview, then Copy settings to share the exact JSON configuration. Reset settings returns to the current lab defaults. The preview and lab share `src/task-feedback.js`; the playground does not modify lab settings or progress. Its explicit replay control allows motion inspection even if the system requests reduced motion, while the lab continues respecting that preference.

## Interactive listing

Open `listing.html` for the Interactive catalog reference implementation. Sidebar checkbox changes apply with Show Results; featured topic chips apply immediately. Search Topics filters the checkbox list, Search Keywords and the header search filter cards, sorting and pagination operate on actual local results, and the three tabs select content types. Clear resets topic filters. Only the TensorFlow lab card opens the implemented mock lab; other cloud cards expand their supplied descriptions and sandbox cards are visual local catalog fixtures. Admin and profile controls retain their reference appearance without adding account infrastructure. No live O’Reilly catalog, cloud resources, or external account service is connected.

Topic logos are bundled from the Devicon project at tag v2.17.0 (`https://github.com/devicons/devicon/tree/v2.17.0/icons`); see `docs/DEVICON-LICENSE.txt`. Brand illustrations are separate from Phosphor UI icons.

### Catalog challenge content

The catalog contains 126 authored content units across Azure, Python, Kubernetes, Scala, Swift, and .NET. These are prototype catalog entries, not imported O’Reilly courses; only the existing TensorFlow card opens a runnable lab. No external author attribution is asserted for the authored summaries. The 126 entries include 60 labs, 60 cloud labs, and six sandboxes. Labs and Cloud Labs each display 15 cards per page across four pages, using the bundled topic logos. The Neural Networks TensorFlow card appears in Cloud Labs and opens its detail screen from anywhere on the card; Start lab then opens the existing experience; its plus action opens Add to playlist.

Technical references used to check the cloud challenge scenarios:
- [Azure Databricks Scala development](https://learn.microsoft.com/en-us/azure/databricks/languages/scala) — Scala notebook and job support; the notebook exercise specifies classic compute.
- [AWS SDK for Swift Lambda examples](https://docs.aws.amazon.com/sdk-for-swift/latest/developer-guide/lambda.html) — Swift Lambda handlers and Linux executable packaging.
- [ASP.NET Core minimal API database training](https://learn.microsoft.com/ga-ie/training/modules/build-web-api-minimal-database/) — API persistence with Entity Framework Core.

Playlist membership is saved locally under `oreilly-catalog-playlists-v1`. The catalog provides Learning next, Cloud practice, and Coding practice as starter playlists; selections persist across reloads on the same browser and origin. Cancel, close, and Escape do not save pending selections.

### Sandbox environments

All six sandbox cards open `sandbox.html?topic=<id>`. Each environment reuses the lab workspace components without the instruction pane. Technology/version-specific editor state is saved under `oreilly-sandbox-<id>-<version>`, independently of guided-lab progress. Reloads renew the 10-minute timer; version changes save the current files and load the selected version's workspace. Restart restores only the current sandbox/version.

The terminal is a local simulation: it supports basic file commands, selected version commands, literal print statements in the language starters, Azure resource-group fixtures, and Kubernetes Deployment fixtures. It does not execute arbitrary code, install runtimes, contact cloud accounts, or provision clusters. Version choices are fixed demonstration profiles, not claims about currently supported runtime images.

Version reference pages: [Python releases](https://www.python.org/downloads/release/python-3130/), [Kubernetes releases](https://kubernetes.io/releases/), [Scala releases](https://www.scala-lang.org/download/), [Swift releases](https://www.swift.org/blog/announcing-swift-6/), [.NET downloads](https://dotnet.microsoft.com/en-us/download/dotnet/9.0), and [Azure CLI release history](https://github.com/Azure/azure-cli/blob/dev/src/azure-cli-core/HISTORY.rst).

### Sandbox fun fact references

- azure: [https://azure.microsoft.com/en-us/blog/upcoming-name-change-for-windows-azure/](https://azure.microsoft.com/en-us/blog/upcoming-name-change-for-windows-azure/)
- python: [https://docs.python.org/3/faq/general.html#why-is-it-called-python](https://docs.python.org/3/faq/general.html#why-is-it-called-python)
- kubernetes: [https://kubernetes.io/docs/concepts/overview/](https://kubernetes.io/docs/concepts/overview/)
- scala: [https://docs.scala-lang.org/tutorials/scala-for-java-programmers.html](https://docs.scala-lang.org/tutorials/scala-for-java-programmers.html)
- swift: [https://www.swift.org/about/](https://www.swift.org/about/)
- dotnet: [https://dotnet.microsoft.com/en-us/languages](https://dotnet.microsoft.com/en-us/languages)

The homepage is `home.html`, reachable through the shared O’Reilly logo. Its recommended/featured cards reuse the catalog components. A local active-content record powers the return widget after a lab or sandbox is opened; it links to the existing simulated environment and does not provision or retain a remote session.

Homepage subscription pricing is based on the [official O’Reilly individual signup page](https://learning.oreilly.com/signup/), checked for the v0.4.50 update: $49 monthly or $499 annually (15% savings), plus applicable tax/VAT. The crossed-out $588 is twelve monthly payments, not a former annual price.

The homepage capability section uses the regular (outline) sparkle, robot, cloud, and shield-check icons from the same pinned Phosphor source as the shared icon set, under `docs/PHOSPHOR-LICENSE.txt`. These are an explicit visual exception requested for the section.

Homepage topic logo sources: [Flask](https://github.com/pallets/flask/blob/main/docs/_static/flask-icon.svg) and the black Blossom from the [official OpenAI logo pack](https://cdn.openai.com/brand/OpenAI-Logos-2025.zip). Brand marks identify learning topics; they do not imply affiliation or endorsement.

The Claude topic mark is from [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/claude.svg), rendered in its clay brand color.

Recommended-format card metadata and covers (v0.4.72):
- [Deep Learning with TensorFlow, Keras, and PyTorch](https://www.oreilly.com/library/view/deep-learning-with/9780136617617/): Jon Krohn’s video course, 7h 19m.
- [Certified Kubernetes Administrator (CKA) Exam Prep](https://www.oreilly.com/live-events/certified-kubernetes-administrator-cka-exam-prep/0636920459743/): Benjamin Muschko’s live event. No session date is displayed.
- [Designing Data-Intensive Applications](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/): book by Martin Kleppmann.
- [Designing Data-Intensive Applications audiobook](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781663728289/): Martin Kleppmann’s title, narrated by Benjamin Lange. The card credits the author.
- Cover images come from the corresponding O’Reilly `/covers/urn:orm:book:9781491903063/296w/` and `/covers/urn:orm:audiobook:9781663728289/296w/` endpoints. These title links open the official O’Reilly experience; the local prototype does not serve book or audio content.

Continue learning stores recently opened card identities on this device and shows at most two, newest first. Opening an environment directly also records it; existing active-content storage is retained as a fallback. The guided lab’s saved completion flag excludes it once finished. External books, courses, and events have no connected completion service in this prototype, and sandboxes have no finish action, so these remain resumable after opening. Continue learning cards show simulated 40% and 65% progress strips, independent of actual completion.

Author avatars use sample portraits from [Random User Generator](https://randomuser.me/documentation): [portrait 1](https://randomuser.me/api/portraits/men/75.jpg) and [portrait 2](https://randomuser.me/api/portraits/men/32.jpg). These are visual placeholders, not photographs of the named authors; the same author uses the same sample across formats.
