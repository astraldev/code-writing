# Vue

Rules for Vue single-file components, templates, props, slots, reactivity and
composables. The general rules still apply.

## File order

Start new components with `<script setup lang="ts">`, or match the block order
of the file you are editing. Inside the script, keep this order:

1. imports
2. `defineOptions`
3. module-scope constants and style maps
4. exported prop types
5. `defineEmits`, then `defineProps` (with `withDefaults`)
6. `toRefs(props)` directly after the props, with nothing between them
7. composables, local refs, computeds, handlers, watchers, `defineExpose`, lifecycle hooks

- **Put a new declaration next to its peers.** Refs with refs, handlers with handlers.
- **No section banners** (`// 1. Refs`).
- **Delete `shims-vue.d.ts`.** It erases every component's prop types. Vue's language tools type `.vue` imports.
- **When setting `defineOptions({ name })` for recursive rendering, add a one-line reason** so nobody removes it as redundant.

## Templates

- **Templates hold markup and bindings only.** Move into `<script setup>`:
  - ternaries, inside `{{ }}` or in a binding
  - `import.meta` checks (they fail template compilation)
  - multi-line config objects
  - handlers longer than one call
- **No inline class arrays, class objects or `:style` objects.** Bind a named computed instead.
- **No banner comments in templates** (`<!-- Header -->`).
- **Use `v-once` for HTML that JavaScript manages,** rather than making callers pass placeholder elements.

## Styling

`<tailwind lang="yaml">` below is a custom SFC block from the `vue-tailwind-block` plugin. It only exists in projects that install it.

Follow the project's styling system. Do not mix two.

- **BEM projects:** scoped `<style>` with BEM blocks (`&__element`, `&--modifier`, `:deep()` for slotted content).
- **Tailwind projects:** merge caller classes with `cn()` in a computed. Put fixed class lists in a module-scope style map (`as const`, keyed with `keyof typeof`), with paired `dark:` classes.
- **Tailwind projects using `<tailwind lang="yaml">` blocks:** under six classes stay inline in `class="..."`. Six or more, or a variant set, go in the YAML block. Never store class strings in TypeScript constants. Do not add a separate `dark:` group whose entries already repeat `dark:`.
- **Keyframes, `@property` and `clip-path` go in scoped styles,** whatever the system. When targeting Shadow DOM, hoist `@property` rules to a shared stylesheet, since `@property` does not work inside a shadow root.

## Props, attributes and slots

- **Use `withDefaults(defineProps<Props>(), { ... })`.** Default optional objects and arrays to `undefined` or a factory (`() => ({})`). In Tailwind projects, `*Class` props default to `""`.
- **Use emitted events, not callback props.** `@select`, not an `onSelect` prop.
- **Forward native attributes with `$attrs`.** Set `defineOptions({ inheritAttrs: false })` and bind `$attrs` to the real target element. Do not invent pass-through props like `ariaLabelledBy`.
- **Use the project's v-model helper** (`defineModel`, a sync helper, or `update:<name>`). Leave working bindings alone unless asked.
- **An empty slot the caller passed means "render nothing".** `<template #leading />` must not fall back to default content. Collapse the empty wrapper with CSS `:empty`, not slot inspection in JavaScript.
- **Guard optional slots** with `v-if="$slots.default"`, and expose useful state through scoped slots.

## Reactivity

- **Use plain variables for state the template never reads.** `ref` and `computed` add tracking for nothing.
- **Never read or write refs inside a per-frame callback.** Tracking on every frame causes jitter.
- **Hold external mutable instances in `shallowRef`,** with a version counter that computeds depend on. Do not switch an existing deep `ref` to `shallowRef` when callers read nested fields.
- **Pass getters (`() => value`) to composables that call `toValue()`,** instead of wrapping in `computed`.
- **Give `watch` explicit sources,** compare structurally while ignoring callback fields (`onComplete`), and move long callbacks into named functions. This prevents rebuild loops.
- **Top-level `await` in `<script setup>` keeps the component instance.** Vue's `withAsyncContext` restores it, so `getCurrentInstance()` still works after the `await`.

## Composables

- **Fix a broken composable call instead of bypassing the composable** with a raw library call.
- **Name composables `use<Entity>`, singular.**
- **Use `useId()` for ARIA ids.**
- **Use VueUse** (`useEventListener`, `useIntervalFn`, `useMouseInElement`) instead of wiring listeners and timers by hand. It cleans up with the scope.
- **Use a composable in `setup` instead of patching `mixins`.**
- **Guard `inject()` with `hasInjectionContext()`.** Use `Symbol.for(...)` keys when the provider and consumer may be in different bundles.
- **Keep `app.provide` helpers Vue-only.** In Nuxt, configuration goes through Nuxt config.

## Vue checks

Run on each changed `.vue` file:

```bash
grep -nE ':class="[[{]' <file>        # inline class arrays or objects
grep -n ':style="' <file>               # inline style objects
grep -n 'import\.meta' <file>           # must not be in <template>
grep -n '<!--' <file>                   # template comments: delete banners
sed -n '/<template>/,/<\/template>/p' <file> | sed 's/?\.//g; s/??//g' | grep -nE '\? [^:]+ :'   # ternaries in the template
```

In projects with `<tailwind lang="yaml">` blocks, also check: elements with under six classes are inline, elements with six or more are in the block, and no TypeScript constant holds a class string.
