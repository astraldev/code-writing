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

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **patching a dependency, vendoring:** Use official hooks or an upstream fix before patching. Keep any patch minimal, and never vendor whole packages or hand-write compiled output.
- **build settings:** Drop a build setting that fights the framework.
- **bundler, standard tools:** Use a standard bundler (`tsdown`, Vite) and standard tools (`ffmpeg`), not custom build scripts, hand-authored `.d.ts` templates or heavy foreign toolchains.
- **generated data, path lists:** Derive build data and groupings from source. No hand-kept path lists, no duplicate generated files.
- **shell in config, git:** No shell or git command inside a config file: the build fails where the tool is missing. Read an env variable CI sets.
- **framework config:** No framework config without the framework.
- **custom lint rules:** Built-in rules before custom checks. Drop a custom rule that costs more than it protects.
- **lint exclusions:** Exclude generated and agent folders.
- **library lint rules:** A library's rules live with that library.
- **`eslint-disable`, `@ts-ignore`:** No `eslint-disable`, `@ts-ignore`, `@ts-expect-error` or `@ts-nocheck`.
- **autofix:** Autofixes keep formatting.
- **script names:** Same script names in every package: `test`, `test:unit`, `test:integration`, `typecheck`, `lint`, `lint:fix`, `clean`, `build`. `lint` never typechecks. The root has a `typecheck` too. `lint:fix` runs every linter.
- **CI scripts:** CI calls the root scripts, with no manual step, force flag or unset env flag.
- **pre-install hooks:** Pre-install hooks cannot use dev dependencies, which are not installed yet.
- **superseded runs:** Cancel superseded runs.
- **telemetry:** Turn off third-party telemetry when policy says so.
- **release script, changelog:** Use the project's release script (`changelogen`). Never hand-edit the version or `CHANGELOG.md`, which is technical, generated from commits, with a compare link per release.
- **sync channels before publishing:** Update all distribution channels, packages and notes to the target tag before publishing.
- **CI speed, caching:** Keep CI short: files split by purpose, jobs in parallel, one shared build and cache.
