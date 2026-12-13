# Changelog

## 0.3.46 — 2026-12-12

- Apply the selected animation settings: downward linear wipe for 300ms, hold 20ms, fade 1080ms; start #ef5b5b at 33%, middle #f58b8b at 0% positioned at 76%, end #ffb5b5 at 26%. Use these defaults in both the lab and animation controls.

## 0.3.45 — 2026-12-12

- Add a separate animation wireframe with adjustable direction, timing, easing, gradient colors/opacity and midpoint, replay/reset controls, and copyable JSON specifications. Share the animation renderer with the lab while preserving current defaults.

## 0.3.44 — 2026-12-12

- Compact toast feedback to 4px vertical and 8px horizontal padding, with a 4px left inset for success icons.

## 0.3.43 — 2026-12-12

- Reverse task feedback to a clearer top-down wipe across the entire scrollable viewport, using a stronger red gradient, a full-height pause, and a slower 1.2-second reveal/fade.

## 0.3.42 — 2026-12-12

- Position standard UI dialogs 20% down from the viewport top, keeping horizontal centering and internal scrolling within the remaining viewport height.

## 0.3.41 — 2026-12-12

- Replace the flat task pulse with a bottom-up gradient wipe, stronger red at the bottom fading to light red above, then clearing. Keep it over the content and beneath the alert without intercepting interactions.

## 0.3.40 — 2026-12-12

- Match the restart dialog’s Cancel hover to the close button’s light-gray background, preserving 8px rounded corners.

## 0.3.39 — 2026-12-12

- Pulse the scrollable instructions background in a stronger alert red on every blocked Continue/Finish attempt. Repeated attempts restart the pulse; clearing the alert cancels it, and reduced-motion preferences are respected.

## 0.3.38 — 2026-12-12

- Describe restart outcomes plainly, match the dialog heading to the instructions’ Outfit font, increase action padding to 6px vertically and 16px horizontally, and add a rounded light-gray close-button hover.

## 0.3.37 — 2026-12-12

- Restore code blocks’ 16px outer padding and match their text size to executable commands at the shared 14px type token, including compact layouts.

## 0.3.36 — 2026-12-12

- Reduce terminal tabs’ outer horizontal spacing from 8px to the next smaller token, 6px, preserving label padding and close controls.

## 0.3.35 — 2026-12-12

- Fully round the restart button container, including its green hover surface.

## 0.3.34 — 2026-12-12

- Match code-block outer padding to executable commands: 4px vertically and 8px horizontally. Preserve the copy actions and their internal separation from the code.

## 0.3.33 — 2026-12-12

- Remove the extra gap before the restart button so its icon sits 8px from the countdown, matching the dot-to-countdown spacing.

## 0.3.32 — 2026-12-12

- Give the connected timer’s restart button a distinct, slightly darker green hover background while retaining its green icon and rounded corners.

## 0.3.31 — 2026-12-12

- Compact the timer pill to 2px top, bottom and right padding, preserving 8px on the left and the restart button’s icon size and hit area.

## 0.3.30 — 2026-12-12

- Reduce Copy to Editor vertical padding from 4px to 2px and resize the adjacent clipboard action to the same height, retaining its square proportions and 18px icon.

## 0.3.29 — 2026-12-12

- Add a restart icon inside the session pill and a confirmation dialog. Confirmation clears saved lab work and restarts with original files, empty progress, default panes and terminals, and a new ten-minute session. Cancellation preserves work.

## 0.3.28 — 2026-12-12

- Float the incomplete-task alert over lesson content, 8px above the actions footer, with a brief shake on each blocked attempt and a reduced-motion alternative.

## 0.3.27 — 2026-12-12

