# Architecture

The shape to aim for: a small core that knows nothing of who uses it, a contract at its edge, features that plug into the contract, and thin entry points that connect them.

Write down the answers that decide something.

## The path

1. **What path does it follow, in one line, and does every case take it?** Such as "feature, request, saved copy, network, save". A case with its own route is a second design.
2. **What does each part know, and is that only its own job?** A function that fetches an article does not know how articles are saved.
3. **Which way do the imports point?** Utilities, then core, then features, then entry points. The core never names a feature.

## The owner

1. **Who owns this value, rule or resource?** One place. The others ask it, and never keep a copy or inherit it.
2. **How do the others reach it?** Through what the owner offers. If they cannot, that is what is missing.

## The next feature

1. **When it arrives, do I add a file or edit the core?** A `switch` that grows with every page means the page should pass that part in.
2. **What is the smallest change to the core that makes every caller shorter?** Compare it with a fix in one caller, and count the lines of both.
3. **Does it bring in something from outside?** Then it has an interface, and everything else sees only that.

## When what is there is bad

1. **Is this fix trivial?** Then fix it and carry on with the code as it is.
2. **Is it the user's own project, without many users yet?** Propose a redesign.
3. **Is it someone else's, or do many people depend on it?** Carry on with the way it is.

## For the reviewer

The writer may skip this. Check the diff against each line that applies.

### Boundaries and layers

- **objective layer splits:** Split modules into the fewest buckets defined by a real runtime or domain constraint, not speculative taxonomies.
- **dependency direction, imports:** Dependencies go one way: standalone utilities import nothing upward, core knows nothing of features or UI, storage/clients know nothing of the app, and unrelated domains never share types.
- **framework-agnostic placement:** Never place generic logic under one framework's folder.
- **decoupled siblings:** Reusable sibling components never reference each other's names or tokens; share ambient context via generic container hooks.
- **transparent I/O boundary:** Keep domain stores about domain data. A store may make one clean call for its own data; caching, retries, and offline interception stay in one lower-level boundary layer.
- **pure proxies, pass-throughs:** Keep proxy and binding layers faithful to upstream behavior, never divergent high-level abstractions.
- **protocol, providers, adapters:** Keep protocol logic apart from any provider; wrap each external source in one class behind a shared interface.
- **shared code, feature branches:** Shared code holds no option or branch for one feature.
- **missing option:** If shared code lacks an option one consumer needs, add it with today's value as the default.
- **feature logic, preferences:** A feature's logic and preferences stay in the feature.
- **cross-cutting, global state:** Cross-cutting concerns live in the one client every request passes through.
- **file placement, `shared`:** Put files with the domain they serve: not in `shared` for one side, not under a feature if generic.
- **misc module, tiny constants:** Keep small 1-line literals used by 2-3 files inline where siblings live, never in a dedicated `constants/` file. Split multi-concern plugin/transform files one per concern.
- **platform code, stubs:** Platform code gets its own folder (`src/macos/`), and stubs are real files.
- **folders, kebab-case:** Shallow role folders (`commands/`, `providers/`, `store/`, `utils/`, `internal/`), kebab-case utility/store files, no loose files in large folders.
- **grouping files:** Group a multi-file component or helper-heavy feature in a folder; single-file components stay flat.
- **exports per file:** Export at most two values per file (types exempt). A third signals two concerns or a class; cohesive low-level primitive toolkits may exceed two once trivial wrappers are evicted.
- **splitting files:** Split files holding several concerns.
- **barrel files, index:** No `index` barrels; they hide symbol locations and hurt tree-shaking.
- **public entry points:** Export only public entry points.
- **shared types file:** Shared types go in `types.ts`.
- **import aliases, relative paths:** Imports leaving their folder use an alias (`#name` in `package.json` `imports`, `~/` for `src/`), required once paths hit `../../`.
- **packages, workspace, monorepo:** One package with subpath exports before a workspace.
- **config groups:** Add a config group only when it changes behavior.

### Ownership and single source of truth

- **single owner, duplication:** One source of truth per value, condition, resource (cache, storage, queue), domain state, and fix. Never split one concern across two writers or stores.
- **editing every caller:** If one change touches every caller, fix who owns the value first.
- **which layer to fix:** Fix defects, shared defaults, and missing passthroughs at the lowest layer that serves every caller, never in consumers.
- **producer owns rules, filtering:** Filter and enforce rules where data is produced, not in a consumer's computed.
- **fetch once, triggers:** Fetch, decide, and trigger once.
- **single sync boundary:** Centralize cross-boundary state sync behind one reactive contract, not manual per-component plumbing.
- **classification, word lists:** Derive classifications from data, never regex word lists like `/(Pro|Plus|Lite)$/`.
- **derive, no manual registries:** Never hand-maintain exhaustive lists, selectors, or dependency maps; derive them from source tags or the build graph.
- **dynamic vs static ownership:** Separate static UI from backend- or CMS-owned data early; log missing contracts instead of hardcoding guesses.
- **single authoring paradigm:** Keep one authoring syntax and deterministic override order; reject migrations that create dual definitions.
- **coordinate connected records:** Update an entity's registry, ordering, and cross-links together so nothing stays orphaned.
- **preference vs active context:** Never overload one global preference with the active route's resource identity; split them and handle mismatches explicitly.

### Core, reuse, and abstraction

