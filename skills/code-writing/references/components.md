# Components

## When to make one

- Extract when markup repeats, owns state, wires accessibility or outgrows a screen. Static one-off markup stays inline.
- A component with one consumer lives in that consumer's app, not the shared library.
- Sections that look different get their own components, not one config-driven component, which grows a field for every case. Uniform rows from data are fine.
- A different meaning gets a new component. Do not turn a selection row into a link.
- Fix a shared component's bug in it, since an override leaves the other consumers broken. Do not change it to suit one page: compose variants and class props at the call site, build a new design separately, and put a restyle behind a prop with existing features kept. When its contract changes, update every consumer.
- A shared component, composable or plugin holds no option or branch for one feature. A page copying its styles means it needs a slot.
- Core primitives do not import each other. Redefine the small local value.
- Every framework target exposes the same props and events.

## Building

- Read the existing components' props, variants and defaults first. Use their own loading, close and link behaviour, and existing utility classes and global styles.
- Match neighbours in padding, radius, colour, icons and tags.
- No wrapper elements without style or semantics. No plumbing or props nobody uses.
- Render icons through the project's icon component. Prefer text-only buttons in dense toolbars.
- Detail dialogs: compact metadata table, relative times, one close button, in the header.

## Overrides

- Callers can restyle every region. In Tailwind, a `*Class` prop per region merged with `cn()`, caller last. Elsewhere, a stable class or `part` plus custom properties. Blocks used once inside the component are exempt.
- A default part (handle, icon) can be restyled, replaced or turned off.
- Sizing stays out of layout components. Theming stays inside the component. A fade or mask is a caller's class.
- Never `!important`, and never a global selector for one component. Fix the order or layer.
- An opt-out is a conditional token (`!disableSpacing && BASE_SPACING`), not a parallel variant.

## Props and state

- Every prop has a caller. Start with a boolean, named for what it affects and taking no value (`defer-icons`, not `loading="lazy"`). Group paired options into one object.
- No layout prop (`height`) where a class works. One concept per prop, and unrelated props must not imply behaviour.
- Type a prop to its exact shape (a ratio is a template-literal type).
- Behaviour is opt-in and never inferred from another flag, so callers do not get effects they did not ask for. Defaults work without repeating them. Siblings accept the same options.
- Static copy lives in the component. Content the caller varies is a slot: a `trigger` slot, not `trigger*` props; a cell slot, not `rowHasActions`. Use an existing layout slot before a sticky wrapper. Expose open, close and toggle through slot props, not `defineExpose`.
- Key lists by stable id: a rename must not remount the item. Sort dated lists by date.
- Icons and other per-item data come from the data model, not a map keyed by display strings. A catalogue the client owns is keyed by its stable id.
- In a timeline API, an omitted offset means "after the previous step".
- Sequences use cancellable timers, not `sleep()`, so pause, reset and unmount stop cleanly.

## Forms

- Disable a control that cannot act yet. Show validation only after interaction, and reset the dirty baseline after initial data loads.
- Disable an unavailable option and keep it visible, so users know it exists. List only options the backend accepts.
- Await the request before navigating, redirect only on success, and block a second submit.
- Each flow has its own form and page. Show conditional fields only when needed.
- Every input has a label and description. Build validation and formatting into the field.

## Loading

- Render the skeleton at once: the content's core shape, one shared shimmer.
- A control that starts a request shows it and is disabled, and no global cursor rule overrides its wait cursor. Loading text keeps the idle layout.
- Bound every polling state by a fixed number of checks, so the page never hangs on a spinner.
- Keep content on screen until the server replies. Mutate optimistically inside the rendering component, mark the item pending, leave the source state alone.

## Lists

- Clear a bulk selection when its items leave the view, and act on exactly the visible selected set.
- When the client re-filters server results, match every field the server matched, or a real result looks empty.
- Store the non-default state only, so the default needs no data.

## Wrapping a library

- Mirror its options, defaults, behaviour and value types (a CSS easing string). No invented flags.
- Re-export what callers need, so they never import the library. A documented workaround means the wrapper is unfinished.
- Use the current major's API. Read public properties, never internal `data-*`, which change without notice, and take bounds from the library.
- Use extension points before patching. A patch is minimal, version-pinned, tested and documented.
- Keys, containers and other policy are the caller's.

## Demos and stories

- One concept per demo, about ten items, no decoration. No snap grid when items do not snap. Show what CSS cannot do.
- Mount the real component with real styles, props and reachable states, on stubbed data: a replica shows something users never see.
- Controls live in the showcase wrapper, not the copied source. Each component has its own page, and stress tests their own benchmark page.
- Scratch pages use existing components and no custom styles.
