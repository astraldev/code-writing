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

## Hooks for Claude Code

An agent can skip a skill, or read it and not apply it. Two hooks cover that:

- **`plan.mjs`** tells the agent to read the skill before it plans or writes a spec, and holds
  back edits to code until a plan document covers them. A small edit
  (at most 2 places and 30 lines, no new file) needs three short points. Anything else
  needs a design plan. For that, the agent always reads `SKILL.md` and `code.md`, chooses
  the other question files itself, and answers questions from each. The hook counts the real changes
  since your last message, also those a shell command made. The documents are in a
  temporary folder outside the project.
- **`judge.mjs`** compares the files before and after each turn. When 30 lines of code
  changed, or a file was added, the agent may not finish until it has started a Sonnet
  subagent, which reads the change against the questions. The agent then fixes what holds, and
  its fixes are not reviewed again. If it is told twice and starts no review, the work goes
  through and you get a warning.

Both need a git repository. When one of them fails, it says so and lets the work through.
Neither can tell good reasoning from bad. Put this in `~/.claude/settings.json`, with the
path to your copy of the skill, and leave out the hook you do not want:

```json
{
  "hooks": {
    "SessionStart": [
      { "matcher": "clear|compact", "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/plan.mjs" }] }
    ],
    "UserPromptSubmit": [
      { "hooks": [
        { "type": "command", "command": "node <skill>/scripts/hooks/plan.mjs" },
        { "type": "command", "command": "node <skill>/scripts/hooks/judge.mjs" }
      ] }
    ],
    "PreToolUse": [
      { "matcher": "Edit|Write|Bash", "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/plan.mjs" }] },
      { "matcher": "Agent|Read", "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/judge.mjs" }] }
    ],
    "PostToolUse": [
      { "matcher": "Bash", "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/plan.mjs" }] }
    ],
    "PostToolUseFailure": [
      { "matcher": "Bash", "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/plan.mjs" }] }
    ],
    "Stop": [
      { "hooks": [{ "type": "command", "command": "node <skill>/scripts/hooks/judge.mjs" }] }
    ]
  }
}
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
