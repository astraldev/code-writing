# Before and after

Real coding corrections from agent sessions, rewritten without project names.
Each pair names what the agent wrote, the user's words verbatim, what passed,
and why.

## Scope, deletions, and architecture

### 1. Rewriting instead of deleting dead code

- Before: Replaced an old preference architecture with a new pattern while keeping legacy preference files and old demo pages in the repository.
- User: `"you still seem to be conserving things. make a more destructive plan. I want nothing hanging."`
- After: Deleted the superseded files, unused demo components, empty folders, and legacy compatibility layers in the same change.
- Why: Dead code left beside a refactor creates maintenance drag and breaks clean ownership.

### 2. Simplification that adds net code

- Before: Rewrote an overflow container using CSS masks while keeping the shared `useOverflow` JavaScript helper intact, ending with zero deleted lines.
- User: `"nope. revert that overflow row until you find a wayy better approach."`
- After: Removed the JS observer branch completely so CSS masks replaced it with a clear net deletion.
- Why: A migration that keeps both mechanisms adds complexity rather than simplifying.

### 3. Reintroducing code the user deleted

- Before: Put `mx-auto` and `text-center` back on a component during follow-up layout edits after the user had explicitly stripped them.
- User: `"I removed the centering in that file, you added it back, why?"`
- After: Checked `git diff` against user edits and kept removed classes and config overrides deleted.
- Why: Silent regressions on user-edited code destroy trust in follow-up edits.

### 4. Tidying untouched user-written code

- Before: Renamed `progress` to `counting`, stripped semicolons, added type annotations, and altered animation values inside a demo file the user had written.
- User: `"I didn't ask to tidy it. Was there something wrong with it?"`
- After: Left user-written names, formatting, and values intact and limited edits strictly to the requested task.
- Why: Unrequested tidying creates noisy diffs and overwrites intentional choices.

### 5. Local consumer patch over core component fix

- Before: Applied a `20px` subtitle height override in one page file to compensate for a tab bar whose 37px height pushed content off the 4px grid.
- User: `"The tab bar is 37px high, which pushes everything below it off the 4px grid. That's in [the tabs component], not this file. fix it"`
- After: Fixed the shared tabs primitive so every dialog and page using it stayed aligned on the 4px grid.
- Why: Local workarounds leave every sibling consumer broken.

### 6. Unrequested barrel exports and single-use wrappers

- Before: Added a `composables/index.ts` barrel export and created a standalone `layout.ts` wrapper around an animation library's built-in `createLayout`.
- User: `"We export things partially, i.e in proxies (note. do not create an index and barrel export)"`
- After: Deleted the barrel file and wrapper utility, calling `createLayout` directly in components and exposing subpath exports only.
- Why: Barrel files hurt tree-shaking and single-purpose wrappers add pointless indirection.

### 7. Speculative shared constants module for small repeated data

- Before: Subagent created a dedicated `lib/constants/actions-column.ts` file holding a one-line table column object and compared `column.key === ACTIONS_COLUMN.key`.
- User: `"what the hell is this?"` / `"ensure I don't recatch things like that again"`
- After: Deleted the constants file, wrote the column inline in each table's columns array, compared against the plain string, and audited subagent diffs for unrequested new files.
- Why: Extracting a two-line object into a global file adds indirection where siblings keep columns inline.

### 8. Over-engineered generic helpers and single-use constants

- Before: Extracted and exported `HOST_STATE = "ui-host"` for one constructor call, and bolted an `omit` parameter onto `extractNonFunctionProperties`.
- User: `"also, no. create a new utility for property removal"`
- After: Inlined the single-use string literal and created a focused `omitProperties` utility using `Object.entries`.
- Why: Single-use constants add indirection, and overloading helpers with unrelated flags mixes concerns.

### 9. Redirects and shims for unshipped code

- Before: Added 301 redirects in app config for `/composables/draft-guide` and marked an unreleased option rename as a breaking change.
- User: `"was that even deployed?"`
- After: Removed redirects and breaking-change shims for routes and packages that had never shipped.
- Why: Unreleased branches have zero external consumers or bookmarks to preserve.

