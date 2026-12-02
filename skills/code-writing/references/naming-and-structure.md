# Naming and structure

Rules for names, file layout, module boundaries, exports, function shape and
control flow.

## Names

- **Name a value for what it holds and a function for what it does.** `data`, `current`, `next`, `key`, `build` and `sent` hide the meaning. `stampFromStorage`, `rebuildSplitter` and `cookiesAlreadySent` do not.
- **Put the unit in names for durations, sizes and thresholds.** `durationMs`, not `time`.
- **Name a component with a singular noun for what it is.** `appearance-panel`, `contact-input`. Not plurals (`links`, `counters`), not layout words (`appearance-rows`), not vendor jargon. Route and page files are exempt. When the codebase already has plural names, flag them instead of copying the pattern.
- **Keep paired names symmetrical.** `on` pairs with `off`, `open` with `close`.
- **Name an event after what finished, in the past tense, without a prefix.** `selected`, `reloaded`. A request that has not happened yet is not a past-tense event (`refresh` is a command).
- **Name a hook after when it runs.** `onBeforePaint` says when. A name borrowed from an unrelated framework phase misleads.
- **Prefer semantic token names over opaque scale steps when both exist.** `--color-danger` reads better than `--red-9` at the call site.
- **Read configurable names from config.** When a build plugin or transform lets the user rename a binding, read the configured name instead of hardcoding the default.
- **Do not alias a value just to rename it.** `const valueRef = target` adds a name to trace and nothing else.
- **Keep a file's name stable during a bug fix.** Rename in its own change. Fix a misspelled filename as soon as you see it, before more imports depend on it.

### Names in libraries and wrappers

- **Give sibling exports a shared prefix.** If one composable is `useLibTimeline`, its sibling is `useLibLayout`, not `useLayout`.
- **Name props for the thing they configure.** `enterAnimation` and `leaveAnimation` are clear. A bare `preset` or `enter` is not.
- **Use the wrapped library's short names when they map one to one.** `x` and `y`, not `translateX` and `translateY`, if the library accepts `x` and `y`.
- **Name a helper after your concept, not after one option of the wrapped library.** A helper that resolves a whole config is not `resolveAutoplay`.
- **Keep user-facing attributes distinct from library markers.** An example that uses `data-lib-*` attributes looks like library internals.
- **Name CLI commands as verb and noun.** `check env-files`, or a flag on an existing command (`secrets --verify`). Avoid names that collide with system tools.

## Layout and modules

- **Keep folders flat.** A few clear folders (`composables/`, `runtime/`, `internal/`) beat nested trees like `utils/element/preferences/`.
- **Ship one package with subpath exports before splitting into a workspace.** A single tool with `vite` and `nuxt` entry points is one package, not three.
- **Never add `index` barrel files.** Barrels hide where a symbol lives and hurt tree-shaking. Export from the module that defines the symbol.
- **Export only the public entry points.** Internal factories stay in `internal/` and out of public exports.
- **Put shared types in a types or config module, not inside a feature file.**
- **Import through the project's path aliases instead of long `../../` chains.** Relative chains break when files move.
- **Keep dependencies one-way.** Low-level utilities never import the core. A domain-agnostic core never imports UI or CSS helpers.
- **Put platform-specific code in its own folder** (`src/macos/`), shared build config in one place, and static stubs in real files instead of template strings inside build scripts.

### Owning and splitting

- **Keep a feature's logic in the feature.** Cross-cutting concerns like a global loading state go in the one client that every request passes through, not in each screen.
- **Keep one concern together, split a file that holds several.** One composable's normalisation stays in that composable. A lint plugin with many rules becomes one file per rule.
- **Give each component showcase its own page.**
- **Put a multi-file component in its own folder** (`Component/{Index.vue,Part.vue,useComponent.ts}`). Keep single-file components flat.
- **Split a screen that mixes setup, editing and grading into pages and services.**
- **Add a grouping only when it changes behaviour.** A config group whose entries all repeat the same prefix adds nesting and nothing else.

## Functions

- **Inline a helper or constant that has one caller.** Keep it separate only when its name says something the expression cannot. A helper only one composable uses lives inside that composable.
- **Merge near-identical handlers into one with a parameter.** `step(-1)` and `step(1)`, not `previous()` and `next()` with copied bodies.
- **Wrap a guard that repeats at many call sites in one helper,** and make the helper carry its own dependencies so call sites stay short.
- **Keep each utility single-purpose.** Add `omitProperties` as its own helper instead of an `omit` flag on an extraction helper.
- **Let callers pass exclusions to a generic utility.** A generic equality helper takes a skip list. It does not hardcode one library's `on*` callback names.
- **Use an options object once a function takes four or more parameters.** Call sites then read by field name.
- **Merge layered options in one pass.** Return `{ enter, leave, move }` from one loop instead of three parallel `pick*` loops. Use `??` on flat keys instead of importing a deep-merge library.
- **Read an object one way.** Destructure every field you use, or access every field through the object. Not a mix.
- **Order a file top to bottom.** Imports at the top, helpers before their callers.
- **Split long imports, object literals and call chains across lines.**

## Control flow

- **Return early instead of nesting.** Exit on null and on failed guards first.
- **No nested ternaries.** Use early returns or a named helper.
- **Brace every `if` and loop body,** even one-liners.
- **One statement per line.**
- **Use `for...of` and `Object.entries`.** Not `for...in` with `hasOwnProperty`, and not `[...arr].forEach`. A project rule that forbids `.forEach` wins over taste.
- **Use flat `await`.** Not nested `.then().catch()` chains.
- **Match against explicit lists, not heuristics.** Check a callback name against an array of known names, not a character-code prefix test.
- **Derive numbers from inputs instead of hardcoding them.** A step count is `totalDuration / slotDuration`, a threshold comes from the container's bounds.
- **When several features read the same storage keys, go through one typed helper.** One place for keys stops typos across features. A key used by one feature stays in that feature.
