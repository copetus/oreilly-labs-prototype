# Labs — Annotated Design Requirements for Implementation

Implement only the remaining, practical gaps between the current Labs prototype and the annotated Figma requirements below. Preserve working behavior and use the linked design nodes to judge visual fidelity.

## Instructions to the implementation agent

> Before making changes, inspect the existing implementation. Ignore any requirement that has already been successfully implemented, is not easily simulated in this prototype, or requires real external resources, credentials, services, or infrastructure. Do not rebuild working features or provision real resources to satisfy this brief. Where an existing, straightforward local simulation can express the intended UI behavior, use it. Record skipped items and a short reason in the handoff; keep that report outside the lab interface.

Treat this as a gap audit followed by scoped implementation, not a request to build every feature in the file. For partially implemented requirements, change only the missing or incorrect behavior. Do not treat a feature's presence as proof of success: verify its states, appearance, and relevant interactions first.

Source: [Labs Figma file](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=0-1). This extraction covers 39 Note annotations, five dedicated specification frames, related component variants, and a loose code typography annotation. No native Figma annotation entries or component descriptions were found in the inspected node types. Requirement text, exploratory notes, hidden examples, and deprecated designs are distinguished below. Figma was read only for this task.

## Scope and precedence

- Follow the repository's current AGENTS.md and the user's explicit instructions. Implement only interface elements shown in the supplied references or explicitly requested. Keep prototype controls, technical explanations, and implementation status in documentation.
- Use the shared font-size tokens: 12, 14, 16, 24, 32, and 48px. Preserve existing Inter, Outfit, and Roboto Mono scopes. The 160px canvas headings and Figma Section labels are design-file organization, not application UI.
- The current repository also requires shared spacing tokens of 0, 2, 4, 6, 8, 16, 24, and 32px; default vertical separation is 16px, with 8px between consecutive instruction paragraphs. Intrinsic dimensions such as the 330–600px sidebar range are separate from spacing tokens.
- Use the actual component and screen properties to resolve transcription errors in notes. Do not infer new controls, labels, badges, metadata, or flows from research comments.
- Demo Only — Not for Reference, deprecated examples, Challenge (Out of Scope), and unresolved questions are not implementation requirements.
- References to MUI, LeetCode, Jira, CodeSandbox, xterm.js, and historic infrastructure explain intent or provenance. They do not authorize redesigning the app to match those products, replacing its libraries, or adding external integrations.

## Session state model

The diagram below summarizes the four explicitly documented connection states. It describes UI state transitions that may be simulated locally; it does not require Socket.io, Katacoda, Kubernetes, or any remote session service. “Refresh / reconnect” means an existing app or browser transition, not a new control to add.

```mermaid
flowchart LR
    C["Connecting… + spinner"] -->|"Resources ready / session starts"| A["Active countdown"]
    A -->|"Timer reaches zero"| E["Session Expired + warning icon"]
    A -->|"Connection / resource lost"| D["Disconnected + warning icon"]
    D -->|"Refresh / reconnect begins"| C
```

This diagram is a synthesis of the documented triggers, not a specification for automatic retry timing or a new reconnect control.

## Actionable requirements

### LAB-01 — Resizable instructions sidebar

Source: [Resizing the sidebar requirement](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1993-6358); [interaction references](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2031-6558).

- The boundary between instructions and terminal is draggable horizontally.
- Hovering the boundary emphasizes the sidebar's right border with the existing primary color and exposes a horizontal resize cursor.
- Dragging left or right changes sidebar width, clamped to 330–600px.
- Instruction text wraps with the new width. Existing scrolling, step navigation, code actions, and terminal behavior continue working.
- Implementation clarification: the note says “resize-w”; use a valid horizontal CSS resize cursor such as w-resize or ew-resize. No new user-facing resize handle label is specified.
- Acceptance: test both limits and intermediate widths, including long paragraphs and command content.

### LAB-02 — Overflow and scrollbar visibility

Source: [Scrollbar requirement](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1899-5861).

- When text overflows a container such as the instructions pane, a scrollbar must be present and remain present while overflow exists.
- When content fits, do not display an unnecessary scrollbar.
- Re-evaluate overflow when sidebar width or step content changes.
- Acceptance: inspect a long step and a short step at narrow and wide pane widths.
- Precedence: adjacent notes question scrollbar necessity or suggest an article; those are research questions. The explicit Requirement note above states the behavior to follow.

### LAB-03 — Executable command affordances and states

Sources: [Executable code interaction specification](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3483-10406); [Pending-resource annotation](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3483-10407); [Executable/non-executable distinction](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2882-8532); [Code Sample variants](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1762-7394); [Execution icon intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1668-5626).

