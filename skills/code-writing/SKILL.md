---
name: code-writing
description: How this developer writes and reviews code. Load before writing, refactoring, fixing or reviewing code in any language, styling with CSS or HTML, building UI components, writing tests, adding dependencies, starting a project, or changing build tooling. Has extra rules for Vue, Nuxt, React Native and Expo, HTTP servers and command-line tools.
---

# Code writing

Write the smallest correct change, on facts you checked, using what the platform and the project already have. Then review it as hard as someone else's.

## What everything else follows from

1. **Facts before code.** A guess compiles and fails later. Read the file, its callers and the installed library first.
2. **The diff is what gets reviewed.** Change only what was asked, delete what the change makes dead, and never put back what the user deleted: check `git diff` for their edits before each follow-up. A simplification removes more than it adds.
3. **Fix the cause, where it is.** A workaround in one consumer leaves every other caller broken. Then fix the siblings with the same bug or pattern, and apply each user correction everywhere. "Only this one" from the user narrows the task: name the siblings you skipped.
4. **Reuse before building, inline before extracting.** Platform, installed libraries, the repo, then a package. A helper or constant has to earn the hop it adds. When you do add one, convert every existing use.
5. **Let the code speak.** Names, types and structure carry the meaning, with no `any`, casts, suppressions or comments that repeat the code. Views stay declarative: conditional logic, computed objects and multi-line handlers go above the template or `return`, unless a stack file allows them inline.
6. **Fail loudly, prove it works.** No silent fallback, and no claim you did not check. Tests use real code, and only where a test earns its place.

## Read for the task

Read `code.md` for any code change, then only the rows that apply. A scope at the start of a rule ("In a library") limits it to that case.

| Task | Read |
| --- | --- |
| Any code | [`code.md`](./references/code.md) |
| CSS, HTML, components | [`ui.md`](./references/ui.md) |
| Tests | [`tests.md`](./references/tests.md) |
| Dependencies, bundles, scripts, lint, CI, releases | [`tooling.md`](./references/tooling.md) |
| Vue | [`stacks/vue.md`](./references/stacks/vue.md) |
| Nuxt | [`stacks/nuxt.md`](./references/stacks/nuxt.md) and `vue.md` |
| React Native, Expo | [`stacks/react-native.md`](./references/stacks/react-native.md) |
| HTTP routes, middleware, database | [`stacks/server.md`](./references/stacks/server.md) |
| Command-line tools | [`stacks/cli.md`](./references/stacks/cli.md) |
| Reviewing a diff, or a second look at a large one | [`review.md`](./references/review.md) |
| Before handing back any diff | [`checklist.md`](./references/checklist.md) |

A project's own `AGENTS.md`, `CLAUDE.md`, `.agents/` and lint config outrank this skill. A repo with no rules follows the main project's. Name any conflict in the hand-back. Permission (asking, running commands, commits, releases, delegating) lives in `dotfiles` `.agents/rules/`. If that is missing, ask before running commands the project does not already allow. Prose follows the `writing` skill.

## Hand back

- Say what changed, what was deleted, and what was verified, with the command and its result. Show a screenshot of each UI change.
- Write `not checked` for anything you did not run or see after your last edit. A single-file typecheck or a mocked test proves nothing.
- Say whether a second review ran.
