# Principles

Rules for every change in every stack: verifying facts, keeping the diff small,
reusing and deleting code, finding root causes, and measuring.

When to ask before acting, when commands may run, commits and delegation live in
`dotfiles` (`.agents/rules/working-agreement.md`, `git-and-commits.md`,
`delegation.md`, `testing.md`). Follow those for anything about permission. The rules here are
about the code.

## Verify before writing

- **Read the target file in full before editing it.** Writing into a file you have not read duplicates code that already exists further down.
- **Confirm every data shape and helper signature against its source and two or three real call sites.** A guessed property name compiles in loose code and fails at runtime.
- **Read the installed version of a library before building on it.** Open its source or types in `node_modules` (or the language's equivalent). Published docs lag behind the installed version and leave options out.
- **Confirm every option you forward to a library exists in its API.** An unknown option is usually ignored without an error, so the feature silently does nothing.
- **Use only current, non-deprecated APIs, and confirm the exact export path.** A deprecated option or a wrong subpath import often degrades silently instead of failing.
- **Build UI only on fields and services that exist.** Inventing a schema field or a capability flag to fill a design breaks the build or misleads the caller.
- **Before changing a data model, list every consumer.** Admin screens, validators, seeds, shared client types and search indexes break when only the main screen is updated.

## Keep the diff small

- **Edit existing files before creating new ones.** A new file splits related logic and adds surface to review.
- **Ship only what the request asked for.** No debug buttons, dev-only toggles, demo controls or extra screens added "to make it testable".
- **Leave placeholder data empty unless asked.** Sample rows, pre-filled errors or pre-applied states make product decisions nobody made.
- **Never fake async work with timers in shipping code.** A `setTimeout` that pretends to save looks like a working feature. Wire the real call or leave the handler empty. A prototype the user scoped as a prototype is the only exception.
- **Fix a bug with the smallest change that fixes the cause.** Small means few lines at the right place, not a workaround at the wrong place.
- **Do not tidy, rename, reformat or restyle code the task does not touch.** Unrequested edits hide the real change in the diff and overwrite choices the user made on purpose. Intentional logs and flags stay.
- **Never put back code, classes or config the user deleted.** Check `git diff` against the user's own edits before a follow-up change. Also remove config overrides you added that did not fix the bug.
- **Keep expensive or optional behaviour opt-in.** Callers who did not ask for a feature should not pay its runtime or bundle cost.
- **Break unreleased code cleanly.** An unshipped route, branch or internal API has no consumers to protect, so add no redirect, alias or compatibility shim. A published public API changes only with a major version.
- **Delete scratch and comparison pages once the decision is made.** Keep any reusable component they produced.
- **Solve the general case, not the one example in front of you.** Code shaped around one demo breaks on the next input.

## Reuse before building

- **Look for an existing solution in this order: the platform (HTML, CSS, the runtime, the OS), the installed libraries, the project's own utilities.** Write custom code only when all three fall short. A parallel implementation drifts from the original and misses its edge cases.
- **Prefer a simple, deterministic check through a public API over a private notification or a flaky index.** For example, compare a cached value on startup and on window focus instead of relying on an undocumented OS event.
- **Choose the simplest structure that meets the requirement.** No speculative locks, caches, string-keyed registries or automatic heuristics where explicit configuration works.

## Delete

- **Delete what your change makes dead, in the same change.** Unused files, props, branches, exports, DI registrations, doc references and empty folders all go. "Nothing hanging" is the bar.
- **A simplification must remove more than it adds.** Measure line counts before and after. A CSS migration that keeps the JavaScript it replaced is not a simplification. If the rewrite grows, revert it and find another approach.
- **In a rebuild, replace a broken design instead of carrying it forward.** In a fork, leave upstream files you did not need to change alone so future merges stay clean.

## Shared modules

- **A shared module holds only what every caller needs.** A helper used by one caller lives in that caller.
- **Keep small repeated data inline next to each use.** Three files with the same column list or key string do not need a constants module. Extract only when the repeat is large or must change in lockstep.
- **The module that sets a value owns the rules for it.** Do not move one feature's preference logic into a global settings file.

## Find the cause

- **Check how the caller uses an API before suspecting the API.** Misusing a composable or helper is far more common than a bug in the library or the framework.
- **Reproduce the bug before changing code.** Use a minimal example, a scratch file or a checkout of the code before the fix. Do not batch-fix theories that came only from reading code.
- **When the bug is a regression, find the commit that introduced it before patching around it.** A null check added downstream hides the change that broke it.
- **Fix the cause, not the symptom.** Turning off SSR streaming, swallowing an error or adding an override in one consumer leaves the defect in place for every other caller.
- **When a wrapper misbehaves, run the same minimal case through the raw library.** That shows whether the bug is in your layer or upstream.
- **Do not depend on framework internals or private APIs.** Racing an internal render cycle works until the next minor release.
- **Before saying a browser lacks a feature, check MDN compat data or the engine release notes, and grep the repo for existing use.** One tool's compat summary is not enough.

## Measure

- **Verify on the real target.** The full workspace typecheck, a fresh production build, a real browser and the supported runtime version count. A single-file `tsc` run, a Storybook story or a guess about the environment does not.
- **Back performance and layout claims with numbers from a running page.** Per-frame rects, timings split between your code and the library, bundle chunk sizes. A screenshot is not a measurement.
- **Save slow command output to a file once, then read the file.** Running a slow command again with a different `head` or `grep` wastes minutes.
- **When two approaches are equally simple, pick the one that scales.** Do not add memoisation or caches without a measurement that shows the need.
- **Never block a UI thread with synchronous I/O.** For example, `.GetAwaiter().GetResult()` in a .NET desktop handler.
- **Keep per-frame and scroll-path code allocation-free.** Accept a caller-supplied output object instead of returning a new object on every call.
- **Traverse large nested folders lazily.** A scanner that walks all of `node_modules` or `~/Library` eagerly freezes on real machines.
- **Do not trust one machine.** Performance, permissions and visual defaults differ on other hardware and OS versions.
- **Write `not checked` for anything you did not observe.** "Non-breaking" is a claim that needs the check that proves it.

## Keep docs and types in step

- **Update type declarations, stories and docs in the same change as the API.** A stale prop table misleads every caller who reads it. Prose rules live in `writing`.
- **Keep private details out of public repositories.** No personal emails, local filesystem paths or session notes in committed files.