- Use Phosphor’s filled check-circle for the step indicator, light gray (#d1d3d6) when incomplete and green when complete. Preserve its right-hand placement and completion logic.

## 0.3.26 — 2026-12-12

- Center breadcrumb contents and align sidebar headings with the first activity icon.
- Switch activity controls between exclusive Explorer, Search, Source Control, Terminal and Settings panes with local file search, change lists and terminal selection.
- Animate instruction images from their source position into the lightbox and back, respecting reduced motion.
- Add a functional outlined-circle/check step marker to the right of the step label, driven by existing required-command progress.

## 0.3.25 — 2026-12-12

- Reveal terminal and editor tab close buttons on tab hover or keyboard focus only. Reserve their existing space while hidden to prevent layout shifts.

## 0.3.24 — 2026-12-12

- Size the editor input and highlighting overlay to their text content with 8px padding instead of stretching the input across the full canvas.
- Recalculate for typing, file changes, fonts and pane resizing; cap at the editor viewport and retain synchronized scrolling and line numbers.

## 0.3.23 — 2026-12-12

- Separate open editor tabs from Explorer files. Add X controls that close viewers without deleting files or edits; reopening from Explorer appends and selects the file.
- Persist open tabs, select a neighbor on close, support closing every tab, and retain Copy to Editor/new-file opening.
- Center file icons, labels and close buttons in a shared flex row while preserving VS Code-style selected surfaces.

## 0.3.22 — 2026-12-12

- Turn terminal add, close and expand/restore glyphs white on hover, retaining their existing background treatments.

## 0.3.21 — 2026-12-12

- Match non-executable code block corners to the executable commands’ 8px radius.

## 0.3.20 — 2026-12-12

- Match the supplied VS Code file-tab presentation: muted inactive tabs on a continuous strip, brighter active text, rounded active top corners and a matching editor surface.
- Remove the blue active-tab accent and hard tab dividers; use the shared 14px text token and retain file switching and dark hover states.

## 0.3.19 — 2026-12-12

- Restore 4px right padding on closable terminal label groups, matching their 4px top and bottom insets.

## 0.3.18 — 2026-12-12

- Anchor executable-command return icons to the final wrapped line at the lower right, preserving their single-line optical position and 18px size.

## 0.3.17 — 2026-12-12

- Remove the extra right inset from closable terminal label groups, retaining the close button’s own 8px horizontal padding and hit area.

## 0.3.16 — 2026-12-12

- Match the active terminal label-and-icon outline to the terminal control bar border (#44463f), reducing its visual prominence.

## 0.3.15 — 2026-12-12

- Lighten the active terminal outline to #e0e3e7 and retain its full label-and-close-icon group scope.

## 0.3.14 — 2026-12-12

- Outline the active terminal tab’s rounded label container with a light 1px inset boundary, retaining the underline, hover states and existing dimensions.

## 0.3.13 — 2026-12-12

- Lighten resting code borders to #e0e3e7 while retaining the darker #cacbd6 executable-command hover border.

## 0.3.12 — 2026-12-12

- Add the shared 1px light gray border to executable commands, non-executable code blocks and inline code, preserving pressed and keyboard-focus states.

## 0.3.11 — 2026-12-12

- Reduce terminal-close glyphs to 16px while preserving centered 40 × 32px hit areas.
- Give close controls a lighter dark hover surface distinct from their containing tab.

## 0.3.10 — 2026-12-12

- Center icon-only button glyphs with flex alignment, removing the text-baseline offset from terminal add and expand/restore controls while preserving icon sizes and control padding.

## 0.3.9 — 2026-12-12

- Add an accessible X control inside each added terminal’s label container. Closing discards its simulated output, history and draft, while retaining other sessions and selecting a neighbor if the active terminal closes.
- Keep terminal identifiers unique after removal and addition; retain the original terminal.

## 0.3.8 — 2026-12-12

- Add a bold Phosphor plus control after the terminal tabs with the existing dark hover treatment.
- Append/select new terminals and preserve each tab’s output, history, draft and scroll position. Support keyboard tab switching and horizontal overflow without expanding the layout.

## 0.3.7 — 2026-12-12

- Increase terminal tab labels to 16px with 8px vertical / 16px horizontal inner padding and a larger outer tab.
- Keep hover on the rounded inner label and use a short centered active underline, retaining the dark theme and full-width tab-bar border.

## 0.3.6 — 2026-12-10

- Make the IDE/terminal horizontal boundary draggable and keyboard accessible, retaining the existing initial 2:1 split.
- Stretch both panes with elastic resistance at the height limits and spring back on release; preserve proportions across viewport resizing and terminal maximize/restore.

## 0.3.5 — 2026-12-10

- Apply elastic drag feedback to the whole pane width and its wrapping content, then spring back to the 330–600px limits on release.

- Show a 2.5-second Instructions skeleton on reload, matching the supplied sparse heading, body and footer placeholders. Keep loading content inert and announce the pane as busy.
- Reduce keyboard focus-outline gaps to 2px throughout the app and component preview.

## 0.3.4 — 2026-12-10

- Expanded Instructions sidebar resizing to 330–600px, including keyboard and accessibility limits.
- Highlighted the actual sidebar border on hover/drag, prevented pickup jumps and added elastic edge feedback with a reduced-motion-aware rebound at both limits.
- Retained the initial width, compact responsive layouts, internal scrolling and proportional workspace sizing.

## 0.3.3 — 2026-12-10

- Reset the session timer to 10:00 on every normal page reload, retaining files and lesson progress.

## 0.3.2 — 2026-12-10

- Set sessions to 10 minutes, cap legacy longer timers and renew exhausted saved time on normal reload instead of immediately expiring again.
- Preserve positive remaining time, files, lesson progress and explicit status/seconds fixtures.
- Ignore empty seconds parameters rather than treating them as zero.

## 0.3.1 — 2026-12-10

- Added the supplied O’Reilly SVG as a locally bundled favicon on the lab and component-preview pages.

## 0.3.0 — 2026-12-10

- Simplified the TensorFlow lesson into three basic steps with 3, 2 and 3 executable commands; no editing is required.
- Added matching Bash/Python terminal output for every lesson command, including version checks and simple arithmetic.
- Track successful commands per step, preserve progress on refresh, reject incomplete steps, and invalidate model validation after edits.
- Preserve the optional Copy to Editor recovery example, image expansion, session behavior and existing layout.

## 0.2.36 — 2026-12-10

- Reduced clipboard-copy and Copy to Editor glyphs to 18 × 18px while preserving button dimensions.

## 0.2.35 — 2026-12-10

- Moved executable-command enter arrows up 2px by reducing their optical offset from 4px to the 2px spacing token.

## 0.2.34 — 2026-12-10

- Aligned terminal tab-bar text and control icons with the 16px content insets below.
- Scoped terminal tab hover backgrounds to a padded label container while retaining the active tab underline and full-width tab-bar border.

## 0.2.33 — 2026-12-10

- Made the terminal tab bar span the full terminal width and applied 16px horizontal padding to output and command input only.
- Kept IDE and terminal control hover backgrounds in the dark palette, preserving foreground colors.

## 0.2.32 — 2026-12-10

- Shifted executable-command arrows down by the 4px spacing token for optical alignment with their labels.

## 0.2.31 — 2026-12-10

- Reduced executable-command arrow icons to the explicitly requested 18 × 18px size.

## 0.2.30 — 2026-12-10

- Set Instructions toolbar bottom padding to 16px, matching its top padding.

## 0.2.29 — 2026-12-10

- Increased Instructions toolbar top padding to the 16px spacing token.

## 0.2.28 — 2026-12-10

- Named the navigation/status/feedback region Instructions toolbar in code and accessibility semantics.
- Increased its top padding from the 4px token to the 8px token, retaining 4px bottom padding.

## 0.2.27 — 2026-12-10

- Aligned the Instructions back arrow and status indicator using centered flex containers.
- Set title-to-step-group spacing to 16px and step-count-to-step-heading spacing to 4px.
- Saved future embedded VS Code and real-terminal options in docs/real-workspace-options.md.

## 0.2.26 — 2026-12-10

- Reduced the connected status dot to the explicitly requested 8 × 8px size.

## 0.2.25 — 2026-12-10

- Made the TENSORFLOW-LAB folder row an accessible expand/collapse button with a matching chevron state.
- Reduced Instructions top-row horizontal padding to align the controls with surrounding content.
- Reduced the gap between the step count and lesson heading to 8px.

## 0.2.24 — 2026-12-10

- Audited LAB-01 through LAB-12 against code, interactive states and the Figma references; recorded exceptions and exclusions outside the lab.
- Added keyboard/pointer sidebar resizing within the current 330–400px limits and persistent overflow-only instruction scrollbars.
- Bound executable commands to simulated resource readiness and aligned code/control states with the references.
- Corrected expired-session warning presentation; added sidebar-first focus order, 8px focus gaps and a keyboard escape from editor indentation.
- Added a reusable unornamented quote component in the developer preview; preserved copying, image expansion, terminal and validation workflows.

## 0.2.23 — 2026-12-10

- Replaced the selected Phosphor icons with their bold variants at the same pinned upstream revision.
- Standardized all UI icons and status symbols to 24 × 24px across both pages and responsive states.
- Kept square Copy Code controls matched to Copy to Editor while accommodating the 24px icons and existing padding.

## 0.2.22 — 2026-12-10

- Standardized control padding to 4px top/bottom and 8px left/right across navigation, actions, toolbar controls, file controls, and dialogs.
- Preserved matching copy-action heights and the square icon-only copy button.

## 0.2.21 — 2026-12-10

- Set the header logo width to 120px across all viewport sizes, preserving its aspect ratio.

## 0.2.20 — 2026-12-10

- Removed underline effects from Feedback and navigation hover states and updated the shared component documentation.
- Recorded the no-underline control-hover rule for future changes.

## 0.2.19 — 2026-12-10

- Removed the resting right border on the Instructions back button and the left border on the active explorer icon control. Pane dividers, hover backgrounds, and keyboard focus outlines remain intact.

## 0.2.18 — 2026-12-10

- Made the app fill the available viewport with proportional workspace and terminal areas.
- Removed fixed mobile heights and pane minimum-height constraints from the app layout.
- Preserved the 400px Instructions pane cap, kept content scrolling within panes, and adapted compact and short viewports.
- Kept the file explorer toggle functional when the explorer automatically collapses in narrow workspaces.

## 0.2.17 — 2026-12-10

- Added a subtly darker border on hover for expandable instruction images and diagrams.

## 0.2.16 — 2026-12-10

- Added 8px left/right padding to primary controls while preserving matching copy-action heights and a square icon button.
- Made instruction images and diagrams expand into a centered modal with an interface-covering overlay.
- Added Enter/Space activation, Escape/outside-click dismissal, focus restoration, and background scroll locking.

## 0.2.15 — 2026-12-10

- Matched the square Copy Code button height to the adjacent Copy to Editor control, preserving icon proportions at desktop and mobile sizes.
- Reduced instruction code blocks to 12px and instruction paragraphs to 14px.

## 0.2.14 — 2026-12-10

- Added the four reference status indicators: Connecting, connected countdown, Disconnected, and Session Expired.
- Added URL-based simulation, browser offline/online transitions, and countdown expiry without new visible controls.
- Added one filled Phosphor warning icon for the disconnected badge.
- Fixed terminal help output increasing workspace height by constraining the workspace and terminal flex items and keeping output scrollable.

## 0.2.13 — 2026-12-10

- Added a shared light gray hover background and 8px rounded corners for navigation, feedback, copy actions, toolbar controls, and the timer.
- Kept disabled controls inactive and retained pressed and keyboard-focus treatments.

## 0.2.12 — 2026-12-10

- Applied the four annotated Instructions pane changes: content-fit utility row with 4px vertical padding, 8px below the lab title, a 24px lab title, and a 16px step heading.

## 0.2.11 — 2026-12-10

- Applied 16px vertical spacing between instruction header elements and lesson content blocks.
- Applied 8px between consecutive lesson paragraphs.
- Aligned component-preview vertical spacing to 16px.

## 0.2.10 — 2026-12-10

- Capped the Instructions pane and its desktop grid column at 400px, while allowing the pane to fit narrower screens.

## 0.2.9 — 2026-12-10

- Applied shared 0, 2, 4, 6, 8, 16, 24, and 32px spacing tokens to margins, padding, gaps, and layout offsets across the lab and component preview.
- Made code-block actions participate in layout to preserve separation from code with the shared spacing scale.
- Aligned selected editor tabs without padding compensation outside the spacing scale.

## 0.2.8 — 2026-12-10

- Matched the instruction references with medium-weight lab and step headings, regular step labels and feedback, and medium navigation and copy-to-editor labels.
- Removed heading letter-spacing compression and aligned feedback/navigation text to the 16px token.

## 0.2.7 — 2026-12-10

- Introduced shared 12, 14, 16, 24, 32, and 48px typography tokens across the lab and component preview.
- Replaced off-scale text sizes in base styles, responsive rules, and the editor size control.
- Preserved the existing Inter, Outfit, and Roboto Mono font scopes.

## 0.2.6 — 2026-12-10

- Imported Outfit from Google Fonts for the Instructions pane header, step labels, timer, feedback, task message, and navigation controls. Scrollable lesson content retains its existing Inter and Roboto Mono fonts.

## 0.2.5 — 2026-12-10

- Replaced the text recreation of the header logo with the original O’Reilly 2019 SVG from Wikimedia Commons, served locally at its original aspect ratio.

## 0.2.4 — 2026-12-10

- Applied Google Fonts Roboto Mono to executable command text and instruction code block contents. Other UI text remains Inter.

## 0.2.3 — 2026-12-10

- Removed added environment and prototype badges, runtime labels, save-status text, run button, Output tab, terminal hints, cursor/encoding labels, and fabricated outline entries.
- Removed instructional callouts and prototype guidance not present in the supplied references.
- Recorded the requirement to implement only supplied or explicitly requested visible elements in AGENTS.md.

## 0.2.2 — 2026-12-10

- Replaced placeholder symbols and custom icons with a local subset of 22 Phosphor regular SVG icons.
- Applied shared icons across instruction controls, workspace navigation, file lists, terminal controls, dialogs, and the component preview.
- Retained the upstream license and pinned source revision; no full icon library or icon font is loaded.

## 0.2.1 — 2026-12-10

- Imported Inter from Google Fonts and applied it throughout the lab and component preview, including controls, code, editor, terminal, tooltips, and diagrams.

## 0.2.0 — 2026-12-10

- Added reusable instruction renderers for commands, code blocks, editor and clipboard copy, inline code, feedback, keyboard hints, task alerts, and navigation.
- Matched hover, keyboard focus, pressed, disabled, and copied states from the component reference.
- Replaced one-off lesson controls with shared components and added an interactive component preview.
- Simplified the instruction header and footer to match the supplied pane states.
- Added inline task validation before continuing from the model declaration step.
- Documented the component API and added content escaping and rendering tests.

## 0.1.0 — 2026-12-10

- Recreated the split lesson, file explorer, code editor, and terminal interface.
- Added a coherent three-step TensorFlow lesson and simulated model validation.
- Added browser-local edits, progress, timer, search, feedback, and reset controls.
- Added responsive layouts, keyboard shortcuts, validation tests, and GitHub Pages deployment from main.
