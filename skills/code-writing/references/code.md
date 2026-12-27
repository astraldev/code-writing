# Writing code

Write the smallest correct change, on facts you checked. Write down the answers that decide something.

## Any change

1. **What was asked, in the user's words?** Every line in the diff serves that. The rest goes in the hand-back, as a suggestion.
2. **What did I read that proves this will work?** Name the file, type or library source. "It should" is a guess.
3. **What is already here that can do this?** Start with what the project and its installed packages provide. Use it, or extend it for everyone.
4. **If this turns out wrong, how many places change?** The answer is one. If it is more, the decision has no owner yet.
5. **What does this make dead?** Delete it in the same change.
6. **Is there a mess beside it?** Leave it, and mention it in the hand-back.

## Utility

1. **Why am I creating it?** For one short use the app will not need again, write it inline.
2. **Can I say its job without naming who uses it?** If not, it belongs to that feature. If I need "and", it is two utilities.
3. **Does the platform or an installed package do this properly?** Prefer the line that says what it does: `uniq(words)`, not `[...new Set(words)]`.
4. **Will the same thing be needed with another value?** Then the value is an argument: `days(7)` and `days(1)`, not `WEEK` in one file and `DAY` in the next.
5. **What does the caller decide?** The utility does the job, and the caller says how it behaves, without editing it.
6. **Is this the third copy?** Share it then. Share on the second when a mistake in it would have to be fixed in both.
7. **Is the idea complete?** What pauses can resume, and what saves can remove, even before anyone calls it.

## Function

1. **What must the caller say, and what has a good default?** The call names the work, then one options object holds the rules: `defineCachedEventHandler(handler, { maxAge: 60 })`.
2. **Can a reader follow the call without opening the definition?** A factory that returns a function hides the path. Use one only when the caller gains more than it hides.
3. **Why does it need another parameter?** `fn(subject, other, options)` is the most, maths aside. Beyond that, it does two jobs.
4. **Do all branches take the same steps?** Such as check, convert, store, apply. Put the difference in data, not in a copy of the function.
5. **Do these functions all serve one feature?** Then they are a class. In client code, plain functions or a factory, so unused parts are dropped.

## Types

1. **What does this type promise, and who checks it?** A cast keeps the promise and removes the check.
2. **Can a wrong call compile?** Make it a type error where that is cheap.
3. **Where does the value come from?** From outside, parse it at the edge once. From inside, let it be inferred.

## Errors

1. **Who needed this?** They handle its failure: a component that asked for data handles the data not coming. The fetcher only throws.
2. **What does the person see, and what does the developer see?** A quiet fallback answers neither.
3. **Does anything depend on it having worked?** If not, the error is irrelevant and may be swallowed. If something does, it may not.
4. **Is this an answer or an outage?** "Not found" is final. "Could not ask" can be retried or served from what is saved.

## Comments

1. **What does it say that a better name could not?** Without an answer, delete it.
2. **Is this a public library?** Then its API has JSDoc. In an app, only what is not trivial does.
3. **Will it still be true after the next edit?** It gives the reason for this code, not a description of its callers.

## A bug

1. **Have I seen it happen?** Reproduce it, then follow the path that really runs.
2. **Where does it start?** Fix it there, not where it shows, and look for the same mistake in its siblings.
3. **Is the fix trivial?** Then make it, and explain it after. If it changes how things are built, explain the cause, say what you would do, and wait.

## For the reviewer

The writer may skip this. Check the diff against each line that applies.

### Before writing: get the facts

Most wrong code comes from a guess that looked right: a property that does not exist, an option the library ignores without an error, a helper that was already there. Reading costs minutes, and a guess costs a review round.

