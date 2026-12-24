# CSS and HTML

## Platform first

- Use HTML and CSS before JavaScript: `<dialog>` with `showModal()`, `popover="auto"`, `field-sizing: content`, `<input type="checkbox" role="switch">`, one real `<input>` behind a segmented control, `:dir(rtl)`, `@starting-style`, `resize`, repeating gradients, `min`/`max`/`step`.
- First list the cases the script handled (load failure, empty, placeholder) and keep each one. Then delete the script, its observers and its DOM queries.
- Before moving a modal to `<dialog>`, confirm no other overlay (login, checkout) must render above it: the top layer cannot be covered.
- Anchor floating UI that flips or has arrows with a library such as Floating UI. CSS anchor positioning was unreliable here on complex overlays, so re-test before switching.
- Use the project's headless library for selects, tabs and menus.
- A dropdown matches its anchor's width. Popups of one kind share one offset, and placement follows the anchor's place in the viewport.
- Follow the OS in desktop ports: native paths, shortcuts (`Cmd+,` on macOS) and font sizes. Web key hints name the visitor's keys.

## Cascade

- One styling system per component. Follow the project's.
- Before changing a styled element, read its whole rule chain: base classes, `:deep()`, responsive and dark variants, wrappers, `order`, `<use>`.
- `@layer`s go base, composite components, then consumer styles. No giant `:where(...)` list of components.
- In a library, do not assume Tailwind or ship CSS in its `@layer base`. If both v3 and v4 are supported, check both syntaxes (`bg-[color:var(--x)]` and `bg-(--x)`, `!flex` and `flex!`).
- Component tokens live in the component's file, listed at the top with one line each. No nested `var(--a, var(--b))` chains, which hide what overrides what.
- Pass dynamic values through a data attribute or custom property, not a style-block `v-bind()` or `:deep()` with `!important`. For state shown to a distant component, use a global `:has()` rule.
- A length `calc()` needs units even on zero (`0px`).
- No `z-index` without an overlap you measured.
- In Tailwind: no `@apply` with an important utility, and no complex selector chains in class strings.

## Tokens and colour