- Distinguish executable code from plain code with the depicted angled return-arrow icon. Match its weight to the text.
- While the required execution resource is pending, prevent execution, hide the return-arrow icon, and show a not-allowed cursor on hover.
- The pending state loops opacity between 100% and 80%, or an accessible equivalent. Animation duration is not specified. Respect any existing reduced-motion handling; do not invent a new animation setting.
- When execution becomes available, show the arrow and a pointing-hand cursor on hover.
- Hover uses a subtle 1px #CACBD6 border and a 4px radius, as shown.
- While the mouse is down, use #302F2A background and white text, then restore the appropriate state on release.
- Default command styling is Roboto Mono Medium, 14px text with 24px line height, foreground #54595E, and background #F3F2F5. Use repository tokens for the font size.
- Clarification: the spec text contains invalid hex “#5459SE”; the actual command text fill resolves to #54595E. The border callout corresponds to the hover example; the Initial variant has no visible stroke.
- Acceptance: check pending, available, hover, and pressed states. Use an existing local command simulation; skip real execution infrastructure.

### LAB-04 — Connection indicator and session timer

Source: [Lab Connection Status specification](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3764-9792).

| State | Trigger / condition in the design | Required presentation |
|---|---|---|
| Connecting | Launch or refresh while connection is being established | “Connecting…” with a looping spinner |
| Session Active | Resources available and connection stable; session has started | Remaining-time countdown |
| Session Expired | Countdown reaches zero / session expires | Replace digits with “Session Expired” and the depicted triangular warning icon |
| Disconnected | Connection or resource availability is lost | Replace digits with “Disconnected” and the depicted triangular warning icon |

- These states belong to the timer / status component. Match the state labels and icon treatment in the reference.
- Socket.io and Katacoda appear as historical trigger explanations; do not implement those services.
- The annotation does not settle reconnection retry timing, session extension behavior, or new controls. Preserve successful existing simulation semantics.
- Acceptance: verify all four visual states and the transition to expiration using existing local fixtures or URL parameters.

### LAB-05 — Copy to Editor

Sources: [Copy to Editor interaction specification](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4232-32284); [Copy To Editor component](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4208-5909); [Copy to Editor screen Section](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4907-7663).

- The control copies the demonstrated code into the editor using the existing local workflow. Match the target insertion behavior shown in the applicable screen; do not infer new destination controls.
- Default state communicates availability, with a 1px #CACBD6 border and 4px radius. The annotated control height is 28px.
- Hover subtly darkens the border. The actual component hover border is #54595E.
- Keyboard focus must be visible with an 8px gap between the control and its focus outline.
- Mouse-down uses white text on #302F2A to confirm the press. Release restores the appropriate state.
- The containing frame is named “Copy to Clipboard button States,” but its heading, examples, and component references say Copy to Editor. This specification belongs to Copy to Editor.
- A hidden legacy example describes a temporary successful-copy confirmation lasting a few seconds. Treat that as optional / historical, not a new mandatory visible state; the current component set contains Default, Hover, and Clicked variants.
- Acceptance: verify the correct code reaches the local editor and check default, hover, focus, and pressed appearance.

### LAB-06 — Copy to Clipboard

Sources: [Copy To Clipboard variants](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3204-14662); [Tooltip component](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3203-14419); [Clipboard screen examples](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4907-7662); [Interaction intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3533-10067).

- Use the existing code-copy affordance and the depicted copy glyph.
- Match Default and Hover variants: white fill, 4px radius, 1px #CACBD6 border at rest, darkening to #54595E on hover.
- Tooltip text is “Copy Code” in the default / hover examples. The Active variant shows the successful-copy text “Copied!” and the depicted success icon.
- Reserve success feedback for an actual successful clipboard operation; do not show a success state merely because the pointer went down. This is implementation guidance to preserve the confirmation's meaning.
- The design does not specify an exact reset duration. Preserve a working brief confirmation interval if one already exists.
- Use the local browser clipboard when available; skip unrelated external clipboard services.
- Acceptance: confirm copied content and the visible / accessible success feedback. Preserve working failure handling.

### LAB-07 — Keyboard navigation and focus indication

Source: [Keyboard Focus Order & Indication specification](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4287-39074).

- Every interactive element must be keyboard focusable and have a perceivable focus indicator.
- The focus outline is separated from the element's bounds by 8px. Match the illustrated outline treatment; no new label or badge is implied.
- Keyboard navigation begins in the sidebar, because it contains the primary lab-completion and exit actions, before moving to workspace controls.
- The numbered example marks the sidebar back / exit action first, an executable command second, and Continue third. Positions 4–8 mark the terminal tab, add-terminal action, full screen, settings, and terminal region, respectively; the terminal-region mapping is inferred from the marker's location in the illustration.
- These are examples of order, not permission to create missing controls. Include all existing interactive elements in a coherent order within the illustrated groups. The numbers, focus rectangles drawn as explanation, and smart guides are documentation, not visible app UI.
- Acceptance: traverse the implemented screen with keyboard only, checking visible focus, sidebar-first order, and usable activation of existing controls.

