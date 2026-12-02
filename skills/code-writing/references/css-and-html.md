# CSS and HTML

Rules for platform-first UI, the cascade, tokens, spacing, type, motion,
accessibility and browser support.

## Platform first

- **Use HTML and CSS before JavaScript.** Each of these replaces a script:
  - `<dialog>` with `showModal()` for modals
  - `popover="auto"` for light-dismiss overlays in the top layer
  - `field-sizing: content` for auto-growing inputs
  - `<input type="checkbox" role="switch">` for toggles
  - one real `<input>` behind a segmented control, not display spans
  - `:dir(rtl)` for direction, `@starting-style` for entry transitions
  - CSS `resize`, repeating gradients, CSS transitions
- **A native replacement deletes the JavaScript it replaces.** Observers, state machines and post-render DOM queries go in the same change.
- **Positioning floating UI:** use `popover` for top-layer dismissal. For anchoring with flips and arrows, keep a positioning library such as Floating UI. In this developer's projects, CSS anchor positioning was unreliable on complex overlays. Re-test it against the browser floor before switching.
- **Use a headless library for complex widgets** (selects, tabs, menus) when the project has one, instead of building the keyboard model by hand.
- **Size a dropdown to its anchor field by default.** A fixed width drifts from the trigger or overflows the panel.
- **In desktop or native ports, follow the OS.** Native APIs for paths, the platform's shortcut keys (`Cmd+,` on macOS, not `Ctrl+,`), native font sizes, and bundles opened as apps, not folders.

## Cascade and stylesheets

- **Use one styling system per component.** Utility classes in markup plus rules in a `<style>` block is two systems. Follow the project's choice (BEM, utilities or custom properties) and do not mix in a second.
- **Order `@layer`s by composition depth.** Base atoms below composite components, composite components below consumer styles. Overrides then work without sorting stylesheets at runtime.
- **In a library, do not ship CSS inside Tailwind's `@layer base`, and do not assume the consumer uses Tailwind.** Unlayered or Tailwind v3 consumers misorder it. When a project supports both Tailwind v3 and v4, check both syntaxes (`bg-[color:var(--x)]` vs `bg-(--x)`, `!flex` vs `flex!`).
- **Do not list every component in one `:where(...)` selector.** Use a shared host class or a layer.
- **Keep component tokens in the component's file.** The global base stylesheet holds base tokens only.
- **A unitless `0` in a length `calc()` is invalid.** `calc(1rem - 0)` subtracts a number from a length. A custom property used in a length `calc()` carries a unit even at zero (`0px`).

## Tokens and colour

- **Use the named token whenever one exists.** No raw hex values (`#9ca3af`) and no volatile numeric ids.
- **Never change a shared token for one screen.** Adjust at the call site, or add a half step (such as `2.5` between `2` and `3`) consistently across the scale.
- **Do not add new uses of a `@deprecated` token.** Leave existing uses in untouched files alone.
- **Pick border tokens by the edge they join.** A toggle attached to a sidebar uses the sidebar's thin 1px divider border, not the thicker outline used on form controls.
- **Check text contrast in light and dark mode.** Secondary and help text pass WCAG AA on every surface. Solid coloured buttons and badges use white text.
- **In dark mode, lower border contrast and drop borders on hover rows.**
- **Set the `html` background and `color-scheme` to the page theme.** Otherwise overscroll flashes white.

## Type

- **Use unitless `line-height`.** A ratio scales with each element's font size.
- **Use one type scale.** Help and secondary text sit at body size. The smallest step is for badges and metadata.
- **Fix alignment at the font-metric level,** not with a `-translate-y-px` nudge on an icon.
- **Prevent headline jumps from `font-display: swap`.**
- **Use monospace only for code and identifiers,** at a readable size. Never for UI labels or table headers.

## Spacing and alignment

