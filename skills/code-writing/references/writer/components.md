# Components

A component is a contract with every caller. It does one thing, can be extended without being edited, and knows nothing about the page it is on.

Write down the answers that decide something. An answer you cannot give means the design is wrong. How a caller passes things in (props, slots, children, classes) depends on the framework, so read its stack file too.

## Make one or not

1. **Is it a building block?** A block is one idea, which means the same thing wherever it appears. An order's status, whether pending, paid or cancelled, is a block: the list, the order page and the receipt all show it. Markup that only means something on this page stays inline.
2. **Does the platform or an existing component already do it?** Read the existing one's props, variants and defaults first, and use its own loading, close and link behaviour.
3. **Do these two versions have the same purpose?** Then they are one component, which can have two looks. A row that opens a page and a row that can be selected are both rows, so one component renders an `<a>` or a `<button>`. When the purpose and the look both differ, write two components, because joining them makes both harder to extend.
4. **Does this component both request the data and lay it out?** An order page that does both is edited when the server changes, and again when the design changes. Let the page request the order and pass it to a component that only shows it. A long component with one job does not need splitting.
5. **Does the markup hold logic?** Move conditions, computed objects and handlers of several lines above it, so the markup reads as markup.
6. **Which page uses this now?** Do not build a component or a prop that no page uses, because every visitor downloads it. A utility can be completed before anything needs it. A component cannot.

## Extend it

1. **Can a caller change what they see without editing it?** That is the default, and the one thing to build before anyone asks. Every region takes a class, merged with the caller's last, so `px-1.5` replaces `px-4` (`cn()` where the project uses Tailwind).
2. **Can a caller put something of their own in it?** A badge on one page is content they pass in, not a `badge` prop.
3. **Would this prop make sense to a caller on another page?** `allowSeveral` does, because any page could turn it on, so it belongs in the shared component, off by default. `isCheckoutPage` does not, because it names one page. Let that page pass in what differs.
4. **Is a page copying this component's styles, or overriding them with `!important`?** Then the component is missing a way to change something. Add the class or the slot here, so every page can use it.
5. **Who else does this change reach?** A bug is fixed in the component. A changed contract updates every caller in the same change.

## Wrap a library

1. **Could someone who knows the library use this without reading my docs?** Then it keeps the library's names, defaults, value types and behaviour. An option the library does not have needs a reason.
2. **What will callers still need from it?** Re-export that, so they do not have to import the library themselves.

## Reach it from a test

1. **Which points must stay when the markup changes?** Name each control and each thing a person reads (`data-action`, `data-view`, or the project's own). They are part of the component's contract: rename one as you would an event.

## Where it lives

1. **How far does a change to it reach?** That decides the folder.
   - **Core blocks**, such as a button or date picker: one shared folder, often `ui/`. A change reaches the whole app. A block starts here, even with one use, so it is never written twice or moved. Write it like a utility, with no knowledge of who uses it.
   - **Shared pieces built from them**, such as a chart: a second level, often `components/`.
   - **Feature pieces**, such as an auth card or auth layout: in the feature, `features/auth/`, with its stores and logic, even if two of its pages use them.
2. **Does a second feature now use a component from this one?** Then it is a block. Move it to the shared folder, and remove whatever names the first feature.

## Opening and closing

1. **Which code opens the dialog?** The page or feature that uses it. The dialog does not open itself.
2. **Can two dialogs ask to open at the same time?** Then one manager holds their priorities, and each asks it for permission: `dialogs.request(id)`. A low-priority dialog does not open while another is open, and its consumer asks again later. A high-priority one opens on top. Two of high priority should not meet. The project decides which is which, and an app with one dialog needs no manager.
