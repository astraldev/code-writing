---
name: code-writing
description: How this developer writes and reviews code. Load before writing, refactoring, fixing or reviewing code in any language, styling with CSS or HTML, building UI components, writing tests, adding dependencies, starting a project, or changing build tooling. Has extra rules for Vue, Nuxt, React Native and Expo, HTTP servers and command-line tools.
---

# Code writing

Write the smallest correct change, on facts you checked, using what the platform and the project already have. Then review it as hard as someone else's.

## Rules for every change

1. **Check before you write.** Read the whole file, the types, two or three call sites and the installed library's source. Never code on a guessed shape or API. A guess compiles in loose code and fails at runtime.
2. **Change only what the request needs.** No tidying of untouched code, no extra UI, no new abstractions. Never put back what the user deleted. Unrequested edits hide the real change and undo choices made on purpose.
3. **Find the cause before fixing.** Reproduce the bug, name the cause, fix it there. A workaround in one consumer leaves every other caller broken. A variation only one consumer needs stays at that consumer, and shared code stays feature-agnostic.
4. **Reuse before building.** The platform (HTML, CSS, the runtime), then installed libraries, then the project's own utilities, then a published package. A parallel implementation drifts and misses edge cases.
5. **Delete what your change makes dead, in the same change.** A simplification removes more lines than it adds.
6. **No shared module for a few call sites.** Small repeated data stays inline. A constants file for three call sites adds a hop and saves nothing. A helper or constant with one caller lives in that caller, unless it will be reused or is plainly general-purpose. Then build it as a typed utility from the start.
7. **No `any`, no `as` casts, no suppression comments.** They move the error downstream and hide it. Annotate the declaration (`export const ROUTES: Route[] = [...]`). `as const` is allowed only where a literal type is needed or the project already uses it.
8. **No comment unless the code cannot say it.** Then one plain line. Public APIs get JSDoc with `@default`.
9. **Keep views declarative.** Conditional logic, computed objects and multi-line handlers go above the template or `return`. A stack file may allow simple values inline.
10. **Fix every instance.** Check siblings for the same bug or pattern, and apply each user correction everywhere. When you add a helper or convention, convert every existing use. "Only this one" from the user narrows the task: name the skipped siblings in the hand-back.
11. **Test your own code with real implementations, only where a test earns its place.**
12. **Review your diff before showing it.** Run [`checklist.md`](./references/checklist.md) and fix what it finds.

A project's own `AGENTS.md`, `CLAUDE.md`, `.agents/` and lint config outrank this skill. A repo with no rules follows the main project's. Name any conflict in the hand-back. Permission (asking, running commands, commits, delegating) lives in `dotfiles` `.agents/rules/`. If that is missing, ask before running commands the project does not already allow. Prose follows the `writing` skill.

## References

Read only the files the task touches. A scope at the start of a rule ("In a library") limits it to that case.

| Task | Read |
| --- | --- |
| Any non-trivial change | [`principles.md`](./references/principles.md) |
| Names, files, exports, functions, control flow | [`naming-and-structure.md`](./references/naming-and-structure.md) |
| TypeScript, API types, errors, input bounds | [`types-and-errors.md`](./references/types-and-errors.md) |
| Comments, JSDoc | [`comments.md`](./references/comments.md) |
| CSS, HTML, layout, motion, accessibility | [`css-and-html.md`](./references/css-and-html.md) |
| UI components, forms, library wrappers, demos | [`components.md`](./references/components.md) |
| Tests | [`tests.md`](./references/tests.md) |
| Dependencies, bundles, scripts, lint, CI, releases | [`dependencies-and-tooling.md`](./references/dependencies-and-tooling.md) |
| Reviewing a diff, yours or not | [`review.md`](./references/review.md) |
| Before handing back any diff | [`checklist.md`](./references/checklist.md) |
| Vue | [`stacks/vue.md`](./references/stacks/vue.md) |
| Nuxt | [`stacks/nuxt.md`](./references/stacks/nuxt.md) and `vue.md` |
| React Native, Expo | [`stacks/react-native.md`](./references/stacks/react-native.md) |
| HTTP routes, middleware, database | [`stacks/server.md`](./references/stacks/server.md) |
| Command-line tools | [`stacks/cli.md`](./references/stacks/cli.md) |

## Hand back

- Say what changed, what was deleted, and what was verified, with the command and its result. Show a screenshot of each UI change.
- Write `not checked` for anything you did not run or see after your last edit. A single-file typecheck or a mocked test proves nothing.
- Say whether a second review ran.
