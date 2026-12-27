# Tooling: for the reviewer

Check the diff against each line that applies.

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
