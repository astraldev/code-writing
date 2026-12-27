# Styles and layout

Write down the answers that decide something.

## Where a value comes from

1. **How does this project style things?** One system per component, and it is the project's.
2. **Which rule decides this value now?** Change that one. Never win by force.
3. **Is this the third time I write this value?** Then it is a token. Twice is not yet.
4. **What role does the token play?** `surface`, `background`, `border`, `danger`: a role, not a shade. Change the use of a token, never the token, for one screen.
5. **Am I reaching for a value off the scale?** A relative one is fine: `max-h-[calc(100dvh-2rem)]`. About five alike means a variant is missing, or the styling setup is wrong. Fix that, and not the fifth place.

## Themes

1. **Can the component not know about dark mode?** Prefer tokens that change with the theme. Use `dark:` classes when the project does, or when colour schemes change while it runs.

## Space

1. **Is it a list of things in a flex or grid?** Space them with `gap`. A margin is for one element that stands apart.
2. **What moves while this loads, opens or fails?** Reserve its space.
3. **How does it look on a phone?** Write that first, then add for wider screens, in CSS. In a container that can be resized, ask the container and not the screen.
4. **Does it hold with the longest text, in both themes, by keyboard?** Look at it.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **`!important`, global selectors:** Never `!important`, and never a global selector for one component. Fix the order or layer.
- **rule chain, specificity:** Before changing a styled element, read its whole rule chain: base classes, `:deep()`, responsive and dark variants, wrappers, `order`, `<use>`.
- **`@layer` order, `:where`:** `@layer`s go base, composite components, then consumer styles. No giant `:where(...)` list of components.
- **Tailwind in libraries, v3, v4:** In a library, do not assume Tailwind or ship CSS in its `@layer base`. If both v3 and v4 are supported, check both syntaxes (`bg-[color:var(--x)]` and `bg-(--x)`, `!flex` and `flex!`).
- **component tokens:** Component tokens live in the component's file, listed at the top with one line each.
- **nested `var()` fallbacks:** No nested `var(--a, var(--b))` chains, which hide what overrides what.
- **dynamic values, `v-bind`:** Pass dynamic values through a data attribute or custom property, not a style-block `v-bind()` or `:deep()` with `!important`.
- **distant state, `:has()`:** For state shown to a distant component, use a global `:has()` rule.
- **`calc()`, zero:** A length `calc()` needs units even on zero (`0px`).
- **`z-index`:** No `z-index` without an overlap you measured.
- **Tailwind `@apply`, arbitrary selectors:** In Tailwind: no `@apply` with an important utility, and no complex selector chains in class strings.
- **colour, color, hex, tokens:** Use the named token for every colour: no raw hex, numeric ids or stray palette greys.
- **one-component colour:** A colour one component uses is a variable in its stylesheet.
- **muted colour, opacity:** Mute with the token pair, not opacity.
- **`color-mix()`:** Use `color-mix()` where layers overlap.
- **colour notation, `hsl`:** Converting colour notation must keep the exact value. Take the original from `git`.
- **deprecated tokens:** No new uses of `@deprecated` tokens. Leave old ones in untouched files.
- **border tokens:** A border matches the edge it joins.
- **contrast, WCAG:** Check AA contrast in both themes, help text and inputs included.
- **dark mode:** Dark mode: stronger tints where they wash out, and lower border contrast.
- **themed surfaces, dark mode:** Pair foreground and background tokens on coloured surfaces so forced or system dark mode cannot invert one without the other.
- **opaque active surfaces:** Use opaque backgrounds on active or floating controls over dividers so underlying lines do not bleed through.
- **nested radii:** Outer container radius is larger than inner radius, never equal.
- **`color-scheme`, autofill, overscroll:** Set `color-scheme` and the `html` background, and style autofill to match.
- **`line-height`:** Relative `line-height` only (unitless, `leading-snug`), so it scales with the font.
- **type scale, font size:** One type scale.
- **Tailwind scale classes, px:** Tailwind: scale classes in the installed version's syntax (`w-140`, not `w-[560px]`).
- **rem steps:** Add missing steps in rem, since `px` ignores the user's font size.
- **markdown, `prose`:** Use `prose` for rendered markdown.
- **font family:** Declare the font family once at the root.
- **font swap:** Prevent headline jumps from `font-display: swap`.
- **monospace:** Monospace is for code and identifiers only.
- **text alignment nudges:** Fix alignment through font metrics, not `-translate-y-px`.
- **spacing grid:** Keep the project's grid (often 4px), with borders inside the box.
- **grid or flex:** Grid for page structure, wrapping flex for rows of items.
- **equal heights:** Siblings share edges and heights (`align-self: stretch`, `min-height`).
- **scale steps:** Fix a scale's progression, not one outlier.
- **icon alignment, optical padding:** Align icons by their visible glyph, and balance padding optically.
- **dividers, inputs:** Use few dividers and consistent input backgrounds.
- **double borders, `<hr>`:** Remove double chrome (inner borders, `<hr>` beside gaps). Removing chrome keeps its spacing.
- **label wrapping:** Labels stay on one line (`nowrap`, `line-clamp-1`).
- **specified layout, equal spacing:** Build the layout as specified: equal spacing means equal values, and a relative request uses `%`, `svh` or `clamp()`.
- **misalignment:** Fix misalignment in the section's own spacing, not a component's padding.
- **compact UI:** Make UI compact by restructuring it, not by shrinking padding.
- **aspect ratio notation:** Ratios in lowest terms (`aspect-[5/1]`).
- **widths, responsive check:** Check every width in a real browser with the worst content: longest text, every script, smallest screen.
- **height media queries:** Pair a height query with a width condition, or it fires on a short desktop window.
- **hiding content:** Do not hide content to fix a layout, except a purely decorative image.
- **two copies, breakpoints:** To place text differently at two widths, render two copies and hide one, but never show two versions of a control at once.
- **translations, overflow, truncation:** Fix long translations with truncation or max width before per-language selectors.
- **viewport height, `svh`, `dvh`:** Use `100svh` where `100dvh` would relayout.
- **flash on load, hydration:** No flash on load: theme is right before hydration, placeholders hide without waiting for mount, no column count from a measured width, client-only data starts from a default.
- **flash on close:** No flash on close: keep dialog content until the transition ends.
- **fractional pixels:** Round fractional pixels.
- **image space, layout shift:** Reserve image space by aspect ratio at every breakpoint.
- **skeleton size:** A skeleton matches the loaded sizes, shapes and count.
- **low-priority images:** Show low-priority images by default and hide on error, since a hidden one never loads.
- **changing numbers, counters:** Changing numbers use `tabular-nums`, right-aligned, with a width in `ch`.
- **layout shift on state change:** A state change moves nothing else.
- **hover affordances:** Hover affordances are absolute or always rendered, revealed by opacity and transform.
- **animated text:** Animated text reserves its final size, measured after `document.fonts.ready`.
- **control size:** Size a control explicitly, not from inherited text.
- **container padding, child height:** Padding plus content sets container height; fix oversized child padding instead of moving box padding onto text or collapsing slots.
- **consistent widths, button scaling:** Sibling items and inline editors on one page share a width; size dialogs to content; scale button padding with text size.
- **heading spacing:** Space between sibling items is never less than space between a heading and its first item.
- **hidden elements, gap:** Remove hidden indicators from flow (`v-if`, `display: none`) so they never hold `gap` space.
- **scroll target, modals:** Scroll an overflowing list inside a dialog, not the whole dialog.
