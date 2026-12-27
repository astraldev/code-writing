# HTTP server and data access: for the reviewer

Check the diff against each line that applies.

- **reading input:** Read input through the framework's accessors.
- **outside services, table, switch:** Each service that is not ours is a class behind an interface that says what is done. A table or `switch` of addresses, keys and bodies is a finding.
- **normalising errors:** Normalise an error before logging it.
- **backend failures:** Forward a backend failure as it is: an invented error replaces the real one.
- **health endpoints:** Health endpoints catch their own failures and return status data.
- **caching failures:** Never cache a failure, or a file requested mid-deploy stays missing.
- **cache layer:** Use the project's cache layer, never a second one.
- **cache invalidation:** Invalidate by flag or group, not the whole cache, which costs every caller a cold start.
- **request helpers:** A request helper only calls the endpoint. Callers own caching, params and pagination.
- **custom headers, CORS:** Send a custom header only where needed. Extra ones can fail CORS.
- **telemetry:** Do not await telemetry on the render path.
- **missing backend capability:** When the backend lacks a capability, ask for an endpoint and leave a logger placeholder.
- **persistence:** A frontend server keeps nothing durable.
- **PATCH:** PATCH uses the partial schema.
- **schema library:** Set a library up with a new project's first endpoint.
- **shared shapes:** Shapes used by several routes live in a package the client shares.
- **structured data, parsing prose:** Model structured data in the backend. The client never parses prose.
- **redirect paths, open redirect:** Redirects accept only trimmed relative paths, never a protocol or `//`.
- **file conventions:** Method suffixes (`.get.ts`) and numbered middleware (`0.auth.ts`).
- **CRUD, id parser:** A resource's CRUD ships together with one `[id]` parser.
- **proxy URLs:** Fixed URL segments before variable ones in proxies (`<duration>/<path>?query`).
- **dev-only routes:** Block dev-only routes in production.
- **URL helper, 301, 302:** Use the project's URL helper. 301 is permanent, 302 temporary.
- **`require*`, `verify*`:** `require*` throws, `verify*` returns a result that must be checked.
- **cached credentials:** Hash cached credentials, and cap their TTL at the token's expiry.
- **revoked accounts:** Re-check revocable account state on every request.
- **token claims, `aud`, `iss`:** Validate `aud` and `iss` on third-party tokens.
- **header secrets:** Shared header secrets are built and verified in one module.
- **missing secrets:** Missing security config warns at boot and fails closed.
- **env vars:** Required env vars are required in the schema, since an optional marker hides a missing secret until use.
- **destructive controls:** A destructive control needs its own key.
- **single-row reads, `.returning()`:** Guard single-row reads and `.returning()` writes: read `rows[0]`, throw not-found, since `const [row] =` hides `undefined` and an update that matched nothing returns 200.
- **count and page queries:** Count and page queries share one filter, or totals and rows disagree.
- **pagination, `limit`:** One pagination parser bounds `limit`.
- **schema change:** A schema change updates validators, client types, seeds, admin forms, search fields and caches together.
- **migrations, live database:** Every schema change and seed goes through the migration tool. Never hand-edit a live database or the migrations table.
- **DDL:** DDL that hangs in a transaction gets its own migration.
- **logger scope:** Resolve the logger once at module scope.
- **what to log:** Log once, where the error is handled, with ids and a code from one documented enum.
- **redaction, tokens, emails:** Strip tokens and emails at the logger.
- **existing logs:** Keep existing logs.
- **dev logs:** In dev, log locally and skip remote transport.

## Server checks

```bash
grep -nE 'const \[|verify' <file>             # rows guarded, results checked
grep -nE 'useLogger|getLogger' <file>         # at module scope
```
