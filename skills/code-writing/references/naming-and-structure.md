# Naming and structure

## Names

- Name a value for what it holds and a function for what it does: `cookiesAlreadySent`, not `sent`; `resetFocus`, not `resetOnboardingState`. No vague names (`data`, `current`, `key`), no metaphors (`refreshTtl`, not `heartbeat`), no overstatement. Mark queries and handles (`newStoriesQuery`).
- One concept has one spelling across keys, config, params and handlers. Match the codebase's naming patterns. Rename to the wire key instead of adding a key map, a second thing to keep in step.
- Leave the enclosing domain out of member names. Never name a generic thing after its first consumer.
- Put units in durations, sizes and thresholds (`durationMs`).
- Components are singular nouns for what they are (`appearance-panel`), not plurals or layout words (`appearance-rows`) or vendor jargon. Routes are exempt. Flag existing plurals, do not copy them.
- Keep pairs symmetrical (`on`/`off`, `open`/`close`).
- Events are past tense with no prefix, once finished (`selected`). A request is a command (`refresh`).
- Name hooks after when they run (`onBeforePaint`).
- Prefer semantic tokens (`--color-danger`) to scale steps (`--red-9`).
- Do not alias a value just to rename it. Read user-configurable names from config.
- Renames get their own change, not a bug fix. Renaming an export also renames its file and updates every reference. Fix misspelled filenames and tokens as soon as seen, repo-wide.

In libraries and wrappers:

- Sibling exports share a prefix (`useLibTimeline`, `useLibLayout`).
- Names must read at the call site: `enterAnimation`, not `preset`, `context` or `onData`.
- Use the wrapped library's names when they map one to one (`x`, not `translateX`), but name helpers after your concept, not one option or variant (`Link`, not `ButtonLink`).
- Keep user-facing attributes distinct from library markers (`data-lib-*`).
- CLI commands are verb and noun (`check env-files`) and avoid system tool names.

## Files and modules

- Shallow folders named by role (`commands/`, `providers/`, `store/`, `utils/`, `internal/`), no loose files at the top of a large folder. Kebab-case for utility and store files.
- Put a file with the domain and consumers it serves. Not in `shared` if one side uses it, not under a feature if generic. A tiny helper goes in the misc module.
- A file exports at most two values. Types are exempt. A third means two concerns, or functions that want to be a class.
- Never add `index` barrel files: they hide where a symbol lives and hurt tree-shaking. Export only public entry points. Shared types go in `types.ts`.
- Imports that leave their folder use a path alias, `./` is for siblings. Set aliases up once an import reaches `../../../`: `#name` in `package.json` `imports` per area (`"#store/*": "./src/store/*.ts"`), `~/` for `src/`.
- Dependencies go one way. Utilities never import the core (they could not be reused without it), a domain-agnostic core never imports UI, a storage or client class knows nothing about the app.
- Keep a feature's logic and preferences in the feature, not in a global settings file. Cross-cutting concerns live in the one client every request passes through. Layouts lay out, normalizers normalize. A module does not import types from an unrelated domain.
- Protocol logic stays apart from any one provider, so a second provider can reuse it. Each external source is one class behind a shared interface.
- Split files that hold several concerns (one file per lint rule, setup and grading as separate pages). Group a multi-file component or helper-heavy feature in a folder, and keep single-file components flat.
- Platform code gets its own folder (`src/macos/`). Static stubs are real files, not template strings.
- Ship one package with subpath exports before splitting into a workspace, which adds versions and builds to keep in step.
- Add a config group only when it changes behaviour.

## Functions

- Helpers and constants used by one function or composable live inside it, and those used by one file stay in that file. Never wrap a literal in a function or module: write `"/scripts/monitor.js"` where it is used, because a helper adds a name without adding safety.
- A name earns its place when it says what the expression cannot: `clamp(value, min, max)`, not nested `Math.max(Math.min())`.
- Merge near-identical handlers into one with a parameter (`step(-1)`, `step(1)`). Wrap a repeated guard in one helper that carries its own dependencies. When one function already owns a decision, change it there, not by branching at call sites.
- Utilities are single-purpose. Add `omitProperties`, not an `omit` flag. Callers pass exclusions in.
- Use an options object for three or more parameters, or when the second is a setting, so call sites read by field name. Describe each field and default the optional ones.
- Do not destructure in parameters, or anywhere only to save characters. Take a typed object and read its fields.
- Merge layered options in one pass. In a library use `??` on flat keys (no dependency to ship), in an app the installed merge utility.
- File order: imports, types, constants, functions, exports. Helpers sit before callers. Blank lines separate groups.
- Lines stay within 95 characters (`@stylistic/max-len`). Break at a logical point and name intermediate values.
- URLs, timeouts, limits and ports go in config. A one-use duration stays inline. Constants that configure one thing form one object with a doc line per field (`const PROBE = { footHeight: 0.03 }`, not `FOOT_HEIGHT`).
- One table per entity (`{ key, label, limit }` rows), not parallel maps, which drift apart. Replace manual per-case lists with a typed list, glob or pattern.
- Small functions that read top to bottom, but two or three per job, not one per line. Prefer block bodies and explicit returns to chained arrows. A long callback becomes a named function.
- Pass references directly (`.catch(handleError)`). Write no function that only forwards.
- Reserve `build` for functions that assemble a model from many parts.
- Use a class when helpers keep passing the same state, or a module adapts an outside package. Do not mix class and function styles in a file.
- A helper given a `RegExp` uses it unchanged and treats strings as literals, since changed flags change what the caller matches. Write regex literals, not `String.raw`, and use a readable regex builder for hard ones.
- Wrap a standalone page script in an IIFE.

## Control flow

- Return early. Name complex conditions. No nested ternaries. One statement per line.
- Brace every body except a one-line guard (`if (!user) return null`).
- `for...of` and `Object.entries`, not `for...in` or `[...arr].forEach`.
- Flat `await`, not `.then` chains. `async` only when it awaits, since a plain handler cannot race.
- Match explicit lists, not heuristics or position. Use the shorter of allowlist or blocklist, but always an allowlist for security, because a blocklist lets the unknown case through.
- `[a, b].includes(x)` for two or three literals, a `Set` for a named group.
- Derive numbers from inputs (`totalDuration / slotDuration`, an element's bounds). One that cannot be derived gets a name or a line saying where it came from. A lookup table of per-view counts is a magic number too.
- Storage keys shared by features go through one typed helper, so a typo cannot split them.
