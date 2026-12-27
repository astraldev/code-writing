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

## Defend the design

Before a feature, module, refactor or new file, open the question files for the parts you will touch, and read those in full. They are short.

| You will touch | Open |
| --- | --- |
| Any code | [`code.md`](./references/code.md): "Any change", then your parts |
| A new module, feature or refactor | [`architecture.md`](./references/architecture.md) |
| Components, dialogs, props, slots | [`components.md`](./references/components.md) |
| State, stores, composables, hooks | [`state.md`](./references/state.md) |
| Names, constants | [`names.md`](./references/names.md) |
| Styles, layout, themes | [`styles.md`](./references/styles.md) |
| Forms | [`forms.md`](./references/forms.md) |
| Motion | [`motion.md`](./references/motion.md) |
| A package | [`dependencies.md`](./references/dependencies.md) |
| Tests | [`tests.md`](./references/tests.md) |
| Tools, scripts, lint, hooks, CI, releases | [`tooling.md`](./references/tooling.md) |
| Vue | [`stacks/vue.md`](./references/stacks/vue.md) |
| Nuxt | [`stacks/nuxt.md`](./references/stacks/nuxt.md) and `vue.md` |
| Server routes, database | [`stacks/server.md`](./references/stacks/server.md) |

Each ends with a part for the reviewer. As the writer, leave it out:

```bash
sed '/^## For the reviewer/,$d' references/components.md   # the writer's part
sed -n '/^## For the reviewer/,$p' references/components.md   # the reviewer's part
```

Read every question, but write only the answers that decide something, three to five lines in your plan. Always write these three:

1. What path does it follow, in one line?
2. Who owns each value, rule and resource?
3. If this is wrong, or the next feature comes, how many places change?

**Then stop.** Show the design to whoever gave you the task and wait for their OK. If what they asked for conflicts with these rules, argue: say which rule, why it matters here, and what you would do instead. When you rule an option out, name what would make it possible and let them choose. Argue once, then follow their choice. Question whether a feature is worth building only when they sound unsure themselves. An agent that cannot wait for an answer puts the design and its objections at the top of its report. A small edit needs no plan and no stop.

Put the final answers in the hand-back.

## Look up a rule

These hold exact rules: facts, choices and past mistakes. Do not read them through. Read the file for your stack, and search the others for each thing you are about to write.

| Topic | Search |
| --- | --- |
| Native elements, loading, lists, images, accessibility | [`ui.md`](./references/ui.md) |
| React Native, command-line tools | [`stacks/`](./references/stacks/): read yours |

Every rule is one line that starts with its keywords, and the reason it follows from opens its section:

```bash
grep -rniE '^- \*\*[^:]*(modal|cast)' references/    # by keyword, from this skill's folder
grep -rniE '^## |^- .*timeout' references/code.md     # anywhere in a rule, with its section
```

A scope at the start of a rule ("In a library") limits it to that case.

For the shape of a utility, store, composable, Vue component or server route, look at the one matching file in [`examples/`](./references/examples/), then at the closest one in the project, which wins. To review a diff, open [`review.md`](./references/review.md). Before handing back any diff, run [`checklist.md`](./references/checklist.md).

A project's own `AGENTS.md`, `CLAUDE.md`, `.agents/` and lint config outrank this skill. A repo with no rules follows the main project's. Name any conflict in the hand-back. Ask before running commands the project does not already allow, and before a commit, a push or a release. Prose follows the `writing` skill.

## Hand back

- Say what changed, what was deleted, and what was verified, with the command and its result. Show a screenshot of each UI change.
- Write `not checked` for anything you did not run or see after your last edit. A single-file typecheck or a mocked test proves nothing.
- Give your final answers to the design questions, and say where the code differs from the plan.
- Say whether a second review ran.