- **low-level minimal primitives:** Expose the smallest composable primitives and keep heavy internal structures private so callers pay no unnecessary overhead.
- **responsibility over usage:** Keep or cut code by whether it belongs to the module's job, not merely whether current callers invoke it.
- **reuse one flow:** Share one screen or step across multi-step flows and standalone entry; callers control only surrounding chrome and return target.
- **dual opt-in isolation:** Isolate experimental or invasive features behind explicit opt-in (default off) and standalone types so core never depends on them.
- **quantify real cost:** State expected lines, patch surface, bundle share, and maintenance cost measured against real code before adding an adapter, patch, or refactor.
- **avoid viral micro-optimizations:** Reject minor speedups that force viral API changes (such as sync to async) or grow code without measured win.
- **brittle input pipelines:** If a feature needs a brittle custom pipeline to force external inputs to fit, drop the feature.
- **no universalized one-offs:** Scope incident-driven workarounds to their exact cause; never promote one case into a global rule.

### Data flow, state, and invariants

- **explicit flat flow:** Write resolution and priority order as explicit, labeled steps in the owning module, not `spread + reverse` chains or unlabeled loops.
- **whole-object replace:** In override or provider layers, merge top-level slots only and replace nested objects wholesale; no deep merges.
- **facts outlive mutable input:** Track domain events separately from editable buffers so clearing input never erases what happened.
- **parallel arrays, record array:** Replace index-aligned parallel arrays with one array of typed record objects.
- **prototype-safe maps:** Use `Map` or `Object.create(null)` when keying on arbitrary text or external ids, never plain `{}`.
- **transient errors, concurrency:** Distinguish transient failures (network, `429`, `5xx`) from terminal results so queued work retries instead of dropping; cap outbound concurrency.
- **guard clearing, re-entrancy:** Clear in-flight coalescing guards synchronously where the guarded call runs (not `.finally()`); defer non-re-entrant callbacks to a microtask.
- **fail-safe storage upgrades:** Schema/version bumps and quota-full writes must not strand open tabs or replace existing data with an empty view.
- **reconcile silent external state:** Compare cached state to live host state on startup and focus transitions when the environment emits no change events.
- **no lifecycle plumbing:** Nested `onMounted` + `watch`, `isHydrating` branches, or manual `isRunning` locks signal broken state ownership; fix the model.
- **explicit identity over deep equality:** Use caller-provided keys or `:deps` for unbounded subtrees and hot paths. Bounded flat option objects with a value-stability contract may use existing snapshot equality. Avoid mutating caller variables.
- **configurable identifiers, output buffers:** Parameterize consumer-visible injected names via one option; accept reusable caller-owned output objects on per-frame paths.
- **bundle assets, reject flaky deps:** Bundle mandatory runtime assets (fail loudly if missing), and keep unreliable external services or datasets out of core paths.

### Evolution and external boundaries

- **clean-break redesign:** A redesign starts clean: no compatibility shims, legacy names, or broken looks kept.
- **delete replaced workarounds:** When replacing a slow or broken path, delete every workaround layered around the old one in the same change.
- **disable foreign subsystems:** In ports or integrations, disable unneeded optional subsystems at the build/config boundary instead of adding shims or patches.
- **one-way upstream sync:** Keep ports on one dev branch merging from an untouched upstream mirror; pin sources and commit minimal patches, never copied vendor trees.
- **no private internals:** Never read private properties, monkey-patch lifecycle hooks, or inject runtime overrides; use public extension points or own the boundary.
- **contract test first:** For swappable dependencies, define the narrow interface and write its shared behavioral contract test before adding providers.
- **host-scoped config:** Prefer host-scoped runtime/app config for SSR and multi-layer safety; limit global setup singletons to standalone targets lacking them.

### Design and enforcement

- **evaluate internally, not by peers:** Judge architecture by DX, UX, maintenance, coupling, structure, imports, bundle size, and interop — never "other libraries do it."
- **enforce mechanically:** Move recurring rules and invariants into compile-time transforms, linters, schemas, or hooks instead of relying on memory.
- **lint rule canary:** Back every custom lint or static rule with a unit test sharing the scanner that asserts >0 real targets matched and a planted violation fails.
- **litmus-test specs:** Validate system specs by having an independent implementer build one real consumer from the docs alone.
- **metadata, `ext` field, registry:** Two or more known per-item metadata kinds share one `ext` field typed from a registry; one kind stays a plain field.

### Smell -> refactor

| Smell | How to change it |
| --- | --- |
| `isHydrating` / delayed `start()` guarding two screens | Extract pure `core/` + static typed `extensions/`; give each screen its own instance; delete the timing patch |
| Nested `onMounted(() => watch(...))` | Move multi-store assembly into the owning store, or hoist `watch(() => isMounted.value && source.value, ...)` (do not use `if (!isMounted) return`, which drops pre-mount loads) |
| `Map`/`useMemoize` loader with delete-on-catch under a framework async hook | Delete the wrapper store/loader and call the keyed async primitive (`useAsyncData`, Query) directly |
| `hasX(item)` predicate + `xOpen` event on a generic widget | Dissolve the built-in trigger, predicate, and event; let consumers render the whole region via the existing generic slot |
| `while (queue[0]) { await fn(); queue.shift() }` | Trace every callee's `try/catch` for error-to-empty swallowing; separate transient vs terminal outcomes and dequeue only on confirmed save or terminal result |
| Upward import cycle from `_utils/` into `core/` | Push leaf error/data types down into `_utils/`, `export type` re-export upward, pass parsed data in, remove barrel imports, grep for zero upward hits |
| `parent`-chain / `Defaults[]` inject + `spread + reverse` | Merge top-level slots wholesale at `provide()` time into one object; read precedence via labeled `fromA ?? fromB ?? fromC` lines |
| `Object.defineProperty` / external lifecycle monkey-patch | Replace with a public `useX()` setup composable, codemod callers, delete wrapper/generator indirection, and enforce the call via lint |