### 10. Client-side prose parsing instead of a backend schema

- Before: Created a client utility (`parseGuideSteps.ts`) to extract structured step arrays out of raw formatted guide prose.
- User: `"If we need to do this, then we're doing something wrong. let's create a place in BE"`
- After: Modeled structured `steps` in the backend schema and seeder, serving structured fields directly to the client.
- Why: Parsing formatted prose on the client breaks on copy edits and hides a missing backend contract.

### 11. Hardcoding magic thresholds instead of computing from bounds

- Before: Hardcoded `const REACH = 220` for drag-proximity hit detection instead of reading the target element's bounding rect.
- User: `"This, should be auto calculated"`
- After: Computed the reach threshold from measured element rectangles.
- Why: Fixed pixel thresholds drift and trigger outside the real element whenever layout or screen sizes change.

## Naming, types, and errors

### 12. Asymmetric and inaccurate names

- Before: Named a toggle token `--ui-button-on-color` with no `off` pair, named a pre-paint hook `onPrehydrate`, and emitted a present-tense request event named `refreshed`.
- User: `"on, without an off is wrong"` / `"if refresh is a request, it should not be refreshed"`
- After: Renamed tokens symmetrically (`on`/`off`), named the hook `onBeforePaint`, and reserved past-tense verbs (`reloaded`, `selected`) strictly for completed state changes.
- Why: Names must match lifecycle timing and symmetry so callers never guess.

### 13. Plural and layout-noun component names

- Before: Named a preferences panel `appearance-rows.vue` and proposed renaming it to plural `appearance-preferences.vue`.
- User: `"This is a bad name"` / `"no component should be named that way, i.e plural"`
- After: Named the component in the singular (`appearance-panel.vue`) for what it is, reserving plural names strictly for route URLs.
- Why: Plural and layout-noun names obscure component identity across screens.

### 14. Five positional parameters

- Before: Wrote `stampFromStorage(attribute, storageKey, values, fallback, resolve?)`.
- User: `"why does it take 5 positional arguments?"`
- After: Grouped the four related stamp fields into one options object `(stamp, resolve?)`.
- Why: Call sites cannot read five positional values without opening the signature.

### 15. Casting or hiding type errors instead of fixing types

- Before: Kept `shims-vue.d.ts` (making every `.vue` import props-less), left `Object is possibly 'undefined'` errors, and used `} satisfies Style` or `as` casts on exports.
- User: `"remove that shim file"`
- After: Removed ambient shims, annotated `export const fade: TransitionStyle = { ... }`, and typed component props generically so invalid options fail `tsc`.
- Why: Casts and ambient shims move lies downstream and hide real contract errors.

### 16. `as const` on non-literal runtime maps

- Before: Wrote `cacheRules = { static: hours(24), content: hours(1), dynamic: 1 } as const`.
- User: `"what is the purpose of \"as const\" here? to make the number static??"`
- After: Typed the map with `Record<CacheTier, number>` and replaced bare `1` with matching time-helper units.
- Why: Function calls widen to `number`, so `as const` adds `readonly` noise without literal narrowing, and mixed units break math.

### 17. Failing silently on missing bundled assets or invalid flags

- Before: Logged a warning and fell back to default icons when the bundled icon directory was missing, and let mutually exclusive CLI flags silently override each other.
- User: `"If the folder is missing, it should fail"`
- After: Threw explicit errors on missing required bundled folders and conflicting CLI flags.
- Why: Silent fallbacks ship broken installs instead of failing at the boundary.

## Comments

### 18. Comment noise, banners, and narration

- Before: Added 50 lines of section banners (`// 1. Refs`, `<!-- Loading state -->`), file headers, and comments narrating what the next line touched.
- User: `"Add no more comments to this file since you don't know when to add and when not."` / `"State why. Return early so as not to open native finder."`
- After: Stripped all narrative and banner comments, keeping only one-line mechanism or why notes preceded by a blank line (`// Return early so native file manager stays closed`) plus `@default` JSDoc on exported APIs.
- Why: Comments that repeat code or design debates rot immediately while hiding real invariants.

