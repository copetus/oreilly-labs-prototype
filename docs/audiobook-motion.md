# Audiobook motion reference

## Related-book card (removed in 0.4.266)

The “See the book” card is no longer part of the audiobook viewer. Preserve this reference for its motion, which the reset-progress modal also uses.

- Entrance: scale from `1.05` to `1`, centered on the element (`transform-origin: center`).
- Duration: `320ms`.
- Easing: `cubic-bezier(.22, 1, .36, 1)` (quick ease-out settling).
- Fill mode: `both`.
- No translation or opacity animation was applied.
- Exit: immediate removal via `hidden` / `display: none`; no exit animation or exit easing was implemented.
- Reduced motion: disable the animation and show the resting state immediately.

Previously the card appeared only when both the transcript and Contents were closed. Its entrance replayed each time it became visible. The retained `audio-scale-settle` keyframes in `src/audiobook.css` now serve the reset-progress modal’s entrance.