- **Keep spacing on the project's grid** (often 4px). Padding, row heights and gaps are multiples of the grid. Put 1px borders inside the box (`box-sizing: border-box`) so they do not push heights off the grid.
- **Align icons by their visible glyph,** not by the SVG's outer box.
- **Balance padding optically** when an icon sits on one side of a chip.
- **Give siblings the same edges and heights.** Adjacent cards, nav items and panel rows line up. Do not centre one label among left-aligned rows.
- **Keep numeric steps consistent across a whole scale.** Fix the progression, not one outlier.
- **Match sibling heights with `align-self: stretch` and `min-height`,** not fixed heights.
- **Remove double chrome.** No inner border inside a bordered panel, no `<hr>` between grid sections that already have gaps.
- **Let rows wrap.** `flex-wrap: nowrap` with fixed minimum widths overflows on narrow screens.
- **When removing visual chrome, keep the spacing.** Dropping `sticky`, a radius or a background should leave the wrapper's padding.

## Responsive and stable layout

- **Check phone widths after every layout change.** Modals, headers, grids and tables adapt, and long text truncates consistently.
- **Use `100svh` when `100dvh` would trigger expensive relayout** as the address bar moves.
- **No flash on load.** Default theme styles are correct before hydration.
- **No flash on close.** Keep a dialog's content mounted until its close transition finishes.
- **Changing numbers must not shift layout.** Use `font-variant-numeric: tabular-nums` and reserve their space.
- **Animated text reserves its final size.** Measure with a hidden copy after `document.fonts.ready`.

## Motion

- **Read layout first, then write.** Never read `scrollWidth` or `getComputedStyle` and write styles inside the same loop. That forces a reflow per element.
- **On scroll and drag paths, prefer `offsetWidth`, `offsetHeight` and `scrollTop` over `getBoundingClientRect()`.**
- **Keep motion subtle.** Gentle easings, not exaggerated springs.
- **Stagger updates to many items** instead of flashing them all at once.
- **Stop idle loops.** A particle loop with nothing to animate is paused.
- **Do not animate on first mount** unless the element is shown conditionally.
- **Do not fight JS transforms with CSS `:hover` transforms on the same element.**
- **Clean up temporary inline styles** (such as `transition: none`) when the move ends.
- **Animate 2D movement as one `translate`,** not separate `translate` and `transform` tweens.
- **Size text animation durations by text length** so the text finishes before the next pause.
- **Inside elements that a JS layout animator moves, centre with flexbox, not grid.** FLIP animators (libraries that measure an element before and after a layout change and animate between the two) sometimes force `display: block` mid-transition, which breaks `place-items: center`.
- **Match an animated element's resting size and radius to its slot.**

## SVG and icons

- **Keep SVG paths in `.svg` files or templates,** not in script arrays.
- **Logos have no background and use `currentColor`,** so they follow the theme.
- **Use one icon style per screen.** Do not mix circle-badged icons with plain outline icons.
- **Match each icon's meaning to its action.**

## Accessibility

- **Use real interactive elements.** `<button type="button">`, not a clickable `<div>` or `<a role="button">`.
- **Label every icon-only control.**
- **Drive ARIA state from real state.** `aria-busy`, `aria-invalid` and `aria-disabled` are bound to the value they describe.
- **Generate ids** instead of hardcoding them.
- **Do not label a container twice.** No `aria-labelledby` or `<legend>` on a group a heading already names.
- **Keep visually hidden inputs focusable,** and give their parent `<label>` `position: relative`.
- **Show clear focus rings,** including on card links and through `:has(:focus-visible)`.
- **Make hit targets big enough.** No `padding-inline: 0` on buttons. Leave at least 44px between tap targets.
- **Do not signal the current page by colour alone.**
- **Do not steal focus on page load.** An initially open popover must not grab focus.
- **Include skip links, live announcements and a correct heading order** in any UI audit.
- **Write exact, parallel action labels.** Use `...` only when a confirmation follows, not when a submenu opens. Remove buttons for settings that do nothing.

## Browser support

- **The project defines its browser floor once.** Read it before using a feature.
- **Check support against primary sources.** MDN compat data, engine release notes or caniuse, plus a grep of the repo for existing use.
- **Test a workaround in every engine the project supports,** and name the engine it targets in the code. Examples: Safari's `keyCode === 229` IME guard, forced-colors focus rings.
- **No vendor-only CSS.** Use the standard, or every vendor prefix when there is no standard. If only one engine has a feature, build the UI another way.
