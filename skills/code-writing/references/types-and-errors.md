# Types and errors

Rules for TypeScript, public API types, error handling, input bounds and
warnings.

## Strict types

- **No `any` and no `as` casts.** `as const` is not a cast and is fine. Fix the type at its source. The only exceptions: narrowing `unknown` right after runtime validation, or working around a documented bug in a library's types. Name the reason in a one-line comment.
- **Hand back with zero type errors.** Fix every "possibly undefined" error. Never silence errors with an ambient shim such as `shims-vue.d.ts`.
- **Annotate exported objects at the declaration.** `export const fade: TransitionStyle = { ... }`, or a typed factory function the project provides. Not a trailing `satisfies` and not a cast on each element.
- **Type a partial fixture with `Pick<RealType, ...>`.** A hand-written partial interface drifts from the real type.
- **Let library generics infer from typed inputs** instead of passing type arguments by hand.
- **Do not use `as const` on objects holding computed values.** Type them as `Record<Key, Value>`. Keep units uniform so entries can be added together.
- **Derive initial state from the options list.** `ref<string>(options[0])`, not the first literal repeated and not a tuple assertion.
- **Every modifier earns its place.** `readonly` only where a mutation would cause a bug. `export` only for symbols something imports. `?` only for fields that can be missing.

## Public API types

- **Make mode flags narrow the allowed options at compile time.** Use generics so an option that the chosen mode ignores is a type error, not a silent no-op.
- **Expose extension types through one indexed interface,** and delete duplicate aliases once two shapes become the same.
- **Share one config type across runtime and app config.**
- **Pass a preset as a value, not a string name looked up in a registry,** when callers use one preset at a time.
- **Hide experimental options until the caller opts in.** Callers who did not opt in should not see them in autocomplete or download their code.
- **Keep wrapper options apart from the wrapped library's options.** Wrapper flags sit at the top level. Two booleans that conflict become one union.
- **Return `Promise<void>` when the caller already holds the instance.** Returning the instance as `T | undefined` forces optional chaining for nothing.
- **Make direction explicit in callback APIs.** Pass the direction, or offer `{ forward, backward }` hooks, instead of making every caller write the same guard.
- **Keep internal state off the returned object.** Tracking structures and stale duplicate fields are not API.
- **Queue calls made before mount** when callers are expected to call methods during setup. Otherwise every caller writes `?.()`.

## Errors and bounds

- **Fail loudly on missing or invalid required input.** A missing asset, config or hook throws with a clear message. Do not fall back to a degraded default, and do not `.find()` the first match while ignoring duplicates.
- **Reject options that cannot be combined.** One flag must not silently override another.
- **Wrap only the line that can throw in `try`.**
- **Handle errors the same way across sibling helpers.**
- **Check error-path cleanup instead of copying a catch block.** Confirm the headers or state it resets are the ones this path changed.
- **Do not write `catch` blocks or stubs for states that cannot happen.**
- **Log an error or rethrow it, not both.**
- **Cap every unbounded input.** Numeric settings have a maximum. Pagination `limit` has a maximum.
- **Validate everything before writing anything.** A batch that fails half-way must leave no partial state.
- **Group items that share a budget before checking the budget.** Two cart lines for the same stock item must be summed, or each passes the check alone.
- **Defer auto-start to a microtask when the API chains builder calls after creation.** Otherwise playback starts on an empty instance before the chained steps register.

## Warnings

- **In production, warn once and keep running on minor misuse.** Do not crash an app over a usage mistake.
- **In development, warn on silent traps.** Mutated options, a null target, a reactive source rebuilding every frame.
- **Make warnings specific.** Name the exact symbol and config path, and link to the docs where the terminal supports links.
- **Use the project's logger.** Keep existing logs that are there on purpose.