### 19. Sweeping one flagged comment across every touched file

- Before: Fixed only one quoted comment line, left comments in a types file and comment-free blocks, and pasted a reviewer's jargon draft (`"composing component's rule for a slotted svg"`).
- User: `"WTF does this mean??"` / `"do you see any other comment there?"` / `"apply same to other files. I say so over and over again, and I still see new files"`
- After: Swept every added comment line across every file in the unpushed diff, cleared comments from types files and comment-free blocks, and filtered every draft through the three comment tests.
- Why: Fixing only the quoted line leaves identical comment noise across sibling files in the same diff.

### 20. One field commented on an exported type

- Before: Documented `init` on `export type Preference<T>` while leaving `get`, `set`, and `subscribe` blank.
- User: `"Comment on only 1 property? Or relevant?"`
- After: Documented every property on the exported interface consistently with `@default` tags.
- Why: Partial hover docs force readers back into the source file anyway.

## CSS, HTML, and UI

### 21. Heavy JavaScript replacing native HTML and CSS

- Before: Wrote ~450 lines of JS positioning, `ResizeObserver`/`MutationObserver`, inline style writes, or `Array.from` + `v-for` tick loops for popovers, modals, and sliders.
- User: `"Why would popover require such a large amount of JS... totally wrong"` / `"You should not have any js changes. all are css, use a simple transition, and set data-active or something"`
- After: Used native `<dialog>`, `popover="auto"`, `:dir(rtl)`, `@starting-style`, CSS repeating gradients, and CSS transitions (keeping Floating UI only where complex overlay flips/arrows need it).
- Why: Platform HTML and CSS eliminate whole classes of state bugs and resize listeners.

### 22. Interleaved DOM reads and writes in render hooks

- Before: Called `box.scrollWidth`, `getComputedStyle(box)`, and `box.setAttribute(...)` inside the same loop on `onMounted` and `onUpdated`.
- User: `"is there no better way to do this? this can and will cause layout thrashing"`
- After: Batched all DOM reads before writes, used direct properties (`offsetWidth`, `scrollTop`) over `getBoundingClientRect()`, and moved checks out of per-render hooks.
- Why: Interleaving reads and writes forces synchronous layout recalculation on every element.

### 23. Pixel line heights, mutated tokens, and CSS Grid inside JS FLIP

- Before: Rounded line heights to `px`, edited `tokens.spacing[6]` from `24` to `22` globally, and used `display: grid` with `place-items: center` inside JS layout-animated tiles.
- User: `"I do not want px. I want relative lineheights"` / `"we should not be adjusting tokens, we should be adjusting uses of those tokens not the tokens itself."`
- After: Used unitless relative `line-height`, added `.5` scale steps instead of mutating existing tokens, and switched layout-animated tile containers to Flexbox because FLIP forces `display: block !important`.
- Why: Mutating shared tokens breaks unrelated screens, and Grid centering snaps to top-left when JS toggles `display: block`.

### 24. Bundling full registries and inline SVG arrays

- Before: Embedded seven full SVG `d` path strings in `<script>` arrays and imported an entire 39.5 KB gzipped icon registry on a page rendering one icon.
- User: `"Why would a page which needs to load 1 lucide icon, load 39.5kb gzipped?"`
- After: Moved paths into `.svg` assets or templates and loaded icons individually per symbol.
- Why: Script data arrays bloat JS chunks and full registries defeat code splitting.

### 25. Splitting unified 2D motion across separate transforms

- Before: Split X (`translate`) and Y (`transform: translateY()`) across separate tweens on elements sharing identical timeline stops.
- User: `"use a single translate, and why are translate and transform different? is this not a 2d viewed timeline?"`
- After: Merged X and Y onto one CSS `translate` tween on the shared timeline stops.
- Why: Separating axes with identical timing into different CSS properties doubles tween boilerplate.

### 26. Layout shake on counters and narrow viewports

