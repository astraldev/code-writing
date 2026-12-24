# Principles

Adds to the core rules in `SKILL.md`.

## Verify before writing

- Read `git log -p` and decision notes before changing code whose purpose is unclear or reverting a design choice, since they show what it was written to fix.
- Trust the code, not a handoff note or summary, which can list shipped work as open.
- Confirm shapes that come from another service in that service's code.
- Read the installed library version, not its published docs, which lag behind it. Confirm every option you pass exists, since unknown ones fail silently.
- Use current APIs, export paths, tool versions and CI actions. Look versions up, because memory holds old ones.
- Build UI only on fields and services that exist.
- Report inputs that should match and do not (light and dark assets with different ratios). Do not wrap the gap.
- Before changing a data model, shared component, helper, asset, cookie or request client, list every consumer, including admin screens, validators and seeds. Similar names are not the same asset. Trace what each one passes and the state it starts in.

## Keep the diff small

- Edit existing files before creating new ones.
- Apply the request's qualifiers word for word. A stated number is a spec, "move the defaults" is not "change the defaults", and the element next to it must not move.
- Leave out any constant, type, validation or option nothing reads or no observed failure needs.
- Adjust a working component. Do not replace it: a rewrite silently drops behaviour.
- No debug buttons, demo controls, sample data, stubs, or docs for unfinished features. Gate unfinished UI on a feature flag or leave it out, never behind a literal `false`, because it advertises behaviour that does not exist. Never fake async work with a timer outside a scoped prototype.
- Remove your own debug logs, probes, failed fixes and scratch pages. Leave logs that were there before.
- A cleanup or optimization keeps every behaviour. A revert covers every file the change touched.
- Keep expensive or optional behaviour opt-in.
- Break unreleased code cleanly, with no redirect, alias or shim, since nobody depends on it yet. A published API changes only in a major version.
- Solve the general case. When a second kind is known, use a keyed list or map, not another branch. Code shaped around one example breaks on the next input. When features would each copy a function, write one typed helper they configure.
- Per-item metadata with two known kinds (alternatives and a reason on a token) goes in one `ext` field typed from a registry. A new kind is then one entry, not edits to the schema, types, build and loader. One kind stays a plain field.

## Design first

- Post a new data model, module or cross-layer design step by step (the record, the type, the class API, what the UI reads) and wait for direction. Trivial changes skip this.
- Say what the next likely requirement would cost, so a shape that does not extend is caught before it is built.

## Reuse before building

- Search the whole repo, including `public/`, before writing a helper.
- For a general problem (fuzzy matching, argument parsing), search the registry for a permissively licensed package, unjs first (`citty`, `pathe`, `ufo`, `defu`, `consola`). One that covers most of the job is enough: configure it and write only the bindings.
- Follow the closest existing feature: structure, naming, placement, response shape, loading and error styling. Sibling kinds of one concept share one interface.
- When a library option covers what a helper does, use the option and delete the helper.
- Choose the simplest structure that works. No speculative locks, caches, counters, registries or heuristics. One `isLoading` boolean beats a counter. A generator harder to read than the lines it replaces is not worth it, and three known keys are a literal, not a `reduce`. If a change needs a long explanation, cut it down.
- Prefer a deterministic check through a public API to a private notification or a flaky index. Never depend on framework internals, which can break in a minor release.

## Delete

- Dead code includes files, props, options, ids, icons, branches, exports, registrations, doc references and empty folders. Nothing hanging.
- Before calling a UI state dead, check for an async window where it still shows.
- In a rebuild, replace a broken design. In a fork, leave upstream files alone.

## Ownership

- The module that produces a value owns its rules. Filter in the parser that accumulates the data, not in a consumer's computed, so it runs once and every consumer is right. Fix at the lowest layer that serves every caller.
- One source of truth per value, condition and fix, because copies drift. When one change means editing every caller, fix who owns the value first.
- Derive a classification from data (a type field, a measured value), never from a word list like `/(Pro|Plus|Lite)$/`, which goes stale with the next name.
- Fetch, decide and trigger once. Reuse state a component already exposes before adding global state.

## Find the cause

- Suspect the call site before the library. To settle it, run the same minimal case through the raw library.
- Trace the path that really runs: the response, then the parsing, then the bindings. Do not batch-fix theories from reading code.
- A race, a desync or a library bug is a candidate until a trace or repro proves it. Prove it before rolling back.
- For a regression, find the commit that introduced it: a null check downstream hides the change that broke it.
- If shared code lacks an option one consumer needs, add it with today's value as the default, and pass the new value from that consumer.
- Never order async work with a timeout, which only guesses the duration. Make the order hold by construction.

## UX

- Give room for mistakes. Accept a typo, any letter case or part of a name, go on with the best match, and say what was assumed (`Did you mean "checkout"?`).
- Never reload or update the app under the user. Offer the new version in a toast that waits for work in progress.

## Measure

- Verify on the real target: full workspace typecheck, production build, real browser, supported runtime. A 200 status or a Storybook story is not proof. Try a proposed server behaviour on real data before building it. "Non-breaking" is a claim that needs its own check.
- Back performance and layout claims with numbers taken before and after: per-frame rects, timings, chunk sizes, LCP and FCP. Test heavy effects at 10x CPU throttling. A screenshot is not a measurement.
- Keep an optimization, cache or memo only when a measurement shows a gain worth its code, because the code stays even when the gain is not real. If the smaller option is as fast, take it. State a new layer's time and space cost first. Between two equally simple approaches, pick the one that scales.
- Read layout only when needed, and run non-critical work after first paint. Observe size on the list container, not each item. Inert items render light markup, not the full component.
- Refetch only the slice an event affects.
- No synchronous I/O on a UI thread, no allocation on per-frame paths (accept an output object), no eager walk of huge folders.
- Do not trust one machine. Hardware and OS versions differ.
- Save slow command output to a file and read the file, instead of re-running with another filter.

## Docs

- Update type declarations, stories and docs in the same change as the API.
- No personal emails, local paths or session notes in public repos.
- Keep agent instructions and skills short: only rules and traps the code does not show. Install shared skills from their repo, do not copy them.
