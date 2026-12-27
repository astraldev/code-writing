# Tooling

Write down the answers that decide something.

## Which tool

1. **Does the project already have one for this job?** Use it. The list below is for a new project, or a job nothing covers yet. A tool is added when its job comes up, never because it is listed.

| Job | Reach for |
| --- | --- |
| Packages | `pnpm`, or Bun for everything |
| Lint and format | `oxlint` with `oxfmt`: single quotes, no semicolons, 95 characters |
| Commit hooks | `lefthook` with `commitlint` |
| Unit tests, browser tests | `vitest`, Playwright |
| Building a library | `tsdown`, and `unplugin` for a plugin that several bundlers use |
| Command-line tool | `citty`, with `consola` for output and `@clack/prompts` for questions |
| Merging options | `defu` |
| Paths, addresses | `pathe`, `ufo` |
| Small helpers | `es-toolkit` |
| Checking data from outside | `valibot` |
| Dates | `date-fns` |
| Hard regexes | `magic-regexp` |
| Vue: helpers, stores, unstyled controls, variants | VueUse, Pinia, `reka-ui`, `cva` |
| Changelog and version | `changelogen` |

2. **Is there nothing here for it?** Look at unjs first, then ask as in [`dependencies.md`](./dependencies.md).

## Scripts

1. **Is this a TypeScript project?** Then the script is TypeScript. Shell only when TypeScript cannot do it.
2. **Will it be run again?** If not, type it once and do not keep it.

## When checks run

1. **Is it a commit?** Lint what is staged, and check the message.
2. **Is it a push?** Then the tests run too.
3. **Is it CI, for a library?** Test every part: its callers rely on all of it. For an app, test what changed.

## Releases

1. **Did the user signal a release, and approve it?** Without both, do not release, raise the version or touch the changelog.