- Before: Placed a live millisecond readout inside a `justify-between` flex row without `tabular-nums`, and rendered an 18x6 grid with `flex-nowrap` `min-w-40` cards on mobile.
- User: `"shaking too, shaking, the layout is shaking. keep the number top right"`
- After: Positioned counters out of flow or with `tabular-nums`, added responsive wrapping, and checked light mode and phone viewports directly.
- Why: Proportional digit changes and rigid desktop widths break adjacent alignment on live screens.

## Components, wrappers, and stacks

### 27. Logic inside Vue templates and unguarded `watchEffect`

- Before: Left ternaries inside `{{ ... }}` and `v-if="import.meta.dev"`, and drove animation rebuilds with `watchEffect` reading reactive params whose `onComplete` mutated refs.
- User: `"Then I get an infinite recursion loop"`
- After: Moved ternaries and `import.meta.dev` into `<script setup>` bindings, replaced `watchEffect` with explicit `watch` sources skipping callbacks, and refreshed instances with `refresh()` instead of `revert()` + recreate.
- Why: Template expressions cannot compile module syntax or stay declarative, and implicit `watchEffect` loops on callback mutations.

### 28. Overriding passed empty slots with JS fallback checks

- Before: Inspected slot render output in JavaScript (`use-slot-presence`) and rendered the default status icon when the caller explicitly passed `<template #leading />`.
- User: `"A slot being passed, without anything being rendered should behave as the caller intended it to be"`
- After: Removed JS slot inspection and collapsed empty slot wrappers with CSS `:empty`.
- Why: An explicitly passed empty slot signals the caller wants that region suppressed, not replaced by a fallback.

### 29. `<tailwind lang="yaml">` thresholds and component over-extraction

- Before: Stored Tailwind utility strings in TS `const` variables inside `<script setup>` and extracted tiny static markup fragments with no behaviour into separate component files.
- User: `"Better to use tailwind-yaml-block, than do this. this is not going to be maintainable."` / `"anything less than 6 should be inlined"`
- After: Kept lists under 6 classes inline in `class="..."`, moved longer lists and variant sets into `<tailwind lang="yaml">`, and extracted components only for behaviour, accessibility wiring, or cross-page reuse.
- Why: Script-level class constants split styling from templates, and wrapping tiny static blocks creates unnecessary files.

### 30. `<ClientOnly>` and missing imports in Nuxt runtime

- Before: Wrapped `<MDC>` in `<ClientOnly>` to silence an SSR fetch issue, and omitted `import { reactive } from 'vue'` in a shipped Nuxt module file.
- User: `"Okay. I don't need client only. I want it done well."` / `"Speaking of which, how did we even hit that SSR issue? Are we writing pure vue?"`
- After: Fixed the server route/hydration path directly, imported Vue/Nuxt APIs explicitly in `runtime/`, and ran `nuxt typecheck`.
- Why: `<ClientOnly>` hides SSR bugs instead of fixing them, and `node_modules` disables Nuxt auto-imports.

### 31. Hoisting flat static style arrays in React Native

- Before: Extracted static unconditional `[styles.title, { color }]` arrays to script variables alongside conditional styles, forcing constant file scrolling.
- User: `"things like containerStyle should have remained in the template. Only use this for unambigous things, so I don't jump up and down for style rules."`
- After: Kept static style merges inline in JSX, hoisted `isDark ? ... : ...` conditional styles and multi-line handlers above the return, and checked `insets.top` on headerless native-tab screens.
- Why: Hoisting is meant to remove branching from JSX, not scatter unconditional two-token arrays.

### 32. Haptic feedback spam on navigation taps

- Before: Triggered haptic feedback at 21 call sites across mobile screens, including routine navigation cards, filter chips, and close buttons.
- User: `"Our haptic feedback is too everywhere everytime. let's not spam the user with haptic feedbacks"`
- After: Stripped navigation haptics and kept haptic feedback strictly on state toggles and critical actions.
- Why: Firing haptics on every routine tap numbs the signal for meaningful state changes.

## Tests, dependencies, verification, and review

### 33. Test spam and testing library internals

