# Dependencies and tooling

Rules for package managers, dependency choices, bundle size, build scripts,
linting, CI and releases. The project's own tooling wins wherever it differs.
These are the defaults for a project that has not decided.

## Package managers and versions

- **Use the project's package manager.** Default to `pnpm` or `bun`, never `npm`. Use framework CLIs where they exist (`nuxi module add`). Never switch package manager to get past an install error.
- **Share versions through one catalog** (pnpm or bun `catalog:` refs in the root `package.json`), not per-package pins. Deduplicate after a catalog bump.
- **Remove dependencies and `optimizeDeps` entries nothing uses.**
- **Never install a transitive peer by hand to silence a warning.** Find the compatible version instead.
- **In a published library, put runtime needs in `dependencies`.** Host frameworks and heavy tooling (`typescript`, `vue-tsc`, `eslint`) go in optional `peerDependencies`.
- **Support broad host ranges** (for example Vite 5+, Tailwind v3 and v4) unless a feature needs a higher floor.
- **Check that the package resolves under strict `pnpm`** `node_modules` after packing: `optimizeDeps.include`, subpath imports and `catalog:` refs.
- **Do not bump past what the target runtime supports.** The SDK matches the runtime (for example Expo Go). Hold major toolchain bumps until downstream tools support them.

## Adding a dependency

- **Do not add a dependency for a few lines of code.** Two date helpers stay local. A deep-merge import is replaced by `??` on flat keys.
- **Do use a maintained library for a solved, complex spec.** Markdown, date maths with time zones. A 200-line regex parser is worse. If the library is already installed, use it.
- **Avoid heavy or poorly tree-shaken libraries** (`rxjs`, `ramda`, recursive deep-equal helpers) when a caller-supplied id or a small hash works.
- **When you use three functions from a utility library, let the bundler inline them.** Do not ship the whole library as a runtime dependency, and do not hand-copy it.
- **Do not add polyfills for unstandardised proposals or extra reactivity engines** when a property-plus-event contract works.
- **Do not tell users to install a dependency your module already bundles.**

## Bundle size

- **Keep the initial client chunk lean.** Do not ship formatters like `prettier` or unused parsers to the client. Watch the bundler's chunk-size warning.
- **Render heavy content on the server** (Astro or Nuxt server islands, React server components), so its code never ships to the client.
- **Keep large static datasets out of source modules.** Use a database file or external storage.
- **Build packages for tree-shaking.** Set `sideEffects`, target modern ES, use type-only imports, split CSS, and load icons one at a time instead of whole icon sets.

## Patches and build scripts

- **Use official hooks before patching a dependency.** Compiler or plugin hooks beat string-patching output.
- **Keep any unavoidable patch or vendored code minimal.** Do not unpack whole packages into `vendor/`.
- **Do not pull in a heavy foreign toolchain** when a short script or a native API works.
- **Use a standard bundler** (`tsdown`, Vite) instead of a custom build, watch and `d.ts` script.
- **Compute derived build data from source** instead of hardcoding it.
- **Write repo scripts in TypeScript or JavaScript** that the project's runtime runs directly. Not Python, not clever shell. Prefer one small CLI (for example with `citty`) over many loose scripts.
- **Use a standard tool when one exists** (`ffmpeg`) instead of custom native code.

## Linting

- **Use built-in ESLint, Stylelint and `tsconfig` rules before writing a custom check.**
- **Keep a library's lint rules with that library,** not in a house style config.
- **Never use inline lint or type suppressions.** No `eslint-disable`, `@ts-ignore`, `@ts-expect-error` or `@ts-nocheck`. Fix the code the rule reports.
- **Make autofixes keep formatting,** including multi-line splits.

## Scripts and CI

- **Give every package the same script names.** `test`, `test:unit`, `test:integration`, `typecheck`, `lint`, `lint:fix`, `clean`, `build`.
- **`lint` never typechecks.** `typecheck` is its own script, and the root has one too.
- **`lint:fix` runs every linter the package uses** (ESLint and Stylelint).
- **Run independent checks in parallel.**
- **CI calls the root scripts.** It does not re-implement them.
- **Share install and build caches across CI jobs.** Do not reinstall and rebuild from scratch in each parallel job.
- **Turn off third-party telemetry when project policy says so.**
- **Release through the project's release script** (`changelogen`, `pnpm release`). Do not hand-edit `CHANGELOG.md` or the version field. Whether to run a release at all follows `dotfiles`.
