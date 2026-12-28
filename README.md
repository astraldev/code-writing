# code-writing

An agent skill that makes a coding agent write, structure, style, test and review
code the way one developer does, not the way a model does by default. It works in
any language, with extra guidance for TypeScript, CSS, Vue, Nuxt, Python, HTTP
servers and command-line tools.

Most of it is questions instead of rules. The agent answers them about its own
design, and changes the design when it cannot defend an answer:

> A copy goes stale when the original changes. Three files hold the number 50, for
> free delivery. The shop raises it to 60, and the email promises what the checkout
> does not give. **When your rule changes, which file will someone forget?**

The questions come from real corrections across coding sessions and from the
developer's own projects.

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

## How an agent uses it

1. It reads `SKILL.md`, which says how to work with the developer: how to read a
   request, when to carry on, and when to wait or ask.
2. It opens the question files for the code it will touch, compares two plans, and
   shows the one it chose.
3. It writes the code.
4. A second agent can review the change with the files in `references/reviewer/`.
   The agent that writes the code never opens those.

A project's own conventions, in `AGENTS.md` or `CLAUDE.md`, come before this skill.

For prose, use the [writing](https://github.com/astraldev/writing) skill.
