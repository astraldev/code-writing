# code-writing

An agent skill that makes a coding agent write, structure, style, test, and
review code the way one developer does, not the way a model does by default. It
covers universal coding principles, naming, types, errors, comments, CSS and
HTML, UI components, tests, dependencies, tooling, code review, and stack rules
for Vue, Nuxt, React Native, and HTTP servers.

The rules come from real corrections across coding sessions and personal
engineering standards. Prose rules stay in `writing` (`skills/writing/SKILL.md`),
and workflow rules for authorisation, when to run commands, ADR timing,
commits, pushing, and delegation etiquette stay in `dotfiles` (`.agents/rules/`).

## Layout

```
skills/code-writing/
  SKILL.md                        core rules, work orders, hand-back, routing
  references/
    principles.md                 scope, footprint, diagnosis, deletion, verification
    naming-and-structure.md       naming, modules, exports, functions, control flow
    types-and-errors.md           strict TypeScript, generics, bounds, error handling
    comments.md                   internal comments, patch headers, public JSDoc
    css-and-html.md               platform-first CSS/HTML, tokens, layout, motion, a11y
    components.md                 component design, overrides, wrappers, demos
    tests.md                      what earns a test, real over mocks, fixtures, suites
    dependencies-and-tooling.md   packages, bundle size, scripts, linters, CI, releases
    review.md                     review scope, fix-don't-report, self-review, second review
    before-after.md               real rejected implementations and passing fixes
    checklist.md                  grep and read checks to run before hand-back
    stacks/
      vue.md                      Vue SFCs, reactivity, templates, slots, composables
      nuxt.md                     Nuxt SSR, config, runtime imports, prefetch, Nitro
      react-native.md             React Native JSX, theming, safe areas, Expo Jest
      server.md                   HTTP route handlers, envelopes, validation, guards, DB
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
