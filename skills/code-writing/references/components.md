# Components

Rules for component boundaries, overrides, props, library wrappers and demos.
Framework mechanics live in [`stacks/vue.md`](./stacks/vue.md),
[`stacks/nuxt.md`](./stacks/nuxt.md) and
[`stacks/react-native.md`](./stacks/react-native.md).

## When to make a component

- **Extract a component when markup repeats, owns state, wires accessibility, or no longer fits on one screen.** Static one-off markup stays inline in its page.
- **Keep a component with one consumer in that consumer's app,** not in the shared UI library.
- **Give sections that look different their own components.** One component that renders unlike layouts from a config object grows a new config field for every case. Rendering uniform rows from data is fine.
- **Make a new component for a different meaning.** Repurposing a selection row as a navigation link breaks its existing callers.
- **Fix a shared component's bug inside the shared component.** An override in one consumer leaves every other consumer broken. This covers missing prop forwarding and heights that break the spacing grid.
- **Expose the same properties and events in every framework target.** A custom element and its Vue and React wrappers use matching names.

## Building from what exists

- **Compose from existing primitives.** Reuse the library's button, listbox, combobox and file input instead of rebuilding them inside a bigger component.
- **Keep simple components simple.** An alert does not need form-control plumbing, transition wrappers or a `busy` prop nobody passes.
- **Do not add wrapper elements that carry no style or semantics.**
- **Match new elements to their neighbours** in padding, radius and colour.
- **Keep repeated affordances consistent.** Sibling cards use the same arrow icon and the same tag style.
- **Use the project's icon component** to render icons. Prefer text-only buttons in dense toolbars unless the icon adds meaning.
- **Detail dialogs:** a compact metadata table, relative times, and one close button in the header (not another in the footer).

## Overrides

- **Let a caller override the styling of every distinct region of a reusable component.** How depends on the styling system:
  - In a Tailwind project, expose a `*Class` prop per region and merge it with `cn()` (`twMerge(clsx(...))`), caller classes last.
  - In a BEM or custom-property project, expose the region as a stable class or `part` and its tokens as custom properties.
  - A layout block used in exactly one place inside the component is exempt.
- **Never use `!important` to make an override win.** Fix the order or the layer.
- **Implement an opt-out as a conditional token, not a parallel variant.** `!disableSpacing && BASE_SPACING`, not a second `baseNoSpacing` variant.

## Props and state

- **Every prop has a caller and a clear shape.** Delete props nobody passes. Group paired options (`enter` and `leave`) into one object.
- **Defaults work without the caller repeating them.**
- **Sibling components accept the same options** for the same behaviour.
- **Make the caller opt in to each behaviour.** Do not infer one flag from another.
- **Keep views declarative.** Ternaries, `||` label fallbacks, inline objects and multi-line handlers move above the template or the `return`. The view binds named values.
- **In a builder or timeline API, an omitted offset means "after the previous step",** not "at zero".
- **Use cancellable timers for sequences.** `setTimeout` with a stored handle and `clearTimeout`, so pause, reset and unmount stop cleanly. Not an ad-hoc `sleep()`.
- **Sort dated lists by date,** not by file name.
- **Serve per-item data like icons from the data model,** not from a frontend map keyed by display strings.
- **Use slots for content.** Pass a trigger through a `trigger` slot instead of a set of `trigger*` props. Let a table caller render row actions in a cell slot instead of passing a `rowHasActions` predicate. Use an existing layout slot before building a sticky wrapper.

## Wrapping a library

- **Mirror the library.** Same options, same defaults, same behaviour. No invented flags, no extra overloads, no magic the library does not have.
- **Accept the platform's own values.** Take a CSS easing string, not a custom easing object.
- **Re-export what callers need through your entry points.** A caller should not install or import the underlying library directly.
- **Cover the surface callers need, and fix gaps inside the wrapper.** A documented workaround for a wrapper limit means the wrapper is unfinished.
- **Use the library's own API and the current major version's idioms** instead of emulating features by hand or rebuilding instances to apply a change.
- **Read state from the instance's public properties.** Never query the library's internal `data-*` attributes.
- **Use the library's extension points before patching it.** If a patch is unavoidable, keep it minimal, pinned to a version, tested, and documented.
- **Expose policy as configuration.** Let the caller choose keys and containers instead of hardcoding them.

## Demos and stories

- **One concept per demo.** Keep preview lists short (about ten items).
- **No decoration that is not the point.** No background glows, pulsing pills, exaggerated springs or `01 / 02` eyebrows.
- **Keep demo controls in the showcase wrapper,** not in the example source the reader copies.
- **Show what CSS cannot do.** A JS animation demo for a motion plain CSS covers teaches the wrong tool.
- **Do not draw a snap grid when items do not snap.**
- **Put stress tests on their own benchmark page** with realistic nested DOM.
- **Stories use real props and states.** No props the component does not accept, no states it cannot reach.
