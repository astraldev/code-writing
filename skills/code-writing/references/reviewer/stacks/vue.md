# Vue: for the reviewer

Check the diff against each line that applies.

- **`withDefaults`, props:** `withDefaults(defineProps<Props>(), {...})` with an exported type. Read props through the object. Destructure only a discriminated union that `withDefaults` breaks.
- **`shallowRef`, `ref`:** `shallowRef` for booleans and outside instances, `ref` for objects you mutate. Plain variables for what the template never reads, and in per-frame callbacks.
- **open and close, `defineExpose`:** Expose open, close and toggle through slot props, not `defineExpose`.
- **slots, `$slots`:** Guard an optional slot with `v-if="$slots.name"`. A slot passed empty collapses with `:empty`.
- **composable API:** `use<Entity>`, singular. Return state and actions named for intent (`loadNextPage`). Rules come from the caller. Fix a broken composable, do not go round it.
- **VueUse, listeners, timers:** Prefer it to hand-written listeners and timers. Remove only your own handler.
- **`watchEffect`:** Never on params that hold callbacks: it loops.
- **`hasInjectionContext`, `Symbol.for`:** In a library, guard `inject()` with `hasInjectionContext()`, and use `Symbol.for(...)` across bundles.
- **splitting composables:** Split fetching, derivation, rendering and actions. A feature's actions stay with their state.
- **event bus:** Only between features that do not import each other.
- **`createReusableTemplate`:** For markup repeated inside one component only.
- **`v-html`, sanitising:** Sanitise user content, and do not loosen the sanitiser for one consumer.
- **`:deep()`, keyframes, `@property`:** Reach child markup inside `:deep(.heading h1)`. Keyframes, `@property` and `clip-path` go in scoped styles, and for Shadow DOM `@property` goes in a shared stylesheet.
- **inline components, punctuation:** Keep an inline component flush with the punctuation after it.
- **transitions:** Use the project's transition components first. Enter and leave move together with a short, non-linear ease, defined in a file beside the feature.
- **i18n keys:** Full literal keys under one ancestor per feature, never built from a variable. Call `t()` where text renders, and fold fragments such as "(optional)" into the string. With per-module locale files, a feature with many strings gets its own. Prefer `useI18n({ useScope: "parent" })` to an `<i18n>` block in children.

## Vue checks

```bash
grep -nE ':class="[[{]|:style="|import\.meta|<!--' <file>   # in <template>: no arrays, objects or import.meta. A named :style binding is fine
sed -n '/<template>/,/<\/template>/p' <file> | sed 's/?\.//g; s/??//g' | grep -nE '\?[^:"]*:[^"]*\?|\?[^:"]*\?'   # nested ternaries
```
