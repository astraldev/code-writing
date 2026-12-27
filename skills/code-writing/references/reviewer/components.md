# Components: for the reviewer

Check the diff against each line that applies.

- **config-driven sections:** Sections that look different get their own components, not one component with a field for every case. Uniform rows from data are fine.
- **core primitives, imports:** A block may be built from a smaller one, as a dialog is from a button. Blocks of the same size do not import each other for a shared value: redefine it.
- **framework targets, web components:** Every framework target exposes the same props and events.
- **matching neighbours:** Match neighbours in padding, radius, colour, icons and tags.
- **wrapper elements:** No wrapper elements without style or semantics.
- **icons, icon maps:** Render icons through the project's icon component. Which icon an item has comes from its data, not from a map keyed by display text.
- **boolean props:** Start with a boolean, named for what it affects (`defer-icons`, not `loading="lazy"`). One concept per prop, and it never implies another.
- **opt-in behaviour, inferred flags:** Behaviour is opt-in and never inferred from another flag.
- **paired options, sibling options:** Group paired options into one object. Siblings accept the same options.
- **prop types, default props:** Type a prop to its exact shape. Defaults work without repeating them.
- **layout props, sizing, theming, fade:** Size, position and masks are the caller's classes, not props. Theming stays inside.
- **layout slots, sticky:** Use an existing layout slot before a sticky wrapper.
- **static copy:** Static copy lives in the component.
- **`*Class`, `part`:** Outside Tailwind, a region has a stable class or `part` plus custom properties. A block used once inside the component is exempt.
- **default parts, handles:** A default part (handle, icon) can be restyled, replaced or turned off.
- **list keys, dates, catalogue:** Key lists and client catalogues by stable id, since a rename must not remount the item. Sort dated lists by date.
- **timers, sequences, `sleep`:** Sequences use cancellable timers, not `sleep()`, so pause, reset and unmount stop cleanly. In a timeline API, an omitted offset means "after the previous step".
