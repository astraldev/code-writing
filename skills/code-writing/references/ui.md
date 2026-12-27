# Building UI

Each section opens with the reason its rules share. Use that reason for cases no rule names.

## Platform or script

The browser's own controls bring keyboard support, focus, layering and every engine's fixes for free. A script that copies them has to keep all of that working.

- **native elements, modal, popover, switch:** Use HTML and CSS before JavaScript: `<dialog>` with `showModal()`, `popover="auto"`, `field-sizing: content`, `<input type="checkbox" role="switch">`, one real `<input>` behind a segmented control, `:dir(rtl)`, `@starting-style`, `resize`, repeating gradients, `min`/`max`/`step`.
- **replacing a script:** First list the cases the script handled (load failure, empty, placeholder) and keep each one. Then delete the script, its observers and its DOM queries.
- **`<dialog>`, top layer:** Before moving a modal to `<dialog>`, confirm no other overlay (login, checkout) must render above it: the top layer cannot be covered.
- **floating UI, tooltips, anchor positioning:** Anchor floating UI that flips or has arrows with a library such as Floating UI. CSS anchor positioning was unreliable here on complex overlays, so re-test before switching.
- **headless library, select, tabs, menu:** Use the project's headless library for selects, tabs and menus.
- **dropdown width:** A dropdown matches its anchor's width.
- **popup offset, placement:** Popups of one kind share one offset, and placement follows the anchor's place in the viewport.
- **desktop ports, shortcuts:** Follow the OS in desktop ports: native paths, shortcuts (`Cmd+,` on macOS) and font sizes.
- **key hints:** Web key hints name the visitor's keys.
- **browser support, compatibility:** Read the project's browser floor. Check support in MDN compat data, release notes or caniuse, plus a grep of the repo.
- **browser workarounds:** Test a workaround in every supported engine, and name the engine it targets in the code.
- **vendor prefixes:** Use standard CSS, or every vendor prefix where no standard exists.
- **experimental features:** Never rely on a feature only one engine has, or ship an experimental one.
- **CSS fallback:** New CSS has a fallback for the floor.
- **shared defaults:** Do not change a shared default for one user's setup.

## State and lists

The screen should never claim something the server has not done, leave the user stuck, or act on items they cannot see.

- **context controls, single option:** Keep a scope or context selector visible with one option when hiding it leaves the screen ambiguous.
- **action buttons, data groups:** Keep standalone action buttons outside non-clickable data-row groups.
- **skeleton, loading:** Render the skeleton at once: the content's core shape, one shared shimmer.
- **loading text:** Loading text keeps the idle layout.
- **loading and polling limit:** Bound every loading or polling state (fixed checks at a fixed interval, then stop), so the page never hangs on a spinner.
- **content while saving:** Keep content on screen until the server replies.
- **optimistic updates:** Mutate optimistically inside the rendering component, mark the item pending, leave the source state alone.
- **bulk selection:** Clear a bulk selection when its items leave the view, and act on exactly the visible selected set.
- **client-side filtering:** When the client re-filters server results, match every field the server matched, or a real result looks empty.
- **stored UI state:** Store the non-default state only, so the default needs no data.
- **hover, touch:** Gate hover with `@media (hover: hover) and (pointer: fine)`, in the component's own styles, and keep any scale subtle.
- **hover background:** A hover background follows the radius, on an element with no outer margin (a margin is a gap where hover drops).
- **shade before interaction:** Nothing is shaded before interaction.
- **open trigger:** A trigger keeps its hover style while its popup is open.
- **overlays, `pointer-events`:** Decorative overlays get `pointer-events: none`.

## Icons and images

One source per asset, sized for where it shows, so themes and fixes reach every use.

- **inline SVG, new icons:** No SVG markup in components or scripts. Add icons to the icon set.
- **broken SVG:** Fix a broken SVG in its file, not with CSS.
- **logos, brand marks:** Brand marks come from the official source, optimized, no background, `currentColor`.
- **glows, blobs:** Glows and blobs are CSS, not SVG files.
- **illustrations:** No hand-drawn illustrations.
- **icon style:** One icon style per screen, with meanings that match the actions.
- **lazy loading:** Lazy-load below the fold.
- **image priority:** Prioritise images that decide first-paint layout.
- **image size:** Serve images at rendered size.

## Accessibility

Keyboard and screen reader users get only what the markup says, not what it looks like.

- **buttons, links, clickable divs:** Real `<button type="button">`, links and `<label>`s, with a pointer cursor.
- **accordion:** Collapsible headers use the project's accordion.
- **link names:** A link's accessible name holds its full visible text.
- **native `disabled`:** Trust native `disabled`.
- **icon-only labels:** Label icon-only controls.
- **ARIA state:** Bind ARIA to real state.
- **element ids:** Generate ids.
- **double labels:** Do not label a container a heading already names.
- **visually hidden inputs:** Hidden inputs stay focusable, inside a `position: relative` label.
- **focus ring:** Clear focus rings on `:focus-visible` only, card links included.
- **`inert`, unavailable content:** Visible but unavailable content is `inert` on the wrapper, since disabling the card leaves its links reachable by keyboard.
- **tooltips, colour alone:** No key information only in a tooltip, and no current page shown by colour alone.
- **list markup:** `<ul>` and `<ol>` contain only `<li>`, `<script>` and `<template>`.
- **focus order, autofocus:** Focus follows display order and is never stolen on load.
- **tap targets, hit area:** At least 44px between tap targets, and no `padding-inline: 0` on buttons.
- **accessibility audit:** Audits cover skip links, live announcements and heading order.
- **action labels, button text:** Action labels are exact and parallel.
- **ellipsis:** `...` only when a confirmation follows.
- **dead settings:** Remove settings buttons that do nothing.

## Wrapping a library

People who know the library should be able to use the wrapper without learning anything new.

- **mirroring the library, invented flags:** Mirror its options, defaults, behaviour and value types (a CSS easing string). No invented flags.
- **re-exports:** Re-export what callers need, so they never import the library.
- **documented workarounds:** A documented workaround means the wrapper is unfinished.
- **library API, recreating instances:** Use the current major's API, and update an instance through it (`refresh()`) instead of recreating it.
- **instance state, bounds:** Read public properties, never internal `data-*`, which change without notice, and take bounds from the library.
- **patching, extension points:** Use extension points before patching. A patch is minimal, version-pinned, tested and documented.
- **policy options:** Keys, containers and other policy are the caller's.

## Demos and stories

A demo is copied, so it has to be the real thing and show one idea.

- **demo scope:** One concept per demo, about ten items, no decoration. No snap grid when items do not snap.
- **demo purpose:** Show what CSS cannot do.
- **stories, previews:** Mount the real component with real styles, props and reachable states, on stubbed data: a replica shows something users never see.
- **demo controls:** Controls live in the showcase wrapper, not the copied source.
- **showcase and benchmark pages:** Each component has its own page, and stress tests their own benchmark page.
- **scratch page styles:** Scratch pages use existing components and no custom styles.
- **screenshots, animation:** Capture review screenshots after animations settle, at full resolution, in the same theme for before/after pairs.
