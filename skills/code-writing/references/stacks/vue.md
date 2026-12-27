# Vue

Write down the answers that decide something. [`components.md`](../components.md) and [`state.md`](../state.md) hold the questions that are not about Vue.

## First

1. **How does this project already do it?** Its folders, styling, imports and file order win over everything here. The rest decides only what the project has not.

## File order

When the project has no order of its own. These are places, not comments to write:

```text
script    imports
          props and emits
          state
          functions that use the state
          composable calls
          composable calls that use the state
          other functions
          watchers
          lifecycle hooks, and composables that act like them
          SEO
template
style
i18n
```

Use the newest API the installed Vue has.

## Where files go

1. **Is this a block, a shared piece or a feature?** In a new project: `app/ui/` (or `app/components/ui/`), `app/components/`, and `app/features/<name>/`.
2. **Would someone changing this feature find all of it in one folder?** Its components, stores, composables and core live together. A feature split between `components/` and its own folder is in two places.

## Passing things in

1. **What does the caller vary?** Try them in this order:
   - **Slot:** anything they see. Plain text can be both: a `title` prop for the common case, inside a `title` slot for the rest, `<slot name="title">{{ title }}</slot>`.
   - **Event:** anything they do about it. The component says what happened and decides nothing. Emit, do not take a callback prop.
   - **Prop:** what is left, a value the component itself needs in order to work.
2. **Could this name clash with the framework's?** Never declare a prop called `class`, `style` or `key`. Name the region: `contentClass`, `buttonClass`, default `''`, merged with `cn()` in a computed.
3. **Is it a setting that affects every component?** Then the component reads it itself, as with reduced motion. A prop would make every caller repeat it.
4. **Where do native attributes land?** On the real element, with `inheritAttrs: false` and `v-bind="$attrs"`, not on a prop such as `ariaLabelledBy`.

## Template

1. **Can I read it as markup?** One simple ternary is fine: `isOpen ? 'a' : 'b'`. A nested one, or logic, never is.
2. **If the template needs logic, what is wrong in the script?** Usually the data has the wrong shape. Give it the shape the template reads, in a computed.
3. **Does this leave with an animation?** Keep it mounted and toggle a `visible` prop, since `v-if` ends the leave transition.

## Provide and inject

1. **Is there a component between the two that would only pass it on?** Without one, use a prop.
2. **Does the parent have to reach whatever is placed in its slot?** That is what inject is for: a draggable container and the items inside it.
3. **Who changes the value?** Only the provider. It provides a function for changes, and its key is a `Symbol` in its own file.

## Watchers

1. **Can the value be computed?** Then no watcher. One that copies state into other state creates the race that a computed does not have.
2. **What is outside Vue here?** A watcher keeps something Vue does not own in step with its inputs: an animation, a canvas, focus, a request, storage. Name that thing.
3. **Could the code that makes the change do this itself?** Then call it there.
4. **What happens to the last run when the next one starts?** Update it, or clean it up. Watch explicit sources, start once the element exists, and clean up with the scope.

## Styling

1. **Which system does this project use?** Follow it: BEM with scoped styles, or Tailwind with no new stylesheets.
2. **Does a component have variants?** `cva`, or the project's `<tailwind>` block if the plugin is installed. Do not add the plugin for a few components.
3. **Is it one class of difference?** Leave it in the markup.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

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
