# Nuxt

Rules for Nuxt SSR, modules, config, layers and Nitro. The general and
[Vue](./vue.md) rules still apply.

## SSR

- **Fix the server path instead of wrapping in `<ClientOnly>`.** Find what fails on the server (data loading, a highlighter hook) and fix that.
- **Seed shared state on the server with `useState`** instead of `onMounted` guards. Randomness that differs between server and client needs server state.
- **Do not wrap composables that are already SSR-safe** in `useMounted()`.
- **Guard browser-only APIs** (`requestAnimationFrame`, `window`, `document`) so they never run on the server.
- **Set page-wide `<noscript>` fallbacks once in `nuxt.config.ts`,** not with `useHead` on every page.

## Config, modules and layers

- **Global settings go in `nuxt.config.ts` or `app.config.ts`.** Not per component, and not in module-level singletons, which leak between SSR requests.
- **Use one config schema for `runtimeConfig` and `appConfig`.**
- **Secrets go in private `runtimeConfig`,** never in `runtimeConfig.public`.
- **Feature layers `extends` the base layer explicitly.**
- **Check auto-import name clashes across every `imports.presets` entry,** not against one hardcoded library.
- **In a module's shipped `runtime/` files, import from `vue` and `#imports` explicitly.** Nuxt does not auto-import inside `node_modules`, so implicit globals work locally and crash for consumers.
- **Typecheck with `nuxt typecheck`** after `nuxt prepare`, with a root `tsconfig.json` that references `.nuxt`. Plain `tsc` misses Nuxt's generated types.

## Nitro and navigation

- **Cache external API calls in Nitro routes.** Uncached SSR fetches burn third-party rate limits on every reload.
- **Throw on a failed upstream call.** Returning `{}` gets the empty payload cached.
- **Keep `NuxtLink` prefetching** when trimming preload hints for a better first load.

## Nuxt checks

```bash
grep -rn '<ClientOnly' <changed-files>        # each new one needs a reason SSR cannot work
grep -rLE "from ['\"](vue|#imports)['\"]" runtime/   # runtime files that import nothing explicitly: check them
```

Run the project's `nuxt typecheck` script, not standalone `tsc`.
