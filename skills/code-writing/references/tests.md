# Tests

When tests may run is in `dotfiles` `.agents/rules/working-agreement.md`. General test rules are in `testing.md` beside it.

## What earns a test

A test costs run time and upkeep forever. It pays only by failing when something a user or caller cares about breaks.

- Test what the user sees, what the backend receives, and your own layer. Not library internals, platform behaviour, getters, constants, a config read back verbatim or prop forwarding. Four focused tests often define a wrapper.
- If no realistic failure would turn a test red, delete it.
- Never test one behaviour at two layers. Test through the top layer (command, route, rendered page), and test a unit alone only for what that cannot pinpoint, such as calculation edge cases.
- New pure utilities get unit tests for the edge cases that matter. Asked to test an untested unit, write its full set and the utilities it needs.
- A bug fix gets a regression test only when the bug could return unnoticed. See it fail on the unfixed code, or it may not test the bug. Keep reproductions minimal.
- Run docs samples against the installed library.
- For a new public API, consider writing its tests first.

## Real code, few mocks

A mock tests your idea of the code. The real thing tests the code.

- Mock only the edges: network, timers, `Date.now`, and native or browser APIs the environment lacks. Global mocks are only for native modules with no JS fallback. Give each a one-line reason.
- Never mock your own stores, composables, routing, i18n or notifications. Mount the real component: a stand-in passes while the real one is broken.
- Register server endpoints and mocks with the framework's test utilities, not on `globalThis`.
- Prefer a real browser to a large DOM polyfill, which only tests the fake. When a simulated DOM is enough, use `jsdom`.
- Never fake a process result.

## Layout

- Unit tests (fast, no DOM) and integration tests live in separate folders and environments. A package's tests stay in that package.
- Build inputs from committed real fixtures (`test/fixtures/`, `__fixtures__/`) or an inlined minimal shape and change only what the test is about. Never read a build cache. Invented values drift from what the code really meets.
- When reactivity matters, mount a tiny host component, not the app.
- Name browser tests by folder or suffix (`.browser.test.ts`). Find elements by data attributes the app owns, never wording, so a redesign does not break them. Run them in every supported engine, and fail clearly when a binary is missing.
- Shared setup lives in `test/support`.

## Running

Test runs cost the developer's machine and attention, so run what can tell you something new.

- Run only what the change affects, locally and in CI (`vitest --changed`, a path). Where the runner cannot tell, map areas to test files and run everything for an unmapped file. A version bump alone runs none.
- One build and one full pass after approval, not per edit. Heavy jobs run one at a time, no extra servers, and stop what you started.
- No visual comparison right after regenerating its baselines, since it can only pass.

## Style

A failing test is read by someone who does not know the code. It should tell them what broke without opening the source.

- A file reads like a story: `describe` names a situation (`an expired session`), `it` says in one sentence what happens, and the assertions prove it.
- One test per behaviour, with its angles grouped. Prefer separate `it` blocks to a wide `it.each`, and ask before copying a repo's tables.
- Add to the module's existing test file, and rename it when the module moves.
- Fixtures and helpers sit in the `describe` that uses them unless shared. Do not shadow fixture names.
- Arrange, act, assert, in order. One statement per line.
- Prune a grown suite: list every test, delete what a higher layer covers, merge the rest.

## Broken tests

Tests state what the code owes, so a red one is information first and a chore second.

- When a rewrite fails an existing test, the rewrite is wrong: tests state what the code owes. Remove a test only with its feature.
- When the test itself is brittle, fix the test (a selector the app owns), never the library to suit it. Find why a flaky test fails before raising a limit.
- Fix test type errors in config or types, not with shims.
