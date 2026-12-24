# Writing code

Each section opens with the reason its rules share. Use that reason for cases no rule names.

## Before writing: get the facts

Most wrong code comes from a guess that looked right: a property that does not exist, an option the library ignores without an error, a helper that was already there. Reading costs minutes, and a guess costs a review round.

- Read the target file in full, its types, and two or three call sites. Trust the code over a handoff note or summary.
- Read the installed library's source or types, since docs lag. Confirm each option exists. Look up current versions of APIs, tools and CI actions, because memory holds old ones.
- Confirm a shape from another service in that service's code. Build only on fields that exist.
- Before changing code whose purpose is unclear, or reverting a design choice, read `git log -p` and the decision notes to see what it fixed.
- Before changing a data model, shared component, helper, asset, cookie or request client, list every consumer (admin screens, validators and seeds too), what each passes, and the state it starts in. Similar names are not the same asset.
- Report inputs that should match and do not (light and dark assets with different ratios). Do not wrap the gap.

## How much to change

The diff is what the user has to read and trust. Every unrequested line hides the real change, and may undo something they chose on purpose.

- Ship only what was asked, in existing files where possible. Take qualifiers literally: a stated number is a spec, "move the defaults" is not "change the defaults", and the element next to it must not move.
- Do not tidy, rename or restyle untouched code. Never put back what the user deleted.
- Adjust a working component. A rewrite silently drops behaviour, and so does a careless cleanup: both keep every existing feature.
- Leave out any constant, type, validation or option nothing reads or no observed failure needs. Expensive or optional behaviour is opt-in.
- No debug buttons, sample data, stubs, or docs for unfinished features. Gate unfinished UI on a flag or leave it out, never behind a literal `false`. No timers faking async work outside a scoped prototype.
- Remove your own logs, probes and failed fixes. Delete scratch and comparison pages once the user has decided, and keep any reusable component they produced. A revert covers every file the change touched.
- Delete what the change makes dead: files, props, options, ids, icons, branches, exports, registrations, doc references, empty folders. Before calling a UI state dead, check for an async window where it still shows. In a fork, change only the upstream files you must, so merges stay clean.
- Unreleased code has no users, so break it cleanly with no redirect, alias or shim. A published API breaks only in a major version.

## Design first

A wrong shape is cheap to change in a message and expensive once built.

- Post a new data model, module or cross-layer design step by step (the record, the type, the class API, what the UI reads) and wait for direction. With no user to ask, take the simplest shape and say so in the hand-back. Trivial changes skip this.
- Say what the next likely requirement would cost.
- Per-item metadata with two known kinds goes in one `ext` field typed from a registry, so a new kind is one entry. One kind stays a plain field.

## Reuse or build

A parallel implementation starts simpler, then drifts and misses the edge cases the original already handles. An abstraction has the opposite cost: every reader pays to look through it, so it has to save more than that.

- Look in order: the platform, installed libraries, the whole repo (`public/` too), then the registry. Prefer permissive licences and unjs (`citty`, `pathe`, `ufo`, `defu`, `consola`). A package that covers most of the job is enough: configure it and write the bindings.
- Follow the closest existing feature in structure, naming, response shape, loading and error styling. Sibling kinds of one concept share an interface.
- When a library option covers a helper, use the option and delete the helper.
- Small repeated data stays inline. Extract it when it is large or every copy must change together. A helper or constant with one caller lives in that caller, unless it will be reused or is plainly general-purpose, and then it is a typed utility from the start.
- Do not wrap a one-use literal: write `"/scripts/monitor.js"` where it is used. Config values and shared storage keys are exempt. A name earns its place when it says what the expression cannot (`clamp(value, min, max)`).
- No speculative locks, caches, counters, registries or heuristics. One `isLoading` boolean beats a counter, and three known keys are a literal, not a `reduce`. A generator harder to read than the lines it replaces is not worth it. If a change needs a long explanation, cut it down.
- Solve the general case once a second kind is known: a keyed list, not another branch. When features would each copy a function, write one typed helper they configure.
- Prefer a deterministic check through a public API to a private notification, a flaky index or framework internals, which break in minor releases.

