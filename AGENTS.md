# Reference fidelity

Implement only the interface elements shown in the user's supplied screenshots or explicitly requested by the user. Do not infer additional labels, metadata, progress indicators, help text, badges, controls, or other visible elements. Keep technical prototype details in repository documentation, outside the lab interface. Ask for missing design specifications only when necessary to perform the requested change.

# Typography

Use only the shared 12, 14, 16, 24, 32, and 48px type tokens from `src/typography.css` for text sizes, including responsive rules and interactive settings. The explicit six-size list is authoritative; 14px is an intentional exception to divisibility by four. Preserve the existing Inter, Outfit, and Roboto Mono font scopes.

# Spacing

Use the shared 0, 2, 4, 6, 8, 16, 24, and 32px spacing tokens from `src/spacing.css` for margins, padding, gaps, and layout offsets, including responsive rules. Keep intrinsic dimensions, borders, radii, and typography separate from spacing.

Use 16px as the default vertical separation between elements, with 8px between consecutive instruction paragraphs.

# Layout

Keep the lab within the viewport in both dimensions. Allow Instructions pane dragging from 330px to 600px on layouts with a resize boundary. Preserve the existing initial width, proportional workspace/terminal sizing, internal pane scrolling, and compact responsive layouts. Do not reintroduce fixed mobile pane heights or viewport-exceeding minimum heights.

# Controls

Do not apply text underlines to control hover states. Use the established light gray hover background and 8px rounded corners. Within the dark workspace, use a slightly lighter dark gray hover background and preserve foreground colors. Terminal icon controls explicitly brighten to white on hover. Preserve keyboard focus outlines.

Use 4px top/bottom and 8px left/right padding for controls. Preserve matching copy-action heights.

# Icons

Use only the necessary Phosphor bold SVG icons. The step completion indicator explicitly uses the filled check-circle variant. All UI icons use a uniform 24 × 24px footprint through `src/icons.css`, unless the user explicitly requests an exception. Keep content illustrations separate from UI icons.

The connected status dot is an explicit exception: keep it 8 × 8px.

Executable-command arrow icons are an explicit exception: keep them 18 × 18px.

Clipboard-copy and Copy to Editor action icons are an explicit exception: keep them 18 × 18px, preserving their button hit areas.

Terminal-tab and editor-file-tab close icons are an explicit exception: keep them 16 × 16px, preserving their button hit areas and distinct hover background.