### LAB-08 — Instruction formatting and block quotes

Sources: [Instruction typography intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1899-5858); [Block-quote specification](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4411-6041); [Code typography annotation](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1849-5806).

- Preserve familiar developer-documentation hierarchy while using the project's O'Reilly visual identity and current font scopes. Do not copy another site's typography wholesale.
- Use the documented Roboto Mono Medium 14px / 24px styling for code samples.
- Block quotes emphasize excerpts and provide a visual reading anchor.
- Render a 4px left border in #CACBD6, separated from the quoted text by 24px.
- The quote annotation explicitly advises no additional styling. Do not add an invented background, quote icon, or extra ornament.
- Acceptance: compare ordinary paragraphs, command samples, and quotes against their respective references; verify wrapping after resizing.

### LAB-09 — Inline images

Sources: [Inline image requirement](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1902-6443); [Image component](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1902-6440).

- Images may have different dimensions, aspect ratios, and transparency.
- Match the existing image component presentation so embedded screenshots of code remain distinguishable from live text.
- Preserve image proportions and transparency. The note specifies intent, not a universal border, fixed size, caption, or new zoom behavior.
- Preserve already implemented image expansion if it is working; this note alone does not request adding it.
- Acceptance: inspect the existing inline-image examples and ensure surrounding text continues to wrap and scroll properly.

### LAB-10 — Solutions remain distinct from instructions

Source: [Solution styling intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3893-6514); [Solution variants](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3787-6480); [Show Solution screen Section](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4907-7659).

- When an existing solution is displayed, use the depicted solution treatment so learners can distinguish it from the main instructions.
- Reuse the solution component / styles, rather than presenting an indistinguishable paragraph.
- Preserve existing step-verification behavior. Real Kubernetes task validation is outside this brief; a simple existing local simulation may remain.
- Acceptance: compare the instructions and revealed solution, including long content.

### LAB-11 — Terminal behavior, colors, and icon meaning

Sources: [Terminal functionality requirement](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1757-6498); [Terminal color requirement](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1837-5787); [Color semantics](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1899-5876); [Icon provenance](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1762-6503); [Copy icon intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1668-5623).

- Preserve the terminal's existing foundational interactions and mental model. The note references xterm.js as the original terminal technology; it does not require replacing a working local simulator.
- Terminal foreground and background colors must remain readable while preserving the meaning of output colors. Reuse the depicted palette or existing equivalent tokens.
- One color may represent multiple meanings where those meanings are conceptually related or indistinguishable in context. Do not introduce unrelated semantic reuse while adjusting colors.
- The notes identify MUI Material v5.4.0 as historical icon provenance and discuss copy-glyph conventions. Match the referenced glyph meanings and visual weight. The current repository uses a bundled Phosphor subset; do not replace that dependency solely because of the provenance note.
- Acceptance: existing supported terminal commands and interactions still work; output colors remain intelligible; copy and execution icons remain distinct.
- Do not add a color-scheme designer or customization UI: the links are references, not a specification for new controls.

### LAB-12 — Overview callout intent

Source: [Top-right callout intent](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2464-7965).

- Where an overview is already in scope and includes this region, preserve the top-right callouts that prominently present the content attributes shown in the screen, helping learners decide whether to launch the lab.
- Do not invent additional skill levels, definitions, metadata, or badges from this note.
- If the current prototype does not include the overview, record this as outside its present scope rather than adding a new route for this brief.

## Verify existing implementation before scheduling work

The repository README documents the following existing capabilities. These are audit candidates, not a claim that every requirement above is already satisfied:

- Connecting → connected simulation, countdown, disconnected / expired states, browser online / offline events, and status / seconds URL fixtures.
- Copy-to-editor and clipboard-related instruction components.
- Simulated terminal commands and narrow validation of a Keras example; no real interpreter or cloud environment.
- Three-step lesson navigation, incomplete-task warning, and a successful-run gate before continuing from step 2.
- Editable local files, editor font-size setting, local persistence, and keyboard shortcuts.
- Inline-image expansion and keyboard activation.
- Shared typography and spacing tokens, plus an existing bundled icon set.

Verify the specific appearance and interaction required by each LAB item. Mark successful matches “already satisfied”; do not rewrite them. This extraction did not perform a full implementation audit or run the application tests.

## Deferred, historical, and excluded annotations

These notes are retained here to prevent exploratory language from turning into unrequested implementation work.