- **read first:** Read the target file in full, its types, and two or three call sites.
- **installed packages, transitive deps:** Check direct and transitive dependencies and search the registry before claiming no package covers the job.
- **handoff notes:** Trust the code over a handoff note or summary.
- **library source, docs, options:** Read the installed library's source or types, since docs lag. Confirm each option exists.
- **versions, deprecated APIs:** Look up current versions of APIs, tools and CI actions, because memory holds old ones.
- **data shapes, API responses:** Confirm a shape from another service in that service's code.
- **missing fields:** Build only on fields that exist.
- **git history, reverting:** Before changing code whose purpose is unclear, or reverting a design choice, read `git log -p` and the decision notes to see what it fixed.
- **shared changes, consumers, callers:** Before changing a data model, shared component, helper, asset, cookie or request client, list every consumer (admin screens, validators and seeds too), what each passes, and the state it starts in. Similar names are not the same asset.
- **mismatched inputs:** Report inputs that should match and do not (light and dark assets with different ratios). Do not wrap the gap.

### How much to change

The diff is what the user has to read and trust. Every unrequested line hides the real change, and may undo something they chose on purpose.

- **qualifiers, exact numbers:** Take qualifiers literally: a stated number is a spec, "move the defaults" is not "change the defaults", and the element next to it must not move.
- **tidying, renaming, formatting:** Do not tidy, rename or restyle untouched code.
- **deleted code, restoring:** Never put back what the user deleted.
- **rewrites, cleanup:** Adjust a working component. A rewrite silently drops behaviour, and so does a careless cleanup: both keep every existing feature.
- **unused options, validation:** Leave out any constant, type, validation or option nothing reads or no observed failure needs.
- **opt-in:** Expensive or optional behaviour is opt-in.
- **placeholder data, stubs, debug UI:** No debug buttons, sample data, stubs, or docs for unfinished features.
- **unfinished features, flags:** Gate unfinished UI on a flag or leave it out, never behind a literal `false`.
- **fake async, setTimeout:** No timers faking async work outside a scoped prototype.
- **debug logs:** Remove your own logs, probes and failed fixes.
- **scratch pages:** Delete scratch and comparison pages once the user has decided, and keep any reusable component they produced.
- **reverting:** A revert covers every file the change touched.
- **dead UI state:** Before calling a UI state dead, check for an async window where it still shows.
- **forks, upstream:** In a fork, change only the upstream files you must, so merges stay clean.
- **unreleased code, redirects, shims, compatibility:** Unreleased code has no users, so break it cleanly with no redirect, alias or shim.
- **breaking changes, published API:** A published API breaks only in a major version.

### Reuse or build

A parallel implementation starts simpler, then drifts and misses the edge cases the original already handles. An abstraction has the opposite cost: every reader pays to look through it, so it has to save more than that.

- **packages to prefer, unjs:** Prefer permissive licences and unjs (`citty`, `pathe`, `ufo`, `defu`, `consola`).
- **existing patterns, siblings:** Follow the closest existing feature in structure, naming, response shape, loading and error styling. Sibling kinds of one concept share an interface.
- **library options over helpers:** When a library option covers a helper, use the option and delete the helper.
- **repeated data, constants file:** Small repeated data stays inline. Extract it when it is large or every copy must change together.
- **literals, one-use constants:** Do not wrap a one-use literal: write `"/scripts/monitor.js"` where it is used. Config values and shared storage keys are exempt.
- **helper names, clamp:** A name earns its place when it says what the expression cannot (`clamp(value, min, max)`).
- **speculative code, locks, caches, heuristics:** No speculative locks, caches, counters, registries or heuristics.
- **loading flag, `reduce`:** One `isLoading` boolean beats a counter, and three known keys are a literal, not a `reduce`.
- **generators, abstraction:** A generator harder to read than the lines it replaces is not worth it.
- **long explanations:** If a change needs a long explanation, cut it down.
- **second case, branches:** Solve the general case once a second kind is known: a keyed list, not another branch.
- **generic helpers:** When features would each copy a function, write one typed helper they configure.
- **private APIs, framework internals:** Prefer a deterministic check through a public API to a private notification, a flaky index or framework internals, which break in minor releases.

### Functions and flow

