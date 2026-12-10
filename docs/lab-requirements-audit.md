# LAB requirements audit

Baseline: 0.2.23. Requirements: [implementation brief](figma-implementation-brief.md). Code, main lab and component preview inspected before editing; relevant Figma component screenshots and interactions inspected read-only.

| ID | Initial classification | Baseline evidence / scoped work |
|---|---|---|
| LAB-01 | Missing and feasible | No draggable boundary. Add horizontal resizing, constrained to 330–400px by AGENTS.md; the reference's 401–600px range is deferred. Preserve responsive small-screen layout. |
| LAB-02 | Partially implemented | Step 2 overflowed (854px content / 614px viewport); step 3 fit (614/614). Internal scrolling works, but native overlay scrollbars do not guarantee persistence. Style overflow-only scrollbars. |
| LAB-03 | Partially implemented | Connecting step 3 still exposed an enabled command and return arrow. Preview's disabled command retained the arrow and had no pulse. Bind readiness to the existing session simulation; align code colors/weight/line height. |
| LAB-04 | Partially implemented | Connecting, active, disconnected and countdown-to-zero fixtures work. Expiration uses a hollow ring instead of the required warning triangle. Align the symbol and error color treatment. |
| LAB-05 | Partially implemented | Copy to Editor replaced explore.py with the demonstrated source; navigation/validation still worked. Align border/pressed colors and 8px focus offset. Preserve matching action heights, padding and radius required by AGENTS.md. |
| LAB-06 | Already satisfied | Browser click produced accessible “Code copied” and “Copied!” feedback after the awaited clipboard write. Figma's Active variant retains the copy glyph (rather than a separate check). Preserve success timing and tested rejection handling; shared border/focus alignment applies. |
| LAB-07 | Partially implemented | DOM and keyboard order begin with the global header. Move lab before header in source order while preserving visual placement. Audit editor keyboard escape and focus visibility. |
| LAB-08 | Partially implemented | Existing Inter/Outfit/Roboto Mono scopes and hierarchy work. No quote renderer or preview exists. Add the specified unornamented quote component in the developer preview; preserve the user's explicit smaller 12px code-block size. |
| LAB-09 | Already satisfied | Existing SVG preserves its viewBox/proportions. Enter opens centered modal, Escape closes, surrounding lesson scrolls. Preserve working expansion and image hover. |
| LAB-10 | Deferred | No existing solution or reveal flow in this TensorFlow lab or component preview. Do not invent answers or a reveal control. Existing successful-run verification was exercised and remains in scope for regression checks. |
| LAB-11 | Already satisfied | Help and python explore.py produced readable simulated output and successful 16-parameter validation. Terminal help did not expand the workspace. Preserve the simulator and bundled Phosphor icon meanings. |
| LAB-12 | Deferred | No overview page/region exists; brief explicitly excludes adding one. |

## Precedence and exclusions

Preserve the 400px pane cap, 8px control corners, 24px bold icons, 4px/8px control padding, matching copy-action heights and explicitly requested 12px code-block size. Those override the reference's 600px maximum, 4px corners, 28px action height and 14px code-block text. Commands use 14px. No new lab metadata, demonstration controls, external runtime or service is introduced. Historical, hidden, deprecated, exploratory and infrastructure-dependent items remain excluded as listed in the brief.

## Verification after changes

| ID | Result and verification |
|---|---|
| LAB-01 | Implemented the feasible range. Pointer drags clamped to 330 and 400px, intermediate 362px; Home/End/ArrowRight produced 330/400/338px. The boundary is outside the scrollbar hit area. Compact layouts retain their responsive widths and hide the separator. 401–600px deferred by repository precedence. |
| LAB-02 | Implemented persistent, overflow-only tracks. On macOS Chromium, long-step offset/client widths were 349/341px (8px track), short step 349/349px (none). Content and track update with step/width changes. Standard scrollbar colors initially suppressed custom WebKit tracks; corrected and visually rechecked. |
| LAB-03 | Implemented readiness binding and reference styling. Connecting/disconnected/expired fixtures disable commands and omit arrows; connecting pulses. Connected command Enter runs the existing simulator. Computed default styling: Roboto Mono 500, 14px/24px, #54595E on #F3F2F5. Hover/pressed rules match referenced colors while retaining requested gray hover/8px corners. Native disabled activation and ready→unavailable transitions covered by a behavioral test. |
| LAB-04 | Existing lifecycle retained; expiration now uses the warning triangle and red error palette. Checked Connecting, Active, Disconnected, explicit Expired, and a 3-second countdown-to-expiration. Existing reducer tests cover frozen time, reconnect and irreversible expiration. |
| LAB-05 | Existing exact file replacement preserved. Compared the action's complete source with editor value: equal. Both copy actions remain 42px high. Shared borders/press colors aligned; keyboard focus offset measured at 8px. Reference's 28px height/4px corners deferred by current control/icon requirements. |
| LAB-06 | Working copy behavior preserved. Read browser clipboard after main-lab copy: exact Python source including final newline. YAML preview copy produced all 339 characters. “Code copied” and “Copied!” appeared after success and reset. Existing failure handling plus new asynchronous success-order test pass. Figma Active variant retains its copy glyph. |
| LAB-07 | Implemented sidebar-first source order without moving the visual header. First Tab focuses Back to learning with visible 2px outline and 8px gap. Separator is keyboard operable. Editor retains indentation but supports Escape then Tab to leave; verified focus advances to Terminal. Light workspace outlines remain visible, with room around editor to avoid clipping. |
| LAB-08 | Added escaped semantic quote renderer and developer-preview example only: computed 4px #CACBD6 left border, 24px inset, transparent background. Existing font scopes and sizes preserved; commands/code use loaded Roboto Mono Medium and 24px line height. The user's explicit 12px block-code size takes precedence over 14px reference. |
| LAB-09 | Preserved. Enter/Space opens the SVG in centered modal with original 360:175 viewBox; Escape restores focus to image. Proportional sizing/overlay verified. No new lab illustrations or captions. Other image formats have no existing lesson fixture; no replacement content invented. |
| LAB-10 | Deferred: no current solution content or reveal flow. Existing task gate preserved: copying invalidates completion; successful local Python validation permits Continue and Finish; completion dialog verified. No real task validation added. |
| LAB-11 | Preserved. Exercised help, ls, pwd, cat README.md, clear, python explore.py and completion. Help left IDE height unchanged at 582px. Readable 16-parameter success output remains. No terminal-library or icon-library replacement. |
| LAB-12 | Deferred: overview absent, explicitly outside this brief's scope. |

Responsive regressions: 1004×985 desktop, 390×844 portrait, 844×390 short landscape. Body dimensions matched the viewport; internal panes retained scrolling and proportional sizing. Reference screenshots inspected for resize, session status, focus order, command states, copy actions, quotes and solutions. No Figma writes.

Existing checks: `npm run check` passes; `npm test` passes all 15 tests, including meaningful readiness transitions, asynchronous clipboard confirmation, escaped quote content and pointer capture/keyboard/compact resize behavior. Mouse hover/pressed styling was compared in source and the component-state preview; no claim of a production backend or accessibility certification is made.

## Follow-up: updated resize specification (0.3.4)

The user subsequently explicitly requested the full LAB-01 range of 330–600px. This supersedes the earlier 400px cap and its deferral recorded above. The drag/keyboard clamp, pane maximum, accessibility maximum and current repository rules now use 600px. Default width and compact responsive behavior remain in place. The actual right border highlights in the primary color on boundary hover or drag, and dragging preserves the pointer grab offset.