| Topic | Source | Treatment |
|---|---|---|
| A leveling system with definitions “would be useful” | [Level definitions](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2387-10323) | Unresolved proposal; do not add a level taxonomy or definitions. |
| Whether sandbox estimated times should be removed / A-B tested | [Sandbox timing](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1668-5586) | Research question in a Demo Only group; no implementation instruction. |
| Admin personas / IBM indicators | [Persona reference](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1732-5839) | Reference only; no concrete behavior specified. |
| “Academic doesn't have access” | [Authorization note](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1737-5845) | External entitlement policy; skip authorization / account-tier work. |
| Remove welcome page; what happens during very long loading? | [Welcome / loading questions](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1737-5855) | Unresolved questions; do not remove screens or invent timeouts. |
| Are scrollbars necessary; is browser scrolling sufficient? | [Scrollbar article](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1744-5880), [Scrollbar research question](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1744-5883) | Research; follow explicit LAB-02 requirement. |
| LeetCode styling inspiration | [Styling reference](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1762-8911) | Intent / background, not a redesign instruction. |
| Look into FigJam session extension | [Session extension](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2752-8914) | Research only; no duration, trigger, or interaction specified. |
| Recommendations: next lab in a set; system / editorial selection for standalone labs | [Set recommendation](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3195-9579), [Standalone recommendation](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3195-9582) | Both are in Demo Only. Do not build recommendation infrastructure; retain existing static content if applicable. |
| Deprecated design explicitly says “DO NOT IMPLEMENT” | [Deprecated warning](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2480-8055) | Excluded. |
| Challenge sample | [Challenge reference](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1663-5430) | Explicitly out of scope. |
| Copy to Editor success example | [Hidden confirmation example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4232-32271) | Hidden historical example; not a mandatory addition. |
| Critique session / old FigJam | [Critique history](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1668-5630) | Historical context only; no additional file was supplied or inspected. |
| Product brief, project plan, roadmap, Amplitude dashboard, release change log | [Project background](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2492-7974) | Background references; do not add analytics, dashboards, integrations, or rollout logic. |
| Research synthesis supporting architectural direction | [Research history](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3299-14605) | Context only; linked research was not inspected. |

### Content and provenance notes

These identify example lessons, layouts, or component groups rather than additional functionality:

- [Author layout references](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1613-7942): multiple authoring layouts exist; no new authoring system is requested.
- [Kubernetes example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1613-6305): Kubernetes Volumes: Dynamic Volume Provisioning.
- [Formatting example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1762-8908): TypeScript Fundamentals: Functions illustrates more instruction formatting.
- [Python example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=3251-14400): Hands-On Python Foundations / Getting Started with Python was noted as implemented in a new frontend.
- [Copy-to-editor example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=4232-32214): Neural Networks: Declare a Neural Network in TensorFlow.
- [Split-workspace example](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=1922-6305): TypeScript Fundamentals: Combining Types; only part of step 1 is represented.
- [Connection-status label](https://www.figma.com/design/8jpwumBqak9WPSLmfsL9Ej/Labs?node-id=2833-8043): labels the connection-status component group.
- Loose “Deleting the objects” and “Congratulations!” text in Steps & Solutions is lesson content, not an extra system requirement.
- Interactive v1.1 cards contain sample content and actions; they were not treated as sticky-note specifications.

## Ambiguities to preserve explicitly

1. No exact pulse duration, clipboard confirmation reset duration, or focus-outline color / thickness is specified in the extracted prose. Consult the matching visual component and preserve a successful implementation; do not invent new settings.
2. The pending pulse permits an accessible equivalent. Preserve existing motion preferences and avoid changing working behavior solely to match an arbitrary animation duration.
3. General scrollbar research conflicts with an explicit Requirement note. Follow the explicit overflow-only persistent-scrollbar requirement.
4. Copy-to-editor's specification frame has a misleading clipboard name; its visible heading and component identify the intended control.
5. MUI provenance differs from the current repository's Phosphor implementation. Follow current project constraints and match meaning / appearance using the existing icon approach.
6. These annotations do not establish real backend services, authentication rules, recommendation algorithms, a production terminal, or compliance certification.

## Implementation and acceptance handoff

Work through the applicable LAB requirements with the smallest changes needed. For each one, record: requirement ID; disposition (already satisfied / implemented / partially implemented / deferred); source node; verification performed; and any skipped part with its reason. No approval is required for skipping work under the opening clause.

Exercise the existing component preview and applicable prototype screens. Check narrow / wide sidebar widths, overflowing / short instructions, keyboard focus and activation, command readiness states, successful copying, solution presentation, and the four simulated session states. Run the repository's existing relevant checks for the changes made; avoid tests that merely mirror styling declarations.

Keep testing fixtures and implementation reports in documentation or existing development mechanisms. Do not add visible prototype controls, extra badges, help text, state labels beyond the reference, or technical explanations to the lab.

Deliver a short gap report describing what changed, what was already correct, what was skipped, and how the applicable work was verified. If a requirement genuinely cannot be determined from its source, leave that part unchanged and flag the uncertainty; continue the remaining authorized work.