The reader should go top to bottom once, without holding state or jumping. Shorter is not the goal, and neither is more functions.

- **early return:** Return early.
- **complex conditions:** Name complex conditions.
- **nested ternaries:** No nested ternaries.
- **one statement per line:** One statement per line.
- **braces:** One-line guards stay on one line: `if (x) return`. Braces on every other body. The project's linter decides when it says otherwise.
- **function size:** Two or three small functions per job, not one monolith or one per line.
- **arrow functions, explicit return:** Block bodies and explicit returns over chained arrows.
- **long callbacks:** A long callback becomes a named function.
- **forwarding, wrapper functions:** Pass references directly (`.catch(handleError)`), and write nothing that only forwards.
- **duplicate handlers:** Merge near-identical handlers with a parameter (`step(-1)`, `step(1)`).
- **repeated guards:** Wrap a repeated guard in one helper that carries its dependencies.
- **existing decision:** If a function already owns a decision, change it there.
- **single-purpose utilities, flags:** Utilities are single-purpose: add `omitProperties`, not an `omit` flag.
- **exclusions:** Callers pass exclusions.
- **destructuring:** Do not destructure in parameters, or only to save characters: take the object and read its fields.
- **parallel maps, tables:** One table per entity (`{ key, label, limit }` rows), not parallel maps, which drift.
- **per-case lists:** Replace per-case lists with a typed list, glob or pattern.
- **merging options, defaults:** Merge layered options in one pass, with `??` on flat keys in a library and the installed merge utility in an app.
- **config values, timeouts, URLs, limits:** URLs, timeouts, intervals, limits and ports go in config.
- **animation durations:** An animation duration or offset used once stays inline.
- **grouped constants:** Constants for one thing form one object (`const probeConfig = { footHeight: 0.03 }`, not `FOOT_HEIGHT`). See [`names.md`](./names.md).
- **magic numbers, thresholds:** Derive numbers from inputs (`totalDuration / slotDuration`, an element's bounds). Otherwise name them or say where they came from. A lookup table of per-view counts is a magic number too.
- **matching, `includes`, `Set`:** Match explicit lists, not heuristics or position: `[a, b].includes(x)` for two or three literals, a `Set` for a named group.
- **allowlist, blocklist, security:** Security checks always use an allowlist, since a blocklist lets the unknown through.
- **classes:** A class holds related functions: a file whose functions all serve one feature is a class. A function on its own stays a function. In client code, prefer plain functions or a factory, so unused parts are dropped from the bundle.
- **mixed styles:** No mixing of class and function styles in a file.
- **loops, `forEach`:** `for...of` and `Object.entries`.
- **async, await, promises:** Flat `await`, with `async` only when it awaits.
- **RegExp arguments:** A helper given a `RegExp` uses it unchanged and treats strings as literals.
- **regex:** First ask whether it needs one: `extname(file)` in a `Set` beats a list of endings in a pattern. A short pattern is a literal with a name that says what it matches. A hard one uses a readable builder such as `magic-regexp`, where the project can take a package. No `String.raw`.
- **file order:** File order: imports, types, constants, functions, exports, helpers before callers, blank lines between groups.
- **line length:** Lines within 95 characters, broken at a logical point.
- **storage keys, localStorage:** Storage keys shared by features go through one typed helper.
- **standalone script, IIFE:** A standalone page script is an IIFE.

### Types

A type is a promise the compiler checks for every caller. A cast or shim keeps the promise's look and removes the check, so the error surfaces later and further away.

- **`any`, `as`, suppressions:** No `any`, `as` or suppression comments in code that ships. Tests may cast, as the last resort below.
- **type errors, generics:** Fix the type at its source, generics first.
- **casts, order to try:** When a value and its type disagree, try in order: `const a: A = {}`; plain `const a = {}`; `{} satisfies A`; `{} as A` when it is filled in later; `{} as const` when there is no type to give. Outside tests, a cast needs a one-line reason: `unknown` just validated, or a bug in a library's types.
- **type augmentation:** Augment only after `tsc` reports the error.
- **shims:** No ambient shims (`shims-vue.d.ts`), and zero type errors at hand-back.
- **annotations:** Annotate exported objects or use the project's typed factory.
- **`satisfies`:** `satisfies` only when annotating loses literal keys.
- **`as const`:** `as const` last, never on computed values (`Record<Key, Value>`).
- **vendor types:** Install the vendor's types.
- **narrowing, guards:** Narrow with a guard, not an intersection.
- **fixture types:** Type partial fixtures with `Pick<RealType, ...>`.
- **inference:** Write nothing inference gives: a request helper infers its response from the endpoint, and initial state comes from the options list (`ref<string>(options[0])`).
- **`readonly`, `export`, optional:** `readonly` only where mutation would be a bug, `export` only if imported, `?` only if it can be missing.
- **units in tables:** Units are uniform across a table.
- **invalid options, conflicting booleans:** Make misuse a type error: an option the mode ignores does not compile, and two conflicting booleans become one union.
- **string props, unions:** A union or object, not a string to parse (`{ base, sm }`).
- **presets:** A preset is a value, not a registry name.
- **`undefined`, sentinel, null:** `undefined` for missing data, not a sentinel.
- **return values, `Promise<void>`:** `Promise<void>` when the caller holds the instance.
- **internal state:** No internal state on returned objects.
- **domain types:** One type per domain entity, with no unread field.
- **sharing types:** Share only what the other side needs.
- **widening types:** Do not widen a shared type for one use.
- **config types:** Runtime and app config share one type.
- **extension types:** Extension types go through one indexed interface.
- **experimental options:** Experimental options are hidden until opted in.
- **wrapper options:** Wrapper options stay apart from the library's.
- **callback direction:** Callbacks receive the direction, or are `{ forward, backward }`.
- **calls before mount, auto-start:** Queue calls made before mount if callers may call during setup, and defer auto-start to a microtask when builder calls are chained.

### Failure

A loud failure is found on the first run. A quiet fallback ships, looks fine, and is debugged by someone else.

- **required input, invalid input, throw:** Throw on missing or invalid required input, unsupported input and conflicting options.
- **fallbacks, defaults:** No made-up default, no `.find()` that ignores duplicates.
- **needless guards:** Do not guard states that cannot happen, nobody observed, or the platform blocks (`:disabled`).
- **unreachable branches:** If only a server or setup fault reaches a branch, log and move on.
- **try, catch:** Wrap only the line that can throw, and catch where the caller can react.
- **log or rethrow:** Log and continue, or rethrow, never both.
- **finally:** No `finally` followed by `catch`.
- **sibling errors, cleanup:** Siblings handle errors alike, and cleanup resets what this path changed.
- **clearing state, stale errors:** Decide when state clears before adding it: a transient token after success so a failed try can retry, an error when its input changes, status to its default on failure.
- **input limits, maximum:** Cap every unbounded input: numbers, `limit`, string length before a scan.
- **external payloads, schemas:** Parse untrusted or external payloads with a schema library instead of hand-rolled field-by-field guards.
- **validation before writes, batches:** Validate everything before writing anything.
- **shared budgets, totals:** Sum items that share a budget before checking it.
- **error codes:** Error codes are one const object with a JSDoc line each.
- **warnings:** Warnings name the symbol and config path, with a docs link where the terminal allows.
- **production warnings:** In production, warn once and keep running on minor misuse.
- **development warnings:** In development, warn on silent traps (mutated options, null targets, per-frame rebuilds).
- **logger, log level:** Use the project's logger, at error level in production and debug in development.

### Comments

A comment is not checked by anything, so it goes stale and then misleads. It earns its place only by saying what code cannot.

- **comment placement:** One line after a blank line, directly above the code.
- **comment content:** State the mechanism or reason: `// Return early so the native file manager does not open`.
- **causes in comments:** If it names a cause, it also says what the code does about it.
- **domain facts:** Domain facts and library gaps qualify: `// subscriptionId present means edit, not a new follow.`
- **verifying comments:** Verify the claim in the source first.
- **comment scope:** Do not describe callers or other functions.
- **counts in comments:** Exact counts, not "various" or "above".
- **sibling comments:** Parallel wording for siblings.
- **banners, restatements, rationale:** No section banners (`// 1. Refs`, `<!-- Header -->`), restatements or design debates (use an ADR or the PR).
- **region markers:** Region markers in a long file, and a marker on an unusual block such as translations, are fine.
- **user's comments:** Leave the user's comments. One they ask for is one plain line in their terms.
- **suggested comments:** A comment suggested by a reviewer is a draft.
- **flagged comments:** When they flag one, check every comment you added.
- **config comments:** Config files get the minimum.
- **approved files:** An approved file gets none for a simple fix.
- **patch header:** A dependency patch gets two lines: why, and what is lost.
- **C, Objective-C comments:** C and Objective-C use the codebase's block form, without `Returns:` boilerplate.
- **JSDoc, public API:** A public library is the exception, because hover docs are how callers read it. Every exported option, prop, type field and composable has JSDoc, with `@default` where there is one. In an app or private project, write it only for what is not trivial.
- **JSDoc content:** Describe what the caller observes: creation and disposal, then updates.
- **algorithms, references:** Link the paper above an algorithm, and name what a deliberate reimplementation matches.
- **private JSDoc:** Do not copy it onto private helpers, though option fields and error codes still get a line each.

### Finding a cause

A fix for an unproven cause usually hides the bug and leaves it for every other caller.

- **theories:** Do not batch-fix theories from reading.
- **library bugs, suspecting:** Suspect the call site before the library, and settle it with the same minimal case on the raw library.
- **race conditions, unproven causes:** A race, a desync or a library bug is a candidate until a trace proves it. Prove it before rolling back.
- **regressions:** For a regression, find the commit: a null check downstream hides it.
- **ordering async work, timeouts:** Never order async work with a timeout: make the order hold by construction.

### Proving it works

Code that should work and code seen working are different claims. The user acts on the second.

- **verification, build, browser:** Once the work is settled, verify it on the real target: full workspace typecheck, production build, real browser, supported runtime.
- **weak proof, screenshots:** A 200, a Storybook story or a screenshot is not proof.
- **non-breaking claims:** "Non-breaking" needs its own check.
- **server behaviour:** Try a proposed server behaviour on real data before building it.
- **performance claims, measuring:** Performance and layout claims need numbers before and after: per-frame rects, timings, chunk sizes, LCP and FCP, heavy effects at 10x CPU throttling. One machine is not enough.
- **estimates, sizes:** Measure line counts and bundle impact against real code instead of estimating from memory.
- **optimization, cache, memo:** Keep an optimization, cache or memo only if the gain is measured and worth its code. State its time and space cost first.
- **choosing between approaches:** As fast and smaller wins, and between equally simple approaches, take the one that scales.
- **layout reads, observers, first paint:** Read layout only when needed, run non-critical work after first paint, and observe size on the list, not each item.
- **inert items:** Inert items render light markup.
- **refetching:** Refetch only the slice an event affects.
- **UI thread, allocation, large folders:** No synchronous I/O on a UI thread, no per-frame allocation (accept an output object), no eager walk of huge folders.
- **slow commands:** Save slow command output to a file and read the file.

### Users and docs

- **user mistakes, typos, matching:** People mistype. Accept a typo, any letter case or part of a name, go on with the best match, and say what was assumed (`Did you mean "checkout"?`).
- **app updates, reload:** Never reload or update the app under the user. Offer it in a toast that waits for work in progress.
- **docs, stories, types in step:** Update types, stories and docs with the API.
- **private details, public repos:** No personal emails, local paths or session notes in public repos.
- **agent instructions, skills:** Agent instructions and skills hold only rules and traps the code does not show.
- **shared skills:** Install shared skills from their repo.
