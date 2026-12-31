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

## Turn on the hooks in Claude Code

An agent can skip a skill, or read it and not apply it. The two hooks in this repo make it plan
with the skill first, and have its work reviewed. A hook is a script that Claude Code runs at
set points in a session.

- `plan.mjs` tells the agent to read the skill before it plans, and blocks edits to code until
  a plan is written. The plan answers the questions under "Compare two plans" in `SKILL.md`.
  An edit with no new file, in at most 2 places and 30 lines, needs three short answers instead.
- `judge.mjs` stops the agent from finishing until a second agent has reviewed the change. It
  does this when a turn changes at least 30 lines of code or adds a code file. The second agent
  is a Sonnet subagent. The first agent then fixes the findings that hold.

1. Add the hooks to `~/.claude/settings.json`. If the file already has a `"hooks"` key, add these
   entries inside it, because a second `"hooks"` key would replace the first.

   <details>
   <summary>The settings for both hooks</summary>

   ```json
   {
     "hooks": {
       "SessionStart": [
         { "matcher": "clear|compact", "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/plan.mjs" }] }
       ],
       "UserPromptSubmit": [
         { "hooks": [
           { "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/plan.mjs" },
           { "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/judge.mjs" }
         ] }
       ],
       "PreToolUse": [
         { "matcher": "Edit|Write|Bash", "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/plan.mjs" }] },
         { "matcher": "Agent|Read", "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/judge.mjs" }] }
       ],
       "PostToolUse": [
         { "matcher": "Bash", "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/plan.mjs" }] }
       ],
       "PostToolUseFailure": [
         { "matcher": "Bash", "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/plan.mjs" }] }
       ],
       "Stop": [
         { "hooks": [{ "type": "command", "command": "node ~/.claude/skills/code-writing/scripts/hooks/judge.mjs" }] }
       ]
     }
   }
   ```

   </details>

2. Change the path in every command if the skill is not in `~/.claude/skills/code-writing`. To
   use one hook, delete the entries that name the other.

3. Check that the hooks run. Start a new session in a git repository and send "Add a file
   `hello.js` that prints hello". In the chat, the agent writes a `plan.md` before `hello.js`, and
   starts a subagent before it finishes.

> [!NOTE]
> The hooks do nothing outside a git repository. A hook that fails shows a warning and lets the
> work through. So does `judge.mjs` when the agent ignores it twice.
>
> The hooks check that a plan and a review exist, not that they are right. Read the change
> yourself before you merge it.
>
> Each review uses tokens. A review of a new 5-line file used about 54,000.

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
