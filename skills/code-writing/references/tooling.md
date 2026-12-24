# Dependencies and tooling

Defaults for a project that has not decided. The project's own tooling wins.

## Packages and versions

An install should give every machine the same tree, so versions are declared, shared and never forced.

- Use the project's package manager, else `pnpm` or `bun`, never `npm`. Never switch to get past an install error. Use framework CLIs (`nuxi module add`).
- One runtime per project: Bun for everything, or Node with pnpm.
- Share versions through a catalog (`catalog:`). Deduplicate after changes.
- Declare every package you import, since an update can drop a transitive one. Remove what nothing imports, `optimizeDeps` entries included, in the change that migrates the last caller.
- Pin the runtime and CI image to the LTS number.
- Never install a transitive peer by hand, which hides the version conflict. Find the compatible version.
- Do not bump past the target runtime (Expo Go) or downstream tools.
- Dependency bots run quarterly or not at all, because weekly pull requests are noise.
- In a published library: runtime needs in `dependencies`, host frameworks and heavy tools in optional `peerDependencies`, broad host ranges, and a check that the packed package resolves under strict `pnpm` (`optimizeDeps.include`, subpath imports, `catalog:` refs). Keep an example consumer outside the workspace and install it in CI.

## Adding a dependency

A package is code you ship and cannot fix. Take it when the problem is harder than the package is heavy.

- Not for a few lines of code. Yes for a solved, complex problem: markdown, time zones, schemas, glob matching. Check the registry before custom code outgrows one screen.
- In an app, put it behind your own interface in one adapter file, so it can be replaced, contract test first. Keep its names and types out of server code.
- Avoid heavy or poorly tree-shaken libraries (`rxjs`, `ramda`, deep-equal helpers). When you use three functions, let the bundler inline them.
- No polyfills for unstandardised proposals, no extra reactivity engines.
- Do not tell users to install what your module bundles.

## Bundle size

Every visitor pays for the first chunk, whether or not they use what is in it.

- Keep the first client chunk lean, without formatters or unused parsers, and watch the chunk-size warning. Load third-party tags on idle with a 5 to 10 second timeout, and heavy packages where the feature opens.
- Prerender what is the same for everyone. Render heavy content on the server.
- Large datasets live in a database or external storage, not source modules.
- Set `sideEffects`, target modern ES, use type-only imports, split CSS, load icons one at a time.

## Patches and build scripts

Custom build code breaks on the next upgrade, and only its author can fix it.

- Use official hooks or an upstream fix before patching. Keep any patch minimal, and never vendor whole packages or hand-write compiled output.
- Drop a build setting that fights the framework.
- Use a standard bundler (`tsdown`, Vite) and standard tools (`ffmpeg`), not custom builds or heavy foreign toolchains.
- Derive build data and groupings from source. No hand-kept path lists, no duplicate generated files.
- Repo scripts are TypeScript or JavaScript, ideally one small CLI (`citty`). Not Python or clever shell.
- No shell or git command inside a config file: the build fails where the tool is missing. Read an env variable CI sets.

## Linting

A rule should catch real mistakes without a human. If people work around it, it is the wrong rule.

- New TypeScript project: `@eslint/js`, `typescript-eslint` and `@stylistic/eslint-plugin` `customize()` with `max-len` 95: single quotes, no semicolons, `else` on its own line. Nuxt: `@nuxt/eslint-config` with `stylistic: true`. No framework config without the framework.
- Built-in rules before custom checks. Drop a custom rule that costs more than it protects.
- Exclude generated and agent folders. A library's rules live with that library.
- No `eslint-disable`, `@ts-ignore`, `@ts-expect-error` or `@ts-nocheck`.
- Autofixes keep formatting.

## Scripts and CI

What runs locally and in CI should be the same command, so a red build can be reproduced.

- Same script names in every package: `test`, `test:unit`, `test:integration`, `typecheck`, `lint`, `lint:fix`, `clean`, `build`. `lint` never typechecks. The root has a `typecheck` too. `lint:fix` runs every linter.
- CI calls the root scripts, with no manual step, force flag or unset env flag. Pre-install hooks cannot use dev dependencies, which are not installed yet.
- Keep CI short, with files split by purpose. Check only what changed, in parallel, sharing caches and one build, splitting slow checks across machines. Cancel superseded runs.
- Enforce commit message rules in a git hook, so they fail before the push.
- Block a deploy over a fixed budget for server CPU time and page speed. Offer a hotfix path that skips slow checks, used only when the user asks.
- Turn off third-party telemetry when policy says so.

## Releases

Anyone should be able to tell what is live and what changed to get there.

- Release or deploy only when the user asks. Use the project's release script (`changelogen`). Never hand-edit the version or `CHANGELOG.md`, which is technical, generated from commits, with a compare link per release.
- Every deploy has its own version, shown in the app. Raise the patch, unless the user names a number, in the last commit before the push. Docs, test and CI changes need none.
- Deploy when the version differs from the live one, not from the last push: a cancelled run would lose its release.
