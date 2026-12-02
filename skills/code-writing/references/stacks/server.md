# HTTP server and data access

Rules for route handlers, response contracts, validation, auth middleware,
queries, migrations and logging. The general rules still apply.

## Handlers

- **A handler parses, guards, delegates and returns.** Queries, outbound calls and permission checks live in domain modules.
- **Read input through the framework's accessors,** not raw request internals.
- **Read two or three sibling routes before writing a new one,** and match their response shape exactly.
- **Use one response contract for success, failure and no-op.** Never add a second wrapper shape. Diff a success payload against a failure payload: every key (`data`, `message`, `code`) is either on both or on neither.
- **Throw through the project's error helper with a machine-readable code.** Normalise an error before logging it.
- **Health and status endpoints catch their own failures** and return status data (`{ database: "disconnected" }`).

## Validation

- **Validate body and query at the boundary,** before any lookup or write.
- **Use the project's schema library.** In a new project, set one up with the first endpoint.
- **Validate PATCH bodies against a partial schema.**
- **Put shapes used by several routes in a package the client shares.**
- **Model structured data in the backend.** The client should not parse prose or map display strings to data.

## Routes and middleware

- **Follow the file conventions.** Method suffixes (`.get.ts`, `.post.ts`), import aliases instead of `../` chains, and numeric prefixes on ordered middleware (`0.auth.ts`).
- **Ship a resource's full CRUD set together,** with one shared `[id]` parser.
- **Put fixed segments before variable ones in proxy URLs** (`<duration>/<path>?query`), so endpoints are easy to find in network tools.
- **Protect a route prefix with middleware in the same change as the first route under it.** Never assume a route is protected from its path. Read the middleware.
- **Block dev-only routes in production** explicitly.
- **Do not mix guard styles.** `require*` throws. `verify*` returns a result. Grep every `verify*` call to confirm its result is checked.

## Auth and secrets

- **Hash cached credentials,** and cap the cache TTL at the token's expiry.
- **Re-check revocable account state on every request.**
- **Validate `aud` and `iss` on third-party tokens.**
- **Build and verify shared header secrets in one shared module.**
- **Missing security config warns at boot and fails closed at use.**

## Queries

- **Guard single-row reads.** `const [row] = ...` without a check returns `undefined` as if it were a row. Read `rows[0]`, and throw not-found when it is missing.
- **Guard `.returning()` writes the same way,** so an update that matched nothing does not return 200.
- **Count and page queries share one filter expression.** Build optional filters as `undefined` into one `where`.
- **Bound `limit` in one shared pagination parser.**
- **Only best-effort side effects get a swallowing `try/catch`.** Audit logs and analytics may fail quietly. The main write must not.

## Schema changes

- **Update everything a schema change touches in the same change.** Validators, shared client types, seeds, admin forms, search fields and caches.
- **Run every schema change and seed through the migration tool.** Never hand-edit a live database or the migrations table.
- **Split DDL that hangs inside a transaction** into its own migration.

## Logging

- **Resolve the logger once at module scope,** not per request.
- **Log once, where the error is handled,** with the ids needed to trace it.
- **Keep existing logs.**

## Server checks

```bash
grep -n 'const \[' <file>      # each destructured row is guarded before use
grep -n 'verify' <file>        # each verify* result is checked
grep -n 'useLogger\|getLogger' <file>   # resolved at module scope, not in the handler
```
