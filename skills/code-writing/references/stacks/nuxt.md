# Nuxt

[Vue](./vue.md) rules also apply.

## SSR

- Fix the server path instead of wrapping in `<ClientOnly>`, which hides the SSR bug. Do not wrap SSR-safe composables in `useMounted()`.
- Seed shared state and randomness with `useState`, not `onMounted`. Use `onPrehydrate` for state that must be right before hydration.
- Guard `window`, `document` and `requestAnimationFrame`.
- Animate on client navigation only. No global listener changes attributes of server-rendered elements.
- State read during SSR goes in a cookie, not `localStorage`. A client-only latch is a plain variable, not `useState`, which serialises into the payload.
- Server and client versions of one behaviour change together.
- `<noscript>` fallbacks go once in `nuxt.config.ts`. Inlined scripts need no `useHead`. Non-critical third-party scripts load with `requestIdleCallback`.

## Data

- Call `useAsyncData` or `useFetch` in setup and return it directly. Handlers are pure and return `null`, not `undefined`, which makes the client refetch. Copy the closest existing loader. Use `useNuxtData` before a custom hydration workaround.
- Call `useNuxtApp()` before any `await`. Never call it or `useRuntimeConfig()` at module scope.
- Authenticated fetches run only when authenticated, refresh on the transition, clear on logout, and are not keyed on user id.
- Start independent calls together at page level, since stacking by component depth runs them in series.
- Ask the backend to add a count or flag to an existing response instead of fetching it in `onMounted`.
- Before disabling server fetching or changing a key, read every caller and page that reaches it, including pages opened by URL.

## Config, modules and layers

- Global settings go in `nuxt.config.ts` or `app.config.ts`, on one schema. Module-level state leaks between SSR requests.
- Secrets stay in private `runtimeConfig`. The client reads runtime config, never `process.env`. Public variables use the public prefix and stay out of the secrets group in the env docs. An optional variable stays optional.
- Feature layers `extends` the base explicitly. Check auto-import clashes across every `imports.presets` entry.
- A module's shipped `runtime/` files import from `vue` and `#imports` explicitly: auto-import does not run in `node_modules`.
- Import lazy components from `#imports` with the `Lazy` prefix.
- Capture a sensitive URL parameter in the feature that uses it.
- Typecheck with `nuxt typecheck` after `nuxt prepare`, with a root `tsconfig.json` that references `.nuxt`. Plain `tsc` misses generated types.

## Nitro and navigation

- Cache external API calls, or every reload spends the rate limit.
- Every endpoint has a handler, even a pass-through, or its type loses fields.
- Reject with `createError`.
- `validate` returns a boolean. Redirects go in middleware, inline when for one page. Choose `replace` or `push` by where the user came from.
- Match routes and tabs exactly, and proxied pages from an explicit list. Layout decides layout behaviour, not the URL prefix.
- Keep `NuxtLink` prefetching when trimming preload hints.

## Nuxt checks

```bash
grep -rn '<ClientOnly' <changed-files>        # each needs a reason SSR cannot work
grep -rLE "from ['\"](vue|#imports)['\"]" runtime/   # no explicit imports: check them
```
