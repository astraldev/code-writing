# code-writing

An agent skill that makes a coding agent write, structure, style, test, and
review code the way one developer does, not the way a model does by default. It
covers universal coding principles, naming, types, errors, comments, CSS and
HTML, UI components, tests, dependencies, tooling, code review, and stack rules
for Vue, Nuxt, Python, HTTP servers, and command-line tools.

The rules come from real corrections across coding sessions and from the
developer's own projects. Prose rules stay in `writing`
(`skills/writing/SKILL.md`).

Most files are a short set of questions. The agent that writes the code answers them,
compares two plans, and shows the one it chose. A second, stronger agent reviews the diff
with the files in `references/reviewer/`, which hold the reasons behind the questions and
a few facts. The writer never opens those.

## Layout

```
skills/code-writing/
  SKILL.md                        working agreement, and where to look
  references/
    writer/                       questions the agent answers before and while it writes
      code.md                     any code: scope, utilities, functions, types, errors, bugs
      architecture.md             the path, the owner, the next feature
      components.md               when to make one, extending it, wrapping a library
      state.md                    state, stores and composables
      names.md                    names and constants
      styles.md                   tokens, themes and space
      forms.md                    errors, buttons, saving
      motion.md                   when to animate, and how
      dependencies.md             adding a package
      performance.md              measuring, avoidable work, code that runs all the time
      tests.md                    control points, what to test, when to run
      tooling.md                  preferred tools, scripts, hooks, CI, releases
      stacks/                     Vue, Nuxt, Python, servers, command-line tools
      examples/                   short pieces of real code, one file per kind
    reviewer/                     the same tree, holding the exact rules to check a diff against
      review.md                   how to review
      ui.md                       native elements, loading, lists, images, accessibility
  scripts/
    check.mjs                     lists added lines that may break a rule
```

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), in any project or globally:

```bash
npx skills add astraldev/code-writing
```

Or clone this repo and link the skill folder into the agent's skills directory.
For Claude Code:

```bash
ln -s "$PWD/skills/code-writing" ~/.claude/skills/code-writing
```

A project's own coding conventions in `AGENTS.md` or `CLAUDE.md` outrank this
skill on project specifics such as framework idioms, naming style, and directory
layout. The universal engineering rules apply everywhere.
