# Vue

## File order

`<script setup lang="ts">` first in new components, else match the file. Inside: imports, `defineOptions`, module constants and style maps, exported prop types, `defineEmits`, `defineProps`, `toRefs(props)` directly after, then composables, refs, computeds, handlers, watchers, `defineExpose`, lifecycle hooks. In Nuxt, `useSeoMeta` goes last.

- Put a declaration next to its peers, and a ref next to its computed. Bind composable results to named constants.
- `defineOptions({ name })` for recursion gets a one-line reason.

## Templates

- Markup and bindings only. Ternaries, `import.meta` checks (they fail to compile), inline class or style arrays and objects, config objects and handlers longer than one call go in the script.
- Keep animated content mounted and toggle a `visible` prop. `v-if` kills the leave transition. Start from a typed empty stub, not `null`.
- `createReusableTemplate` for markup repeated in one component only.
- Bind `data-*` to `cond || undefined`, so `[data-x]` selectors work.
- `v-once` for HTML that JavaScript manages.
- Render `<img>` only when its source exists.
- Keep inline components flush with punctuation, through the formatter's inline-element list if needed.
- Developer-authored HTML uses the trusted path. Sanitise only user content, and do not loosen the sanitiser for one consumer, since it ships to every client.

## Styling

- BEM projects: scoped `<style>`. Reach child markup with the child's selector inside `:deep()`: `:deep(.heading h1)`.
- Tailwind projects: utilities, no new stylesheets. Merge caller classes with `cn()` in a computed. Follow how siblings hold styles: a module-scope style map (`as const`, `keyof typeof` keys, paired `dark:` classes), or the block below.
- Projects with the `vue-tailwind-block` plugin: under six classes stay inline. Six or more, or a variant set, go in `<tailwind lang="yaml">`. A variant that differs by one class and layout classes stay in markup. No class strings in TypeScript, and no `dark:` group that repeats `dark:`.
- Keyframes, `@property` and `clip-path` go in scoped styles. For Shadow DOM, hoist `@property` to a shared stylesheet.

## Props, events and slots

- `withDefaults(defineProps<Props>(), {...})`, objects from a factory or `undefined`, `*Class` props `""`. Read props through the object. Destructure only a discriminated union `withDefaults` breaks, with explicit `= undefined`.
- Emit events, not callback props. A component that can import the shared composable calls it directly. An event bus is only for features with no import relationship.
- Forward native attributes with `inheritAttrs: false` and `$attrs` on the real target, not props like `ariaLabelledBy`.
- Use the project's v-model helper (`defineModel`, a sync helper). Leave working bindings alone.
- An empty slot the caller passed renders nothing. Collapse it with `:empty`, not slot inspection. Guard optional slots with `v-if="$slots.default"`, and expose useful state through scoped slots.

## Reactivity

- One source per piece of state. Merge extra data into it instead of a parallel computed with its own dedupe.
- Read the loaded store first, fetch only what is missing, and write fresh data back to the shared cache.
- Plain variables for state the template never reads, since tracking it buys nothing. Loop over the static source when no reactivity is needed.
- `shallowRef` for booleans and external mutable instances (with a version counter), `ref` for strings and objects (mutating an object in `shallowRef` updates nothing). Do not convert a `ref` whose nested fields are read.
- `useTemplateRef` for template refs.
- No refs in per-frame callbacks, where tracking causes jitter. Debounce writes from hot events.
- A watcher is a last resort: use a computed, a call where the change happens, or VueUse. Give explicit sources, compare structurally while ignoring callback fields, never `watchEffect` on params with callbacks (it loops), and stop one-time watchers.
- Pass getters to composables that call `toValue()`.
- `getCurrentInstance()` still works after a top-level `await` in `<script setup>`.

## Composables

- `use<Entity>`, singular. Return state and intent-level actions (`loadNextPage`), with wiring inside. Rules come from the caller.
- Fix a broken composable call instead of bypassing it.
- Split fetching, derivation, rendering and actions. Keep a feature's actions and their state in one place. Apply search at the render site.
- One-page work stays in the page, startup wiring in a plugin, and unpersisted state in a composable, not a store.
- Use VueUse, `ufo` and `scule`, not hand-written listeners, timers or URL parsers. `useId()` for ARIA ids. No `mixins`.
- Initialise an SDK once, never in a click handler. Remove only your own handler.
- Do per-item work once in the parent that has the list.
- Pass values instead of injecting a provider, unless panels rendered by another page must follow the same behaviour. Guard `inject()` with `hasInjectionContext()`, and use `Symbol.for(...)` keys across bundles. Keep `app.provide` helpers Vue-only: Nuxt is configured through Nuxt config.

## Animation

- Use the project's transition and transition-group components before writing your own, with no wrapper added for hooks. Enter and leave move together with a short non-linear ease.
- A feature's animation definitions sit in their own file beside it.

## i18n

- A feature's keys share one ancestor key, since flat keys collide, grouped by role (columns, states, labels), without over-nesting. With per-module locale files, a feature with many strings gets its own.
- Write full literal keys, never built from a variable, so they can be searched, and call `t()` where text renders. Data modules return keys. Fold fragments like "(optional)" into the string.
- Prefer `useI18n({ useScope: "parent" })` to an `<i18n>` block in children. If it fails, find out why before passing `t`.

## Vue checks

```bash
grep -nE ':class="[[{]|:style="|import\.meta|<!--' <file>   # in <template>: no inline arrays or objects, import.meta or banners. A named :style binding is fine
sed -n '/<template>/,/<\/template>/p' <file> | sed 's/?\.//g; s/??//g' | grep -nE '\? [^:]+ :'   # template ternaries
```