- Use the named token for every colour: no raw hex, numeric ids or stray palette greys. A colour one component uses is a variable in its stylesheet.
- Never change a shared token for one screen, because it moves every other one. Adjust the call site, or add a half step across the scale. A repeated arbitrary value becomes a token.
- Mute with the token pair, not opacity. Use `color-mix()` where layers overlap.
- Converting colour notation must keep the exact value. Take the original from `git`.
- No new uses of `@deprecated` tokens. Leave old ones in untouched files.
- A border matches the edge it joins (a sidebar toggle uses the sidebar's divider).
- Check AA contrast in both themes, help text and inputs included. Solid coloured buttons and badges use white text.
- Dark mode: stronger tints where they wash out, lower border contrast, no border on hover rows.
- Set `color-scheme` and the `html` background, and style autofill to match.

## Type

- Relative `line-height` only (unitless, `leading-snug`), so it scales with the font.
- One type scale. Help text is body size, the smallest step is for badges and metadata.
- Tailwind: scale classes in the installed version's syntax (`w-140`, not `w-[560px]`). Add missing steps in rem, since `px` ignores the user's font size. Use `prose` for rendered markdown.
- Declare the font family once at the root. Prevent headline jumps from `font-display: swap`.
- Only the primary button is semibold. Monospace is for code and identifiers only.
- Fix alignment through font metrics, not `-translate-y-px`.

## Spacing and alignment

- Keep the project's grid (often 4px), with borders inside the box.
- Space siblings with `gap`, not child margins, which tie a child to one parent. Grid for page structure, wrapping flex for rows of items.
- Siblings share edges and heights (`align-self: stretch`, `min-height`). Fix a scale's progression, not one outlier.
- Align icons by their visible glyph, and balance padding optically.
- Use few dividers and consistent input backgrounds. Remove double chrome (inner borders, `<hr>` beside gaps). Removing chrome keeps its spacing.
- Labels stay on one line (`nowrap`, `line-clamp-1`) and chips keep a fixed size.
- Build the layout as specified: equal spacing means equal values, and a relative request uses `%`, `svh` or `clamp()`.
- Fix misalignment in the section's own spacing, not a component's padding. Make UI compact by restructuring it, not by shrinking padding.
- Ratios in lowest terms (`aspect-[5/1]`).

## Responsive and stable layout

- Check every width in a real browser with the worst content: longest text, every script, smallest screen.
- Decide responsive behaviour in CSS. Use container queries in resizable containers, where the viewport says nothing about the space. Pair a height query with a width condition, or it fires on a short desktop window.
- Do not hide content to fix a layout, except a purely decorative image. To place text differently at two widths, render two copies and hide one, but never show two versions of a control at once.
- Fix long translations with truncation or max width before per-language selectors.
- Use `100svh` where `100dvh` would relayout.
- No flash on load: theme is right before hydration, placeholders hide without waiting for mount, no column count from a measured width, client-only data starts from a default. No flash on close: keep dialog content until the transition ends. Round fractional pixels.
- Reserve image space by aspect ratio at every breakpoint. A skeleton matches the loaded sizes, shapes and count.
- Show low-priority images by default and hide on error, since a hidden one never loads.
- Changing numbers use `tabular-nums`, right-aligned, with a width in `ch`.
- A state change moves nothing else. Hover affordances are absolute or always rendered, revealed by opacity and transform. Animated text reserves its final size, measured after `document.fonts.ready`.
- Size a control explicitly, not from inherited text.

## Motion

- Batch layout reads before writes, since mixing them forces a reflow per element. On scroll and drag, prefer `offsetWidth` and `scrollTop` to `getBoundingClientRect()`.
- Keep it subtle: gentle easing, a simple blur and fade up, only items that entered, growing from zero size. No animation on first mount, except elements shown conditionally.
- State changes and pointer effects are CSS transitions. Sequencing, drag and tuned easing use the project's animation library, else keyframes. No custom layout-tracking composable.
- Target only elements marked with an attribute. Stagger many updates. Pause idle loops.
- When content swaps, animate the container's size, not a morph of every child.
- Animate 2D movement as one `translate` and scale as `scale`, so one does not overwrite the other. No CSS `:hover` transform on an element JS transforms. Clear temporary inline styles.
- Even pixel blur radii. Text animation duration follows text length.
- Inside JS layout-animated (FLIP) elements, centre with flex: they can force `display: block`. Match the element's resting size and radius to its slot.

## Interaction states

- Gate hover with `@media (hover: hover) and (pointer: fine)`, in the component's own styles, and keep any scale subtle.
- A hover background follows the radius, on an element with no outer margin (a margin is a gap where hover drops). Nothing is shaded before interaction. A trigger keeps its hover style while its popup is open.
- Decorative overlays get `pointer-events: none`.

## SVG, icons and images

- No SVG markup in components or scripts. Add icons to the icon set. Fix a broken SVG in its file, not with CSS.
- Brand marks come from the official source, optimized, no background, `currentColor`.
- Glows and blobs are CSS, not SVG files. No hand-drawn illustrations.
- One icon style per screen, with meanings that match the actions.
- Lazy-load below the fold. Prioritise images that decide first-paint layout. Serve images at rendered size.

## Accessibility

- Real `<button type="button">`, links and `<label>`s, with a pointer cursor. Collapsible headers use the project's accordion. A link's accessible name holds its full visible text. Trust native `disabled`.
- Label icon-only controls. Bind ARIA to real state. Generate ids. Do not label a container a heading already names.
- Hidden inputs stay focusable, inside a `position: relative` label.
- Clear focus rings on `:focus-visible` only, card links included.
- Visible but unavailable content is `inert` on the wrapper, since disabling the card leaves its links reachable by keyboard.
- No key information only in a tooltip, and no current page shown by colour alone.
- `<ul>` and `<ol>` contain only `<li>`, `<script>` and `<template>`.
- Focus follows display order and is never stolen on load.
- At least 44px between tap targets, and no `padding-inline: 0` on buttons.
- Audits cover skip links, live announcements and heading order.
- Action labels are exact and parallel. `...` only when a confirmation follows. Remove settings buttons that do nothing.

## Browser support

- Read the project's browser floor. Check support in MDN compat data, release notes or caniuse, plus a grep of the repo.
- Test a workaround in every supported engine, and name the engine it targets in the code.
- No vendor-only CSS and no experimental feature in production. New CSS has a fallback for the floor. Do not change a shared default for one user's setup.
