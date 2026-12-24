# Building UI

Each section opens with the reason its rules share. Use that reason for cases no rule names.

## Platform or script

The browser's own controls bring keyboard support, focus, layering and every engine's fixes for free. A script that copies them has to keep all of that working.

- Use HTML and CSS before JavaScript: `<dialog>` with `showModal()`, `popover="auto"`, `field-sizing: content`, `<input type="checkbox" role="switch">`, one real `<input>` behind a segmented control, `:dir(rtl)`, `@starting-style`, `resize`, repeating gradients, `min`/`max`/`step`.
- First list the cases the script handled (load failure, empty, placeholder) and keep each one. Then delete the script, its observers and its DOM queries.
- Before moving a modal to `<dialog>`, confirm no other overlay (login, checkout) must render above it: the top layer cannot be covered.
- Anchor floating UI that flips or has arrows with a library such as Floating UI. CSS anchor positioning was unreliable here on complex overlays, so re-test before switching.
- Use the project's headless library for selects, tabs and menus.
- A dropdown matches its anchor's width. Popups of one kind share one offset, and placement follows the anchor's place in the viewport.
- Follow the OS in desktop ports: native paths, shortcuts (`Cmd+,` on macOS) and font sizes. Web key hints name the visitor's keys.
- Read the project's browser floor. Check support in MDN compat data, release notes or caniuse, plus a grep of the repo.
- Test a workaround in every supported engine, and name the engine it targets in the code.
- Use standard CSS, or every vendor prefix where no standard exists. Never rely on a feature only one engine has, or ship an experimental one. New CSS has a fallback for the floor. Do not change a shared default for one user's setup.

## When to make a component

A component is a contract with every caller. Split when parts have different meanings or owners, and never bend a shared one for a single page.

- Extract when markup repeats, owns state, wires accessibility or outgrows a screen. Static one-off markup stays inline.
- A component with one consumer lives in that consumer's app, not the shared library.
- Sections that look different get their own components, not one config-driven component, which grows a field for every case. Uniform rows from data are fine.
- A different meaning gets a new component. Do not turn a selection row into a link.
- Fix a shared component's bug in it, since an override leaves the other consumers broken. Do not change it to suit one page: compose variants and class props at the call site, build a new design separately, and put a restyle behind a prop with existing features kept. When its contract changes, update every consumer.
- A shared component, composable or plugin holds no option or branch for one feature. A page copying its styles means it needs a slot.
- Core primitives do not import each other. Redefine the small local value.
- Every framework target exposes the same props and events.
- Read the existing components' props, variants and defaults first. Use their own loading, close and link behaviour, and existing utility classes and global styles.
- Match neighbours in padding, radius, colour, icons and tags.
- No wrapper elements without style or semantics. No plumbing or props nobody uses.
- Render icons through the project's icon component. Prefer text-only buttons in dense toolbars.
- Detail dialogs: compact metadata table, relative times, one close button, in the header.

## Component API

Callers should get exactly what they asked for and be able to change what they see. Anything inferred, hidden or hardcoded becomes a workaround in their code.

- Every prop has a caller. Start with a boolean, named for what it affects and taking no value (`defer-icons`, not `loading="lazy"`). Group paired options into one object.
- No layout prop (`height`) where a class works. One concept per prop, and unrelated props must not imply behaviour.
- Type a prop to its exact shape (a ratio is a template-literal type).
- Behaviour is opt-in and never inferred from another flag, so callers do not get effects they did not ask for. Defaults work without repeating them. Siblings accept the same options.
- Static copy lives in the component. Content the caller varies is a slot: a `trigger` slot, not `trigger*` props; a cell slot, not `rowHasActions`. Use an existing layout slot before a sticky wrapper. Expose open, close and toggle through slot props, not `defineExpose`.
- Key lists by stable id: a rename must not remount the item. Sort dated lists by date.
- Icons and other per-item data come from the data model, not a map keyed by display strings. A catalogue the client owns is keyed by its stable id.
- In a timeline API, an omitted offset means "after the previous step".
- Sequences use cancellable timers, not `sleep()`, so pause, reset and unmount stop cleanly.
- Callers can restyle every region. In Tailwind, a `*Class` prop per region merged with `cn()`, caller last. Elsewhere, a stable class or `part` plus custom properties. Blocks used once inside the component are exempt.
- A default part (handle, icon) can be restyled, replaced or turned off.
- Sizing stays out of layout components. Theming stays inside the component. A fade or mask is a caller's class.
- Never `!important`, and never a global selector for one component. Fix the order or layer.
- An opt-out is a conditional token (`!disableSpacing && BASE_SPACING`), not a parallel variant.

