---
name: code-writing
description: How this developer writes and reviews code. Load before writing, refactoring, fixing or reviewing code in any language, styling with CSS or HTML, building UI components, writing tests, adding dependencies, starting a project, or changing build tooling. Has extra rules for Vue, Nuxt, HTTP servers and command-line tools.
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

## Which reader you are

`references/` holds two folders with the same tree.

- **You write the code:** read only `references/writer/`. Never open, list or search `references/reviewer/`. It is a checklist for another agent, and it only fills your context.
- **You review code:** read both. For each file the writer used, the exact rules are at the same path in `references/reviewer/`.

If you do both in one session, finish the code first, then switch.

## What the user said

This developer writes short messages and means what they say. Take the words literally, because there is no hidden message in them.

1. **Which thing do they mean?** "Move the icon" says what to do, but the app may have several icons. If more than one thing matches the words, ask which one, in one line.
2. **Am I adding an instruction they did not give?** "Do it in checkout" says where to work, and checkout may be a folder, a branch or a feature. The sentence does not say that other code must stay as it is, or which file should own the result.
3. **Which verb did they use?** "Edit" does not mean create a new one, and "reword" does not mean rewrite the page. Do what the verb says and nothing more.
4. **Are they asking, or suggesting?** "Can we do this?" and "what is this file for?" ask for an answer, so answer and change nothing. "Should this not be a list?" suggests a change. If the suggestion is right, make the change without a long explanation. If it is wrong, reply "not really" and give the reason.
5. **Does their message seem to rule out something I found in the code?** I have probably misread the message. Tell them what I found, and ask what they meant.
6. **Can I find the answer in the code?** Then look there instead of asking. Ask only about what the developer alone can decide, in words they can follow without opening the code.

## Is this a module or a site?

Answer this first, because it changes the answers to the rest. Ask who can do something about it when the code is wrong.

**A module runs inside code you will never see.** The people who installed it cannot edit it, and you cannot see how they call it or where they run it. So it assumes nothing about its surroundings and brings what it needs with it. What they see while calling it is all the help they get. A mistake in how it is called must reach the developer who made it, and must never take down their site in front of a visitor. Everything in it serves one purpose, so its files are sorted by what kind of thing they are, and any part of it may be the part someone relies on.

**A site is the whole program.** You own every caller, know where it runs, and can change all of it today. So a mistake should stop it at once, while you are looking. The project's own setup can be relied on, and a guard against something that cannot happen only hides a fault. Its files are sorted by feature, because a feature is what you come back to change.

## Defend the design

Before a feature, module, refactor or new file, open the question files for the parts you will touch, and read those in full. They are short.

| You will touch | Open |
| --- | --- |
| Any code | [`code.md`](./references/writer/code.md): "Any change", then your parts |
| A new module, feature or refactor | [`architecture.md`](./references/writer/architecture.md) |
| Any new file | [`architecture.md`](./references/writer/architecture.md): "The files" |
| Components, dialogs, props, slots, a wrapper around a library | [`components.md`](./references/writer/components.md) |
| State, stores, composables, hooks | [`state.md`](./references/writer/state.md) |
| Names, constants | [`names.md`](./references/writer/names.md) |
| Styles, layout, themes | [`styles.md`](./references/writer/styles.md) |
| Forms | [`forms.md`](./references/writer/forms.md) |
| Motion | [`motion.md`](./references/writer/motion.md) |
| A package | [`dependencies.md`](./references/writer/dependencies.md) |
| Tests | [`tests.md`](./references/writer/tests.md) |
| Tools, scripts, lint, hooks, CI, releases | [`tooling.md`](./references/writer/tooling.md) |
| Vue | [`stacks/vue.md`](./references/writer/stacks/vue.md) |
| Nuxt | [`stacks/nuxt.md`](./references/writer/stacks/nuxt.md) and `vue.md` |
| Server routes, database, any call to a service that is not ours | [`stacks/server.md`](./references/writer/stacks/server.md) |

Open only the ones you touch.

Read every question, but write only the answers that decide something, three to five lines in your plan. Always write these three:

1. Which steps does it go through, from start to end, in one line?
2. Which one file holds each value and each rule?
3. Which feature is likely to be asked for next, and which files would it edit? If it edits more than one existing file, find a design where it adds a file instead, and build that one.

### Compare two plans

Do this before you build anything. Do it again each time a new message changes your plan, because that is when a good plan gets dropped.

1. **Which parts does this feature pass through, from the lowest to the highest?** List them in order: the type, the code that holds the state, the request, the link, the component, the page. Next to each part, note the job it already does for the features that exist today.
2. **Which steps of my plan does one of those parts already do for the others?** A plan to add gift cards on the checkout page may keep a list of cards, work out a total and show a "remove" button. The cart already does all three for discounts, so this plan builds them a second time.
3. **What is the plan if that part does those steps?** Write this second plan, even when it edits shared code. For both plans, compare what each one adds and what each one builds again. One edited file is not the smaller change if that file repeats the work of two others.

Show the user the plan you chose, and say in a line or two what the other one would have cost. If their words seem to rule out the better plan, show both and ask. If you are dropping a plan you already gave them, say so and wait.

**Then ask: does this need the user's advice on how it is built?**

- **No:** it is simple, the parts are the usual ones, and a wrong choice is cheap to change. Show the design in a few lines and carry on without waiting. Where a question file says to ask, take its suggestion, or the choice that is easiest to change later, and list what you picked in the hand-back.
- **Yes:** it shapes what later work builds on, it is hard to undo, such as a public API, a data model or anything paid, or the words of the request are unclear. Show the design and wait for their OK.

If what they asked for conflicts with these rules, argue: say which rule, why it matters here, and what you would do instead. When you rule an option out, name what would make it possible and let them choose. Argue once, then follow their choice. Question whether a feature is worth building only when they sound unsure themselves. An agent that cannot wait for an answer puts the design and its objections at the top of its report. A conflict with these rules always waits for an answer. A small edit needs no plan and no stop.

Put the final answers in the hand-back.

## While writing

For the shape of a utility, store, composable, Vue component or server route, look at the closest one in the project. If there is none, open the one matching file in [`examples/`](./references/writer/examples/).

Command-line tools have a file in [`stacks/`](./references/writer/stacks/).

Before handing back, open each file you made and read it again, as if someone else wrote it. Would two unrelated changes both edit it? Does each function do only what its name says, with no `find` that also deletes? Is one job split over two files? Fix those first.

Then run `node <this skill>/scripts/check.mjs` from the project and judge every line it lists. Run it without reading its source: the output explains itself.

## Reviewing

You are the reviewer when you are asked to review a diff, or when another agent wrote it. Start at [`reviewer/review.md`](./references/reviewer/review.md) and [`reviewer/checklist.md`](./references/reviewer/checklist.md). For each part the diff touches, read the writer's file and the one at the same path in `reviewer/`. To find one rule, search it. Every rule is one line that starts with its keywords:

```bash
grep -rniE '^- \*\*[^:]*(modal|cast)' references/reviewer/
```

A project's own `AGENTS.md`, `CLAUDE.md`, `.agents/` and lint config outrank this skill. A repo with no rules follows the main project's. Name any conflict in the hand-back. Ask before running commands the project does not already allow, and before a commit, a push or a release. Prose follows the `writing` skill.

## Hand back

- Say what changed, what was deleted, and what was verified, with the command and its result. Show a screenshot of each UI change.
- Write `not checked` for anything you did not run or see after your last edit. A single-file typecheck or a mocked test proves nothing.
- Give your final answers to the design questions, and say where the code differs from the plan.
- Say whether a second review ran.
