# Components

A component is a contract with every caller. It does one thing, can be extended without being edited, and knows nothing about the page it is on.

Write down the answers that decide something. An answer you cannot give means the design is wrong. How a caller passes things in (props, slots, children, classes) depends on the framework, so read its stack file too.

## Make one or not

1. **Is it a building block?** A block is one idea, which means the same thing wherever it appears. An order's status, whether pending, paid or cancelled, is a block: the list, the order page and the receipt all show it. Markup that only means something on this page stays inline.
2. **Does the platform or an existing component already do it?** Read the existing one's props, variants and defaults first, and use its own loading, close and link behaviour.
3. **Is it the same thing with another behaviour?** One component with two behaviours: a row that is a link when it gets an address, and a button when it can be selected. The look then has one owner. The element is still the true one, `<a>` or `<button>`.
4. **How many jobs does it do?** More than one, and it splits. Length alone is no reason.
5. **Who uses it now?** Nothing is built for a caller who does not exist, since every visitor downloads it. This is stricter than for a utility.

## Extend it

1. **Can a caller change what they see without editing it?** That is the default, and the one thing to build before anyone asks. Every region takes a class, merged with the caller's last, so `px-1.5` replaces `px-4` (`cn()` where the project uses Tailwind).
2. **Can a caller put something of their own in it?** A badge on one page is content they pass in, not a `badge` prop.
3. **Would this prop make sense to a caller on another page?** If not, it belongs to that page. A shared component has no option or branch for one feature.
4. **Is a page copying its styles, or overriding it by force?** Then an opening is missing. Add it here, for everyone.
5. **Who else does this change reach?** A bug is fixed in the component. A changed contract updates every caller in the same change.

## Reach it from a test

1. **Which points must stay when the markup changes?** Name each control and each thing a person reads (`data-action`, `data-view`, or the project's own). They are part of the component's contract: rename one as you would an event.

## Where it lives

1. **How far does a change to it reach?** That decides the folder.
   - **Core blocks**, such as a button or date picker: one shared folder, often `ui/`. A change reaches the whole app. A block starts here, even with one use, so it is never written twice or moved. Write it like a utility, with no knowledge of who uses it.
   - **Shared pieces built from them**, such as a chart: a second level, often `components/`.
   - **Feature pieces**, such as an auth card or auth layout: in the feature, `features/auth/`, with its stores and logic, even if two of its pages use them.
2. **Has a feature piece found a second feature?** Then it was a block. Move it, and take the feature out of it.

## Opening and closing

1. **Who asks for it to open?** The consumer asks. The dialog does not decide by itself.
2. **Could two want the screen at once?** Then one manager holds their priorities, and each asks it for permission: `dialogs.request(id)`. A low-priority dialog does not open while another is open, and its consumer asks again later. A high-priority one opens on top. Two of high priority should not meet. The project decides which is which, and an app with one dialog needs no manager.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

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
