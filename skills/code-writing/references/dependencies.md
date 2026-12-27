# Dependencies

A package is code you ship and cannot fix.

Write down the answers that decide something.

## Before adding one

1. **What do the platform and the installed packages already give?** Start there, transitive packages included, once they are declared.
2. **What is the hard part it solves?** Install for a solved problem: markdown, time zones, schemas. A package is the default over writing your own.
3. **Do I know who maintains it?** A well-kept one, such as those from unjs or the Vite tools, needs no question. For any other, ask the user. A release younger than two weeks, or code whose work you cannot see, is always asked about.
4. **Where will this run?** Code that must run without an install step cannot import a package. Say so, and offer the way round it, such as a build step. That choice is the user's.
5. **What does every visitor pay for it?** Load it where the feature opens, unless the first screen needs it.

## Writing our own

1. **Did the user ask for one?** Only they decide that. Until they have built it and say to switch, install.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **package adapter, app:** In an app, put it behind your own interface in one adapter file, so it can be replaced, contract test first. Keep its names and types out of server code.
- **heavy libraries, tree-shaking:** Avoid heavy or poorly tree-shaken libraries (`rxjs`, `ramda`, deep-equal helpers). When you use three functions, let the bundler inline them.
- **polyfills:** No polyfills for unstandardised proposals, no extra reactivity engines.
- **bundled dependencies:** Do not tell users to install what your module bundles.
- **initial chunk:** Keep the first client chunk lean, without formatters or unused parsers, and watch the chunk-size warning.
- **third-party tags, lazy loading:** Load third-party tags on idle with a 5 to 10 second timeout, and heavy packages where the feature opens.
- **prerender, server render:** Prerender what is the same for everyone. Render heavy content on the server.
- **large datasets:** Large datasets live in a database or external storage, not source modules.
- **tree-shaking, `sideEffects`:** Set `sideEffects`, target modern ES, use type-only imports, split CSS, load icons one at a time.
- **package manager, npm:** Use the project's package manager, else `pnpm` or `bun`, never `npm`.
- **install errors:** Never switch to get past an install error.
- **framework CLIs:** Use framework CLIs (`nuxi module add`).
- **runtime, Bun, Node:** One runtime per project: Bun for everything, or Node with pnpm.
- **catalog, shared versions:** Share versions through a catalog (`catalog:`). Deduplicate after changes.
- **transitive dependencies:** Declare every package you import, since an update can drop a transitive one.
- **unused dependencies:** Remove what nothing imports, `optimizeDeps` entries included, in the change that migrates the last caller.
- **LTS, CI image:** Pin the runtime and CI image to the LTS number.
- **peer dependencies, warnings:** Never install a transitive peer by hand, which hides the version conflict. Find the compatible version.
- **version bumps:** Do not bump past the target runtime (Expo Go) or downstream tools.
- **dependency bots:** Dependency bots run quarterly or not at all, because weekly pull requests are noise.
- **published library:** In a published library: runtime needs in `dependencies`, host frameworks and heavy tools in optional `peerDependencies`, broad host ranges, and a check that the packed package resolves under strict `pnpm` (`optimizeDeps.include`, subpath imports, `catalog:` refs).
- **example consumer:** Keep an example consumer outside the workspace and install it in CI.
