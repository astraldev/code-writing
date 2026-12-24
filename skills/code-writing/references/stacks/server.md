# HTTP server and data access

## Handlers

- Parse, guard, delegate, return. Queries, outbound calls and permission checks live in domain modules. Read input through the framework's accessors.
- Read two or three sibling routes and match their response shape. Success, failure and no-op share one contract: every key is on both or neither.
- Throw through the project's error helper with a machine-readable code. Normalise an error before logging it. Forward a backend failure as it is: an invented error replaces the real one.
- Health endpoints catch their own failures and return status data.
- Never cache a failure, or a file requested mid-deploy stays missing. A failed upstream call throws, it does not return `{}`.
- Use the project's cache layer, never a second one. Invalidate by flag or group, not the whole cache, which costs every caller a cold start.
- A request helper only calls the endpoint. Callers own caching, params and pagination.
- Send a custom header only where needed. Extra ones can fail CORS.
- The server decides values it owns (app version), never the request body.
- Do not await telemetry on the render path.
- When the backend lacks a capability, ask for an endpoint and leave a logger placeholder. A frontend server keeps nothing durable.
- Plain functions, with a class only where state and an invariant belong together. A storage module is one factory returning its operations.

## Validation

- Validate body and query at the boundary with the project's schema library. PATCH uses the partial schema. Set a library up with a new project's first endpoint.
- Shapes used by several routes live in a package the client shares.
- Model structured data in the backend. The client never parses prose.
- Redirects accept only trimmed relative paths, never a protocol or `//`.

## Routes and middleware

- Method suffixes (`.get.ts`) and numbered middleware (`0.auth.ts`). A resource's CRUD ships together with one `[id]` parser.
- Fixed URL segments before variable ones in proxies (`<duration>/<path>?query`).
- Protect a prefix in the same change as its first route. Read the middleware, never assume. Block dev-only routes in production.
- Use the project's URL helper. 301 is permanent, 302 temporary.
- `require*` throws, `verify*` returns a result that must be checked.

## Auth and secrets

- Hash cached credentials, and cap their TTL at the token's expiry. Re-check revocable account state on every request.
- Validate `aud` and `iss` on third-party tokens.
- Shared header secrets are built and verified in one module.
- Missing security config warns at boot and fails closed. Required env vars are required in the schema, since an optional marker hides a missing secret until use. A destructive control needs its own key.

## Queries and schema

- Guard single-row reads and `.returning()` writes: read `rows[0]`, throw not-found, since `const [row] =` hides `undefined` and an update that matched nothing returns 200.
- Count and page queries share one filter, or totals and rows disagree. One pagination parser bounds `limit`.
- Only best-effort side effects (audit logs, analytics) may swallow errors.
- A schema change updates validators, client types, seeds, admin forms, search fields and caches together.
- Every schema change and seed goes through the migration tool. Never hand-edit a live database or the migrations table. DDL that hangs in a transaction gets its own migration.

## Logging

- Resolve the logger once at module scope. Log once, where the error is handled, with ids and a code from one documented enum.
- Strip tokens and emails at the logger. Keep existing logs.
- In dev, log locally and skip remote transport.

## Server checks

```bash
grep -nE 'const \[|verify' <file>             # rows guarded, results checked
grep -nE 'useLogger|getLogger' <file>         # at module scope
```
