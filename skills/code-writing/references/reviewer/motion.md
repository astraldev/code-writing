# Motion: for the reviewer

Check the diff against each line that applies.

- **layout thrashing, reflow:** Batch layout reads before writes, since mixing them forces a reflow per element.
- **scroll and drag reads:** On scroll and drag, prefer `offsetWidth` and `scrollTop` to `getBoundingClientRect()`.
- **subtle motion, easing:** Keep it subtle: gentle easing, a simple blur and fade up, only items that entered, growing from zero size.
- **first mount:** No animation on first mount, except elements shown conditionally.
- **layout tracking:** No custom layout-tracking composable.
- **animation targets:** Target only elements marked with an attribute.
- **stagger:** Stagger many updates.
- **idle loops:** Pause idle loops.
- **content swap, height animation:** When content swaps, animate the container's size, not a morph of every child.
- **`translate`, `scale`:** Animate 2D movement as one `translate` and scale as `scale`, so one does not overwrite the other.
- **hover transform:** No CSS `:hover` transform on an element JS transforms.
- **inline styles:** Clear temporary inline styles.
- **blur:** Even pixel blur radii.
- **text duration:** Text animation duration follows text length.
- **FLIP, layout animation:** Inside JS layout-animated (FLIP) elements, centre with flex: they can force `display: block`. Match the element's resting size and radius to its slot.
