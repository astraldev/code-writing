# Tests

A test costs run time and upkeep forever. It pays only by failing when something a person or caller cares about breaks.

Write down the answers that decide something.

## When to write them

1. **Does this project belong to the user, or is it new?** Then tests come first: write them, show the design and wait for the OK, then write the code. In any other project, follow how it already works.
2. **Is this a bug fix?** It gets a test only when the bug could come back without anyone noticing. See that test fail on the old code.

## Fixed control points

A test holds on to a few named points in the interface, and nothing else. The markup around them can be rewritten without touching a test.

1. **If someone rebuilds this markup tomorrow, how many tests change?** The answer is none. If it is not, the test knows too much about the structure.
2. **What are the control points here?** What a person presses or types in, and what they read: `data-action="pause"`, `data-view="timer"`, or the tags the project already uses. Never a tag, a class, a position, a look or the wording.
3. **Is there one helper that knows how to find them?** Tests say `app.action('pause')` and `app.view('timer')`. How that finds an element is written once.

## What to test

1. **What should a person be able to rely on here?** On a website, test that in a real browser, through the control points. The name says it: "closing the page keeps the draft".
2. **Is there logic a flow cannot pin down?** Test that directly, such as the edge cases of a calculation. Never test one behaviour in both places.
3. **What does a library's caller do?** Test through the public API, the way they would use it.
4. **Is it trivial?** `1 + 1` needs no test. Neither do getters, constants, or what the platform and libraries already promise.

## What to fake

1. **Is it outside the app?** The network, the clock, and what the environment lacks may be faked. Our own stores, composables and routes stay real.

## When to run them

Tests cost compute, and a run is wasted if the code is about to change. Ask in this order:

1. **Is every task we agreed on finished?** If not, do not run them yet.
2. **Is the user still to review, or planning something else?** Then do not run them. Hand back, and say the tests have not run and what they wait for.
3. **Is all of it settled?** Run them once, on what changed. If you cannot tell, ask whether anything else is coming.

## How it reads

1. **Does it read from top to bottom, like the code?** The name says what happens, in one sentence. Then: set up, act, check.

## When one fails

1. **Is the test badly written?** Then fix the test: it checks wording, timing or how the code is built. If it checks what the code owes, the code is wrong.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **invariant checks, snapshots:** Assert behavioral rules and invariants procedurally instead of hardcoded visual values that break on redesigns.
- **new utilities:** New pure utilities get unit tests for the edge cases that matter.
- **untested unit:** Asked to test an untested unit, write its full set and the utilities it needs.
- **reproductions:** Keep reproductions minimal.
- **docs samples:** Run docs samples against the installed library.
- **global mocks:** Global mocks are only for native modules with no JS fallback. Give each a one-line reason.
- **mocking your own code:** Never mock your own stores, composables, routing, i18n or notifications. Mount the real component: a stand-in passes while the real one is broken.
- **server tests, endpoints:** Register server endpoints and mocks with the framework's test utilities, not on `globalThis`.
- **real browser, jsdom:** Prefer a real browser to a large DOM polyfill, which only tests the fake. When a simulated DOM is enough, use `jsdom`.
- **fake process results:** Never fake a process result.
- **unit and integration folders:** Unit tests (fast, no DOM) and integration tests live in separate folders and environments.
- **package tests:** A package's tests stay in that package.
- **fixtures, test data:** Build inputs from committed real fixtures (`test/fixtures/`, `__fixtures__/`) or an inlined minimal shape and change only what the test is about. Never read a build cache. Invented values drift from what the code really meets.
- **reactivity tests:** When reactivity matters, mount a tiny host component, not the app.
- **browser test names:** Name browser tests by folder or suffix (`.browser.test.ts`).
- **browser engines:** Run them in every supported engine, and fail clearly when a binary is missing.
- **shared setup:** Shared setup lives in `test/support`.
- **affected tests:** In an app, run only what the change affects, locally and in CI (`vitest --changed`, a path). In a library, CI runs everything. Map by file or feature, not broad folders.
- **unmapped files:** Where the runner cannot tell, map areas to test files and run everything for an unmapped file.
- **version bump:** A version bump alone runs none; configure the runner so version-only manifest edits do not trigger full runs.
- **fresh build, real trigger:** Confirm checks run against the latest build and actually trigger the condition they claim to test.
- **benchmarks, realistic DOM:** Benchmark against realistically nested scenes, never flat toy lists.
- **heavy jobs, servers:** Heavy jobs run one at a time, no extra servers, and stop what you started.
- **visual baselines, snapshots:** No visual comparison right after regenerating its baselines, since it can only pass.
- **describe, it, titles:** A file reads like a story: `describe` names a situation (`an expired session`), `it` says in one sentence what happens, and the assertions prove it.
- **one test per behaviour:** One test per behaviour, with its angles grouped.
- **`it.each`, tables:** Prefer separate `it` blocks to a wide `it.each`, and ask before copying a repo's tables.
- **test file placement:** Add to the module's existing test file, and rename it when the module moves.
- **helper scope:** Fixtures and helpers sit in the `describe` that uses them unless shared.
- **shadowing:** Do not shadow fixture names.
- **statements:** One statement per line.
- **pruning a suite:** Prune a grown suite: list every test, delete what a higher layer covers, merge the rest.
- **flaky tests:** Find why a flaky test fails before raising a limit.
- **test type errors:** Fix test type errors in config or types, not with shims.
