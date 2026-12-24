# React Native and Expo

## Components

- Order: imports, types, constants, props, context and store hooks, state, derived values, handlers, effects, early returns, `return`.
- Conditional styles (`isDark ? ... : ...`) and multi-statement handlers go above the `return`. Static style arrays, one-call arrows and a two-way string ternary stay inline.
- Look for a `use<Feature>` hook before adding `useState`.
- The shared screen layout owns safe areas, headers and scrolling.

## Native UI

- Native tabs and scrolling. Every tab has an icon, filled when active.
- With `headerShown: false`, pad the top by `insets.top`.
- `@expo/vector-icons` for both platforms. Avoid `@expo/ui/jetpack-compose` unless the project uses it.
- In navigators that keep screens mounted (`lazy: false`), effects return early when the screen is not active.
- Keep guards for platforms not shipped yet.
- Screen-capture protection only on screens with sensitive fields.
- Sign out of a social SDK once the credential exchange succeeds. Clear the query cache on manual and token-expiry logout, so the next account sees no stale data.
- Ask for OS permissions only from a user action.
- Haptics only for toggles and important actions, never navigation, chips or close buttons, or users stop noticing them.
- Change native settings through config plugins, and keep `android/` and `ios/` untracked, since a clean prebuild erases hand edits.

## Theme and layout

- No colours in `StyleSheet.create`, which cannot follow a theme switch. They come from the theme, above the `return`. Skip `@deprecated` tokens.
- AA contrast in both themes. Help text is body size.
- iOS shadows point down (`shadowOffset.height` above `shadowRadius`), without `elevation`, which casts on all sides on Android. Dark mode uses a hairline border.
- Adjust flex before adding wrappers or fixed widths. Removing a wrapper restores its spacing. Centre text with flex and a spacer.
- Pressables have tight hit bounds, with handle and border colours from theme tokens.

## Jest with Expo

- `jest-expo` preset. Load `.env.local` explicitly in setup.
- One `transformIgnorePatterns` regex holds every ESM exception. Several entries ignore everything.
- `.svg` goes through `transform`, not `moduleNameMapper`.
- Mock globally only native modules with no JS fallback. Render inside the real providers.
- Assert in `waitFor`. Never wrap `render()` in `act`.

## React Native checks

```bash
grep -n 'style={{' <file>                                   # hoist if conditional
sed -n '/StyleSheet.create/,/^})/p' <file> | grep -nE '#[0-9a-fA-F]{3,8}|rgb'   # must be empty
```