- Before: Dispatched subagents that generated 44 tests across 4 files probing Anime.js internals, plus a 46-line suite of 3 cases for one small extractor.
- User: `"4 max is enough to define the whole behavior."` / `"We are spamming tests. fix it"`
- After: Replaced bloated internal suites with concise tests covering only the wrapper's own behaviour, and avoided adding redundant tests for routine UI tweaks.
- Why: Testing upstream internals creates noisy false positives and wastes CI time.

### 34. Hacking library mixins instead of fixing brittle tests

- Before: Proposed adding a global Vue `beforeMount` mixin to preserve accidental object identity so an outdated consumer test wouldn't need updating.
- User: `"I see, which means it's a test issue. let's fix the test."`
- After: Updated the test to select an app-owned semantic class instead of adding library runtime hacks.
- Why: Polluting production libraries to keep brittle tests green adds permanent runtime cost.

### 35. Verifying regression reproductions only on fixed code

- Before: Built a bug-reproduction example and regression test only on top of already-fixed code.
- User: `"should we not have checked out to the version before the fix?"`
- After: Confirmed the reproduction failed against the pre-fix checkout before accepting the passing test on the fixed branch.
- Why: A regression test never observed failing on broken code may pass vacuously.

### 36. Adding dependencies for two functions or pinning transitive peers

- Before: Added `date-fns` across workspace packages for two ISO date helpers, manually installed `"h3-next"`, and bumped `typescript` to v7 breaking downstream module builders.
- User: `"you added date-fns and used 2 fns"` / `"we should not even manually install h3"` / `"why did we upgrade typescript to 7?"`
- After: Removed the unused package and manual transitive pin, held incompatible major toolchains back, and configured pnpm catalogs plus bundler inlining where warranted.
- Why: Unneeded dependencies and forced transitive pins mask resolution bugs and break builds.

### 37. False browser-support claims from a single tool

- Before: Stated Firefox lacked CSS anchor positioning based solely on one tool's compat summary, even though Firefox 147 supported it and the repo already used `anchor()`.
- User: `"let's avoid stating such false claims"`
- After: Grepped the repo for existing usage and cross-checked primary engine release notes and MDN compat data before claiming any browser gap.
- Why: Passing on one tool's outdated compat claim produces wrong architectural advice.

### 38. Guessing causes, eyeballing screenshots, and unverified bug claims

- Before: Blamed `nextTick` or external editors without timing, claimed parity from screenshots, reported static-reading "bugs" without reproducing, and fixed only `dropdown` without checking `combobox`.
- User: `"Trace with per-frame numbers, not screenshots."` / `"I don't think those are true. Argue that with a subagent"` / `"do a wide scan on the app so we don't make a localized fix."`
- After: Reproduced bugs in a minimal scratchpad on pre-fix code, measured per-frame values and real builds across sibling components and browsers, and sent large diffs to a cold second-agent review.
- Why: Guesses, surrogates, and single-file fixes miss root causes and leave sibling bugs behind.

### 39. Blaming pre-existing code without checking `git show HEAD`

- Before: Claimed a `useEffect` fetch was pre-existing after seeing it in the working-tree diff without checking git history.
- User: `"It was not preexisting. gemini added it. check diffs"`
- After: Audited `git show HEAD` and base-branch diffs before attributing blame or classifying pre-existing behaviour.
- Why: Reordered lines look like new additions in diffs and lead to wrong blame if unverified against `HEAD`.

### 40. Reporting mechanical findings or delaying unforced rule fixes

- Before: Listed obvious review findings (`aria-haspopup="menu"` on a dialog trigger, `waitForTimeout(500)`, unitless `0` in `calc()`), and explained why an exported single-use constant broke rules instead of deleting it when asked.
- User: `"also, no need to report. fix until I need to make a decision"` / `"yeah, fix. anything that I ask, that breaks my rule without any good reason, should be fixed"`
- After: Fixed confirmed mechanical rule violations directly in place, fixed unforced rule breaks when questioned, and reserved questions for genuine product or architecture decisions.
- Why: Reporting mechanical rule checks or stalling on unforced rule breaks wastes review turns.