## Where it lives

Code that decides something in two places will one day decide differently. Put each fact and rule where it is produced, so every consumer is right without knowing.

- One source of truth per value, condition and fix. If one change means editing every caller, fix who owns the value first. Fix at the lowest layer that serves every caller.
- The producer owns the rules: filter in the parser that accumulates the data, not in a consumer's computed. Fetch, decide and trigger once.
- Derive a classification from data, never a word list like `/(Pro|Plus|Lite)$/`.
- Shared code holds no option or branch for one feature. If it lacks an option one consumer needs, add it with today's value as the default. A feature's logic and preferences stay in the feature. Cross-cutting concerns live in the one client every request passes through.
- Dependencies go one way: utilities never import the core, a domain-agnostic core never imports UI, a storage or client class knows nothing about the app, and no module imports types from an unrelated domain.
- Keep protocol logic apart from any provider, and each external source in one class behind a shared interface.
- Put a file with the domain and consumers it serves: not in `shared` for one side, not under a feature if generic. A tiny helper goes in the misc module. Platform code has its own folder (`src/macos/`), and stubs are real files.
- Shallow folders named by role (`commands/`, `providers/`, `store/`, `utils/`, `internal/`), kebab-case utility and store files, no loose files in a large folder. Group a multi-file component or helper-heavy feature in a folder. Single-file components stay flat.
- A file exports at most two values (types exempt). A third means two concerns, or functions that want to be a class. Split files that hold several concerns.
- No `index` barrels: they hide where a symbol lives and hurt tree-shaking. Export only public entry points. Shared types go in `types.ts`.
- Imports leaving their folder use an alias, set up once one reaches `../../../`: `#name` in `package.json` `imports` per area (`"#store/*": "./src/store/*.ts"`), `~/` for `src/`.
- One package with subpath exports before a workspace. A config group only when it changes behaviour.

## Names

A name is read far more often than it is written, mostly at a call site with the definition out of view. It should be enough on its own.

- Say what a value holds and what a function does: `cookiesAlreadySent`, not `sent`; `resetFocus`, not `resetOnboardingState`. No vague names (`data`, `current`, `key`), metaphors (`refreshTtl`, not `heartbeat`) or overstatement. Units in durations, sizes and thresholds (`durationMs`). Mark queries and handles (`newStoriesQuery`).
- One spelling per concept across keys, config, params and handlers, matching the codebase. Rename to the wire key instead of adding a key map.
- Leave the enclosing domain out. Never name a generic thing after its first consumer.
- Components are singular nouns for what they are (`appearance-panel`), not plurals, layout words (`appearance-rows`) or vendor jargon. Routes are exempt. Flag existing plurals.
- Pairs are symmetrical (`on`/`off`). Finished events are past tense with no prefix (`selected`), requests are commands (`refresh`), hooks say when they run (`onBeforePaint`). `build` is for assembling a model from many parts.
- Semantic tokens (`--color-danger`) over scale steps (`--red-9`).
- Do not alias a value to rename it. Read user-configurable names from config.
- Rename in its own change, not a bug fix. Renaming an export renames its file and updates every reference. Fix a misspelled filename when seen, and a misspelled shared token repo-wide in its own change.
- In libraries: siblings share a prefix (`useLibTimeline`, `useLibLayout`), options read at the call site (`enterAnimation`, not `preset` or `onData`), wrapped names are kept when they map one to one (`x`, not `translateX`), helpers are named for your concept (`Link`, not `ButtonLink`), and user attributes stay distinct from `data-lib-*` markers.
- CLI commands are verb and noun (`check env-files`), clear of system tool names.

## Functions and flow

The reader should go top to bottom once, without holding state or jumping. Shorter is not the goal, and neither is more functions.

