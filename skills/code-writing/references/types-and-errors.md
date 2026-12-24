# Types and errors

## Strict types

- Fix a type at its source, trying a generic parameter first. Add an augmentation only after `tsc` reports the error it fixes. A cast is allowed only right after runtime validation of `unknown`, or around a documented bug in a library's types, with a one-line reason.
- Hand back with zero type errors. No ambient shims (`shims-vue.d.ts`), which erase every component's prop types.
- Annotate exported objects, or use the project's typed factory. `satisfies` only when annotating would lose literal keys, `as const` last and never on computed values (`Record<Key, Value>` instead), where it adds `readonly` but no narrowing.
- Install the vendor's type package. Do not hand-write third-party types, which drift from the real shape.
- Narrow with a guard, not an intersection, which hides the real shape. Type partial fixtures with `Pick<RealType, ...>`.
- Write no type inference already gives. A request helper infers its response from the endpoint.
- Derive initial state from the options list (`ref<string>(options[0])`).
- `readonly` only where mutation would cause a bug, `export` only if imported, `?` only if it can be missing.
- Keep units uniform across a table.

## Public API types

- An option the chosen mode ignores is a type error, not a silent no-op. Two booleans that conflict become one union.
- Extension types go through one indexed interface. Runtime and app config share one type.
- Pass a preset as a value, not a registry name.
- Type a prop as a union or object, not a string to parse: `{ base, sm }`, not `"fullscreen,sm:dynamic"`.
- Return `undefined` for missing data, not a sentinel, so callers narrow with one check. Return `Promise<void>` when the caller holds the instance.
- One type per domain entity, with no field nobody reads. Share only what the other side needs.
- Do not widen a shared type for one use. Use an existing field or a sibling type.
- Hide experimental options until the caller opts in.
- Keep wrapper options apart from the wrapped library's.
- Pass the direction to callbacks, or offer `{ forward, backward }`.
- Keep internal state off returned objects.
- Queue calls made before mount if callers may call during setup, or each of them writes `?.()`. Defer auto-start to a microtask when builder calls are chained after creation.

## Errors and bounds

- Fail loudly on missing or invalid required input, unsupported input and options that conflict. No degraded or made-up default (it ships a broken install that looks fine), and no `.find()` that ignores duplicates.
- Wrap only the line that can throw. Put the `catch` on that step, log and continue, or rethrow, never both. No `finally` followed by `catch`. Handle errors the same way across siblings.
- Handle a rejection where the caller can react to it. Confirm cleanup resets what this path changed.
- No guards or `catch` for states that cannot happen, nobody observed, or the platform already blocks (`:disabled`). If only a server or setup fault reaches a branch, log and move on.
- Decide when state clears before adding it. Clear a transient token after the call succeeds so a failed attempt can retry, an error when its input changes, and reset status to its default on failure.
- Error codes are one const object with a JSDoc line per code.
- Cap every unbounded input: numbers, `limit`, string length before a scan (malformed input can make it quadratic).
- Validate everything before writing anything, so a failure leaves no partial state. Sum items that share a budget before checking it, or each passes alone.

## Warnings

- In production, warn once and keep running on minor misuse. In development, warn on silent traps (mutated options, null targets, per-frame rebuilds).
- Name the exact symbol and config path, and link the docs where the terminal allows.
- Use the project's logger, at error level in production and debug in development.
