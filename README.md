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

The catalog contains 164 authored content units: labs across Azure, Python, Kubernetes, Scala, Swift, and .NET, plus the expanded programming sandbox collection. These are prototype catalog entries, not imported O’Reilly courses; only the existing TensorFlow card opens a runnable lab. No external author attribution is asserted for the authored summaries. The 164 entries include 60 labs, 60 cloud labs, and 44 sandboxes. Labs and Cloud Labs each display 15 cards per page across four pages, using the bundled topic logos. The Neural Networks TensorFlow card appears in Cloud Labs and opens its detail screen from anywhere on the card; Start lab then opens the existing experience; its plus action opens Add to playlist.

Technical references used to check the cloud challenge scenarios:
- [Azure Databricks Scala development](https://learn.microsoft.com/en-us/azure/databricks/languages/scala) — Scala notebook and job support; the notebook exercise specifies classic compute.
- [AWS SDK for Swift Lambda examples](https://docs.aws.amazon.com/sdk-for-swift/latest/developer-guide/lambda.html) — Swift Lambda handlers and Linux executable packaging.
- [ASP.NET Core minimal API database training](https://learn.microsoft.com/ga-ie/training/modules/build-web-api-minimal-database/) — API persistence with Entity Framework Core.

Playlist membership is saved locally under `oreilly-catalog-playlists-v1`. The catalog provides Learning next, Cloud practice, and Coding practice as starter playlists; selections persist across reloads on the same browser and origin. Cancel, close, and Escape do not save pending selections.

### Sandbox environments

All sandbox cards open their dedicated `sandbox-detail.html?topic=<id>` page, then launch `sandbox.html?topic=<id>`. Each environment reuses the lab workspace components without the instruction pane. Technology/version-specific editor state is saved under `oreilly-sandbox-<id>-<version>`, independently of guided-lab progress. Reloads renew the 10-minute timer; version changes save the current files and load the selected version's workspace. Restart restores only the current sandbox/version.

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

Continue learning stores recently opened card identities on this device and shows at most two, newest first. Opening an environment directly also records it; existing active-content storage is retained as a fallback. The guided lab’s saved completion flag excludes it once finished. External books and events have no connected completion service in this prototype, and sandboxes have no finish action, so these remain resumable after opening. Continue learning cards show simulated 40% and 65% progress strips, independent of actual completion.

Author avatars use sample portraits from [Random User Generator](https://randomuser.me/documentation): [portrait 1](https://randomuser.me/api/portraits/men/75.jpg) and [portrait 2](https://randomuser.me/api/portraits/men/32.jpg). These are visual placeholders, not photographs of the named authors; the same author uses the same sample across formats.

Capability-section stock photography from Pexels: [AI adoption — Matheus Bertelli](https://www.pexels.com/photo/man-using-laptop-wit-chat-gpt-16094047/), [practical coding — Christina Morillo](https://www.pexels.com/photo/person-using-silver-macbook-pro-1181467/), [server racks — Brett Sayles](https://www.pexels.com/photo/server-racks-on-data-center-5408005/), and [cybersecurity — Antoni Shkraba](https://www.pexels.com/photo/person-holding-black-tablet-computer-5475814/). Photos are illustrative and cropped to fit, and do not depict O’Reilly facilities or staff. See the [Pexels license](https://www.pexels.com/license/).

The video-course card opens `course-detail.html` before entering `course.html`, a simulated course viewer matching the supplied wireframe. The details screen reuses the lab details layout for the title, launch action, duration, overview, topics, and illustrative lesson outline. The floating resume widget continues directly to the viewer. The illustrative eight-lesson outline is not the published course’s actual table of contents. Each lesson simulates 45 seconds of playback; there is no licensed course video, audio, or transcript bundled. Play/pause, lesson selection, playback speed, contents visibility, and saved course progress work locally. Selecting a lesson does not mark it watched. Completed courses leave Continue learning; a course can also be resumed with the floating homepage widget. The verified publisher URL is retained as `sourceHref` in the recommendation metadata.

The filter sidebar uses the requested [Lucide panel-left-close](https://lucide.dev/icons/panel-left-close) and matching [panel-left-open](https://lucide.dev/icons/panel-left-open) icons, under the existing Lucide license in `docs/LUCIDE-LICENSE.txt`.

Course-view posters are illustrative, not frames from the published course: [single-layer network — Offnfopt, public domain/CC0](https://commons.wikimedia.org/wiki/File:Single-Layer_Neural_Network-Vector-Blank.svg), [network notation — QuantuMechaniX8, CC0](https://commons.wikimedia.org/wiki/File:Neural_Network.svg), and Pexels coding photos by [Godfrey Atima](https://www.pexels.com/photo/programming-code-on-computer-screen-5223887/) and Nemuel Sereti ([screen](https://www.pexels.com/photo/programming-language-on-a-screen-6424586/), [laptop](https://www.pexels.com/photo/programming-code-on-laptop-screen-6424590/)), under the Pexels license. Diagrams are contained without cropping; photos crop to 16:9. No actual course video is bundled. The contents tray animates its height, opacity, and upward offset, with reduced-motion support.

The course viewer simulates a 900ms skeleton load on entry and history restoration. Text, progress, and media placeholders preserve their layout; the logo and navigation remain available. Playback and lesson selection are inert until loading ends, then the horizontal strip smoothly centers the saved active lesson. Reduced-motion preferences disable pulse/fade/scroll animation.

Course entry/exit uses same-origin cross-document View Transitions: the O’Reilly logo is shared, full-navigation items dismiss/reappear in sequence, and the course back control slides from/to the left. Other route pairs skip this transition. Browsers without cross-document support use a fixed logo overlay and equivalent Web Animations choreography across navigation; reduced-motion uses normal navigation. The early transition script and render-blocking page modules ensure both header snapshots contain their populated elements. References: [Chrome cross-document transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document), [MDN pagereveal](https://developer.mozilla.org/en-US/docs/Web/API/Window/pagereveal_event).

The topics directory retains category navigation and a sticky alphabet index. Within the selected category, each letter has its own left column; topics to its right are grouped under subtopic headings. The taxonomy includes 417 topics across 10 categories and 55 subtopic groups. The nine existing topic logos are retained; additional topics use text-only pills. Keyword-based links may have no matching items in the small prototype catalog.

Topic content panels reuse matching local catalog cards. Missing formats and topics with fewer than eight matches include illustrative books, video courses, labs, and sandboxes generated from the selected topic; these samples have no content destination and do not represent published titles, but support the same local Add to playlist action as catalog cards.

The topic slide-out simulates lazy loading: approaching the bottom adds four skeleton cards, then reveals the next four entries from the same topic list after 800ms, looping without a network request. Closing or changing the selected topic cancels pending loading.

Topic-panel sample courses use illustrative estimated durations. Sample book authors Alex Morgan and Jordan Lee are fictional demonstration names, paired with the existing sample portrait assets. Lab sample cards use only the selected topic’s existing logo, when available.

Topic pills also use 87 local SVG logos from [Devicon](https://github.com/devicons/devicon/tree/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6) and [Simple Icons](https://github.com/simple-icons/simple-icons/tree/8bfa5320cbdd23ae5160ec5bb74e8464d1f48480). The mapping in `src/topic-pill-logos.js` is intentionally used only by the Topics pill renderer; content cards retain their previous logo metadata. Per-logo source URLs and pinned revisions are recorded in `src/assets/topic-pills/sources.json`, with the Devicon MIT and Simple Icons CC0 licenses alongside the assets. Simple Icons artwork uses its catalog brand colors. These logos identify the named technologies and do not imply endorsement.

The sandbox registry now includes 44 environments: the six existing entries plus 38 branded technologies from the Programming and development topic category. New sandbox cards appear first in the Sandboxes browse tab, with 15 cards per page. Each has a details page, local brand artwork, historical version presets, editable starter files, and a command listed in the generated workspace README. The terminal remains a local command simulator: literal print expressions and file inspection are supported, but no language runtimes, compilers, package managers, browser previews, or mobile simulators are installed or launched. Version values are illustrative historical presets rather than a claim of live runtime availability. New detail pages omit the historical fun-fact block instead of inventing facts.

The audiobook recommendation, topic audiobook cards, and author title link open `audiobook-detail.html` first. This course-style details page shows the author, overview, illustrative duration, and saved chapter completion. Start audiobook opens `audiobook.html` for the same title and sample. The viewer reuses the course header and Contents tray, with an illustrative full waveform instead of a video frame. Clicking or dragging seeks directly; hover previews highlight waveform bars. Arrow keys seek five seconds, Home/End seek to chapter boundaries, and dedicated controls skip back 15 or forward 30 seconds. Playback speed, chapter selection, play/pause, elapsed/remaining time, saved chapter positions, and watched progress are simulated locally. Overall progress counts each chapter’s furthest reached position or saved completion, so scrubbing and playback agree with the chapter indicators; rewinding preserves progress. The bar retains fractional percentage updates while its label uses whole percentages. Playback time is tracked separately. The waveform is deterministic illustrative geometry, chapter titles and durations are prototype fixtures rather than the published audiobook outline, and no licensed audiobook recording or narration is included. The related-book card has been removed; its entrance and exit behavior is recorded in [Audiobook motion](docs/audiobook-motion.md).

The audiobook header transcript control toggles a scrollable chapter transcript above the waveform, with timestamped paragraph groups and a faded lower edge. Transcript paragraphs are original prototype fixtures, not text transcribed from the published audiobook.

Transcript word highlighting uses illustrative word timings with variable phrase rhythm, quicker short words, and punctuation/paragraph pauses within each timestamp block, synchronized to the same simulated chapter clock and seek position as the waveform. Real recording alignment is not included.

Transcript expansion and collapse use the shared 320ms cubic-bezier(.22,1,.36,1) motion, with a 200ms opacity fade. The active waveform fills remaining player height as the transcript and Contents tray change. Short layouts preserve an internally scrollable player and usable transcript area; reduced-motion settings disable transcript transitions.

The audiobook transcript toggle uses the explicitly requested Lucide [Captions](https://lucide.dev/icons/captions) and [Captions Off](https://lucide.dev/icons/captions-off) SVGs, vendored in `src/audiobook-icons.js` under the existing `docs/LUCIDE-LICENSE.txt`.

The simulated transcript repeats its original sample paragraph groups across the chapter at roughly 200 words per minute (about one word every 0.30 seconds at 1×); the selected playback speed scales that cadence.

Audiobook card covers use the requested Lucide [Volume 2](https://lucide.dev/icons/volume-2) marker (ISC, `docs/LUCIDE-LICENSE.txt`) in both shared recommendation cards and Topics sample cards.

The audiobook More options menu uses Lucide Ellipsis and offers Reset progress. Its confirmation modal pauses playback; Cancel resumes it when appropriate. Confirm resets every chapter’s position, completion, furthest position, and listening time, returns to the first chapter paused, and preserves playback speed.

Audiobook speed uses a fixed set: 0.5×, 0.75×, 1×, 1.25×, and 1.75×. The active rate stays at the control; the other four reveal above or below it in speed order. Unsupported previously saved rates fall back to 1×.

The homepage subscription banner uses an original generated natural-history-style tiger engraving at `src/assets/illustrations/tiger-with-two-cubs.png`. It is decorative, shown prominently on the right through a screen blend of its original engraving, and does not intercept pointer input.

The account invitation banner pairs an original generated elephant and penguin engraving in `src/assets/illustrations/account-elephant-penguins.png`, displayed in original black and white at full opacity on the empty right side without intercepting controls.

The hero displays only the static `chameleon-branch-monochrome.png` illustration with the existing screen blend.

Topics uses an original generated black-and-white owl at `src/assets/illustrations/owl-on-branch.png`. The tarsier portrait at `src/assets/illustrations/topics-tarsier-portrait.png` appears in the interactive listing empty state. Its decorative container flexes into the remaining category-sidebar space and uses object-fit contain, without adding height when the category list fills the pane.
