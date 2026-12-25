# Topics content-type filter

The floating toolbar stays outside `.topic-content-cards`, so its filter and close controls do not scroll with the feed. The native popover reuses `.catalog-sort-menu`; options reuse `.topic-option` checkboxes, with a mixed state for All content types.

All types are selected initially. Selections are retained while changing topics during the current page visit. Books, Audiobooks, Courses, Labs, Sandboxes, and Live events map to existing catalog types; `cloud` entries count as Labs. Clearing all types shows no cards. Selecting multiple types combines their results. No extra empty-state interface is introduced.

Changing selections cancels pending feed loads and resets the scroll position. Subsequent feed loads draw only from the selected types. Escape dismisses an open dropdown first and restores focus to its trigger; a later Escape closes the topic panel.

The toolbar uses the shared `--context-bar-height` to align its controls with the A–Z bar. The toolbar overlays the full-height card scroller. Initial scroll padding leaves 16px beneath the toolbar; that space scrolls away with the cards so content can pass behind the controls.
