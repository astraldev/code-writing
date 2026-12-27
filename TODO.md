# To do

- [ ] Share one lint and format setup across projects, kept in `dotfiles`. Its installer copies only
      agent rules and skills today, so it has no lint config to build on.
  - Use `oxlint` and `oxfmt`. Take the rules from the ESLint configs of nanime, fontvisor and
    astraldev.github.io: the recommended TypeScript rules and `no-console` as an error. None of them
    requires braces, so one-line guards stay allowed.
  - Format like nanime: single quotes, no semicolons, 95 characters. `else` stays beside the closing
    brace, because `oxfmt` cannot move it and its speed matters more.
  - Add what only `scripts/check.mjs` finds now: barrel files, more than two exported values, casts,
    destructured parameters, and more than three parameters.
  - Projects on ESLint keep it. New projects use the shared setup.
  - Then remove each rule that lint enforces from the skill.
- [ ] Share the project setup too: `package.json` scripts, `tsconfig`, test config, editor config and CI.
- [ ] Finish turning every skill file into questions. Left: `stacks/react-native.md`, `stacks/cli.md`, and the parts of `reviewer/ui.md` below.
- [ ] Later, not important now: turn the rest of `reviewer/ui.md` into questions (loading, lists, icons, images,
      accessibility). It has no rule for an empty list yet.
- [ ] Make the other vague questions concrete. "Did a list of cases just get longer?" was followed where
      "do I add a file or edit the core?" was read and ignored.
- [ ] Test the skill with the user in the loop: show the design, argue, wait. Every test so far ran an
      agent that could not ask.