- Return early. Name complex conditions. No nested ternaries. One statement per line. Braces on every body except a one-line guard.
- Two or three small functions per job, not one monolith or one per line. Block bodies and explicit returns over chained arrows. A long callback becomes a named function. Pass references directly (`.catch(handleError)`), and write nothing that only forwards.
- Merge near-identical handlers with a parameter (`step(-1)`, `step(1)`). Wrap a repeated guard in one helper that carries its dependencies. If a function already owns a decision, change it there.
- Utilities are single-purpose: add `omitProperties`, not an `omit` flag. Callers pass exclusions.
- An options object for three or more parameters, or when the second is a setting, so call sites read by name. Describe fields and default the optional ones.
- Do not destructure in parameters, or only to save characters: take the object and read its fields.
- One table per entity (`{ key, label, limit }` rows), not parallel maps, which drift. Replace per-case lists with a typed list, glob or pattern. Merge layered options in one pass, with `??` on flat keys in a library and the installed merge utility in an app.
- URLs, timeouts, intervals, limits and ports go in config. An animation duration or offset used once stays inline. Constants for one thing form one documented object (`const PROBE = { footHeight: 0.03 }`, not `FOOT_HEIGHT`).
- Derive numbers from inputs (`totalDuration / slotDuration`, an element's bounds). Otherwise name them or say where they came from. A lookup table of per-view counts is a magic number too.
- Match explicit lists, not heuristics or position: `[a, b].includes(x)` for two or three literals, a `Set` for a named group. Security checks always use an allowlist, since a blocklist lets the unknown through.
- A class when helpers keep passing the same state, or a module adapts an outside package. No mixing of class and function styles in a file.
- `for...of` and `Object.entries`. Flat `await`, with `async` only when it awaits.
- A helper given a `RegExp` uses it unchanged and treats strings as literals. Regex literals, not `String.raw`, and a readable builder for hard ones.
- File order: imports, types, constants, functions, exports, helpers before callers, blank lines between groups. Lines within 95 characters, broken at a logical point.
- Storage keys shared by features go through one typed helper. A standalone page script is an IIFE.

## Types

A type is a promise the compiler checks for every caller. A cast or shim keeps the promise's look and removes the check, so the error surfaces later and further away.

- No `any`, `as` or suppression comments. Fix the type at its source, generics first. A cast is allowed only right after validating `unknown`, or around a documented bug in a library's types, with a one-line reason. Augment only after `tsc` reports the error. No ambient shims (`shims-vue.d.ts`), and zero type errors at hand-back.
- Annotate exported objects or use the project's typed factory. `satisfies` only when annotating loses literal keys. `as const` last, never on computed values (`Record<Key, Value>`).
- Install the vendor's types. Narrow with a guard, not an intersection. Type partial fixtures with `Pick<RealType, ...>`. Write nothing inference gives: a request helper infers its response from the endpoint, and initial state comes from the options list (`ref<string>(options[0])`).
- `readonly` only where mutation would be a bug, `export` only if imported, `?` only if it can be missing. Units are uniform across a table.
- Make misuse a type error: an option the mode ignores does not compile, and two conflicting booleans become one union. A union or object, not a string to parse (`{ base, sm }`). A preset is a value, not a registry name.
- `undefined` for missing data, not a sentinel. `Promise<void>` when the caller holds the instance. No internal state on returned objects.
- One type per domain entity, with no unread field. Share only what the other side needs. Do not widen a shared type for one use.
- Runtime and app config share one type. Extension types go through one indexed interface. Experimental options are hidden until opted in. Wrapper options stay apart from the library's.
- Callbacks receive the direction, or are `{ forward, backward }`. Queue calls made before mount if callers may call during setup, and defer auto-start to a microtask when builder calls are chained.

## Failure

A loud failure is found on the first run. A quiet fallback ships, looks fine, and is debugged by someone else.

- Throw on missing or invalid required input, unsupported input and conflicting options. No made-up default, no `.find()` that ignores duplicates.
- Do not guard states that cannot happen, nobody observed, or the platform blocks (`:disabled`). If only a server or setup fault reaches a branch, log and move on.
- Wrap only the line that can throw, and catch where the caller can react. Log and continue, or rethrow, never both. No `finally` followed by `catch`. Siblings handle errors alike, and cleanup resets what this path changed.
- Decide when state clears before adding it: a transient token after success so a failed try can retry, an error when its input changes, status to its default on failure.
- Cap every unbounded input: numbers, `limit`, string length before a scan. Validate everything before writing anything. Sum items that share a budget before checking it.
- Error codes are one const object with a JSDoc line each.
- Warnings name the symbol and config path, with a docs link where the terminal allows. In production, warn once and keep running on minor misuse. In development, warn on silent traps (mutated options, null targets, per-frame rebuilds). Use the project's logger, at error level in production and debug in development.

## Comments

A comment is not checked by anything, so it goes stale and then misleads. It earns its place only by saying what code cannot.

- Default is none. Keep one only if a better name, type or guard could not say it, a reader with no context understands it, and the file already uses comments.
- One line after a blank line, directly above the code. State the mechanism or reason: `// Return early so the native file manager does not open`. If it names a cause, it also says what the code does about it. Domain facts and library gaps qualify: `// subscriptionId present means edit, not a new follow.`
- Verify the claim in the source first. Do not describe callers or other functions. Exact counts, not "various" or "above". Parallel wording for siblings.
- No section banners (`// 1. Refs`, `<!-- Header -->`), restatements or design debates (use an ADR or the PR). Region markers in a long file, and a marker on an unusual block such as translations, are fine.
- Leave the user's comments. One they ask for is one plain line in their terms. A comment suggested by a reviewer is a draft. When they flag one, check every comment you added.
- Config files get the minimum. An approved file gets none for a simple fix. A dependency patch gets two lines: why, and what is lost. C and Objective-C use the codebase's block form, without `Returns:` boilerplate.
- Public API is the exception, because hover docs are how callers read it. Every exported option, prop, type field and composable has JSDoc, with `@default` where there is one. Describe what the caller observes: creation and disposal, then updates. Link the paper above an algorithm, and name what a deliberate reimplementation matches. Do not copy it onto private helpers, though option fields and error codes still get a line each.

## Finding a cause

A fix for an unproven cause usually hides the bug and leaves it for every other caller.

- Reproduce first, then trace the path that really runs: the response, the parsing, the bindings. Do not batch-fix theories from reading.
- Suspect the call site before the library, and settle it with the same minimal case on the raw library.
- A race, a desync or a library bug is a candidate until a trace proves it. Prove it before rolling back. For a regression, find the commit: a null check downstream hides it.
- Fix it where it is, and check siblings for the same bug. Never order async work with a timeout: make the order hold by construction.

## Proving it works

Code that should work and code seen working are different claims. The user acts on the second.

- Verify on the real target: full workspace typecheck, production build, real browser, supported runtime. A 200, a Storybook story or a screenshot is not proof. "Non-breaking" needs its own check. Try a proposed server behaviour on real data before building it.
- Performance and layout claims need numbers before and after: per-frame rects, timings, chunk sizes, LCP and FCP, heavy effects at 10x CPU throttling. One machine is not enough.
- Keep an optimization, cache or memo only if the gain is measured and worth its code. State its time and space cost first. As fast and smaller wins, and between equally simple approaches, take the one that scales.
- Read layout only when needed, run non-critical work after first paint, and observe size on the list, not each item. Inert items render light markup. Refetch only the slice an event affects. No synchronous I/O on a UI thread, no per-frame allocation (accept an output object), no eager walk of huge folders.
- Save slow command output to a file and read the file.

## Users and docs

- People mistype. Accept a typo, any letter case or part of a name, go on with the best match, and say what was assumed (`Did you mean "checkout"?`).
- Never reload or update the app under the user. Offer it in a toast that waits for work in progress.
- Update types, stories and docs with the API. No personal emails, local paths or session notes in public repos.
- Agent instructions and skills hold only rules and traps the code does not show. Install shared skills from their repo.