## Styles

A style is decided by every rule that reaches the element. Keep few sources, so the winner is obvious, and never win by force.

- One styling system per component. Follow the project's.
- Before changing a styled element, read its whole rule chain: base classes, `:deep()`, responsive and dark variants, wrappers, `order`, `<use>`.
- `@layer`s go base, composite components, then consumer styles. No giant `:where(...)` list of components.
- In a library, do not assume Tailwind or ship CSS in its `@layer base`. If both v3 and v4 are supported, check both syntaxes (`bg-[color:var(--x)]` and `bg-(--x)`, `!flex` and `flex!`).
- Component tokens live in the component's file, listed at the top with one line each. No nested `var(--a, var(--b))` chains, which hide what overrides what.
- Pass dynamic values through a data attribute or custom property, not a style-block `v-bind()` or `:deep()` with `!important`. For state shown to a distant component, use a global `:has()` rule.
- A length `calc()` needs units even on zero (`0px`).
- No `z-index` without an overlap you measured.
- In Tailwind: no `@apply` with an important utility, and no complex selector chains in class strings.
- Use the named token for every colour: no raw hex, numeric ids or stray palette greys. A colour one component uses is a variable in its stylesheet.
- Never change a shared token for one screen, because it moves every other one. Adjust the call site, or add a half step across the scale. A repeated arbitrary value becomes a token.
- Mute with the token pair, not opacity. Use `color-mix()` where layers overlap.
- Converting colour notation must keep the exact value. Take the original from `git`.
- No new uses of `@deprecated` tokens. Leave old ones in untouched files.
- A border matches the edge it joins (a sidebar toggle uses the sidebar's divider).
- Check AA contrast in both themes, help text and inputs included. Solid coloured buttons and badges use white text.
- Dark mode: stronger tints where they wash out, lower border contrast, no border on hover rows.
- Set `color-scheme` and the `html` background, and style autofill to match.
- Relative `line-height` only (unitless, `leading-snug`), so it scales with the font.
- One type scale. Help text is body size, the smallest step is for badges and metadata.
- Tailwind: scale classes in the installed version's syntax (`w-140`, not `w-[560px]`). Add missing steps in rem, since `px` ignores the user's font size. Use `prose` for rendered markdown.
- Declare the font family once at the root. Prevent headline jumps from `font-display: swap`.
- Only the primary button is semibold. Monospace is for code and identifiers only.
- Fix alignment through font metrics, not `-translate-y-px`.

## Space and stability

People notice what moves and what does not line up. Reserve space before content arrives, and let structure, not nudges, do the aligning.

- Keep the project's grid (often 4px), with borders inside the box.
- Space siblings with `gap`, not child margins, which tie a child to one parent. Grid for page structure, wrapping flex for rows of items.
- Siblings share edges and heights (`align-self: stretch`, `min-height`). Fix a scale's progression, not one outlier.
- Align icons by their visible glyph, and balance padding optically.
- Use few dividers and consistent input backgrounds. Remove double chrome (inner borders, `<hr>` beside gaps). Removing chrome keeps its spacing.
- Labels stay on one line (`nowrap`, `line-clamp-1`) and chips keep a fixed size.
- Build the layout as specified: equal spacing means equal values, and a relative request uses `%`, `svh` or `clamp()`.
- Fix misalignment in the section's own spacing, not a component's padding. Make UI compact by restructuring it, not by shrinking padding.
- Ratios in lowest terms (`aspect-[5/1]`).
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

## State, forms and lists

The screen should never claim something the server has not done, leave the user stuck, or act on items they cannot see.

- Disable a control that cannot act yet. Show validation only after interaction, and reset the dirty baseline after initial data loads.
- Disable an unavailable option and keep it visible, so users know it exists. List only options the backend accepts.
- Await the request before navigating, redirect only on success, and block a second submit.
- Each flow has its own form and page. Show conditional fields only when needed.
- Every input has a label and description. Build validation and formatting into the field.
- Render the skeleton at once: the content's core shape, one shared shimmer.
- A control that starts a request shows it and is disabled, and no global cursor rule overrides its wait cursor. Loading text keeps the idle layout.
- Bound every loading or polling state (fixed checks at a fixed interval, then stop), so the page never hangs on a spinner.
- Keep content on screen until the server replies. Mutate optimistically inside the rendering component, mark the item pending, leave the source state alone.
- Clear a bulk selection when its items leave the view, and act on exactly the visible selected set.
- When the client re-filters server results, match every field the server matched, or a real result looks empty.
- Store the non-default state only, so the default needs no data.
- Gate hover with `@media (hover: hover) and (pointer: fine)`, in the component's own styles, and keep any scale subtle.
- A hover background follows the radius, on an element with no outer margin (a margin is a gap where hover drops). Nothing is shaded before interaction. A trigger keeps its hover style while its popup is open.
- Decorative overlays get `pointer-events: none`.

## Motion

Motion explains a change. It costs layout work on every frame, so only what changed should move.

- Batch layout reads before writes, since mixing them forces a reflow per element. On scroll and drag, prefer `offsetWidth` and `scrollTop` to `getBoundingClientRect()`.
- Keep it subtle: gentle easing, a simple blur and fade up, only items that entered, growing from zero size. No animation on first mount, except elements shown conditionally.
- State changes and pointer effects are CSS transitions. Sequencing, drag and tuned easing use the project's animation library, else keyframes. No custom layout-tracking composable.
- Target only elements marked with an attribute. Stagger many updates. Pause idle loops.
- When content swaps, animate the container's size, not a morph of every child.
- Animate 2D movement as one `translate` and scale as `scale`, so one does not overwrite the other. No CSS `:hover` transform on an element JS transforms. Clear temporary inline styles.
- Even pixel blur radii. Text animation duration follows text length.
- Inside JS layout-animated (FLIP) elements, centre with flex: they can force `display: block`. Match the element's resting size and radius to its slot.

## Icons and images

One source per asset, sized for where it shows, so themes and fixes reach every use.

- No SVG markup in components or scripts. Add icons to the icon set. Fix a broken SVG in its file, not with CSS.
- Brand marks come from the official source, optimized, no background, `currentColor`.
- Glows and blobs are CSS, not SVG files. No hand-drawn illustrations.
- One icon style per screen, with meanings that match the actions.
- Lazy-load below the fold. Prioritise images that decide first-paint layout. Serve images at rendered size.

## Accessibility

Keyboard and screen reader users get only what the markup says, not what it looks like.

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

## Wrapping a library

People who know the library should be able to use the wrapper without learning anything new.

- Mirror its options, defaults, behaviour and value types (a CSS easing string). No invented flags.
- Re-export what callers need, so they never import the library. A documented workaround means the wrapper is unfinished.
- Use the current major's API, and update an instance through it (`refresh()`) instead of recreating it. Read public properties, never internal `data-*`, which change without notice, and take bounds from the library.
- Use extension points before patching. A patch is minimal, version-pinned, tested and documented.
- Keys, containers and other policy are the caller's.

## Demos and stories

A demo is copied, so it has to be the real thing and show one idea.

- One concept per demo, about ten items, no decoration. No snap grid when items do not snap. Show what CSS cannot do.
- Mount the real component with real styles, props and reachable states, on stubbed data: a replica shows something users never see.
- Controls live in the showcase wrapper, not the copied source. Each component has its own page, and stress tests their own benchmark page.
- Scratch pages use existing components and no custom styles.
