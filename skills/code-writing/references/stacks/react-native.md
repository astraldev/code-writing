# React Native and Expo

Rules for React Native screens, theming, native UI, haptics and Jest with Expo.
The general rules still apply.

## Component order

Keep this order inside a component: imports, types, constants, props,
context and store hooks, local state, derived values, handlers, effects,
early returns, `return`. No section banners (`// Handlers`).

## JSX

- **Move logic above the `return`.** Ternaries, conditional strings, `isDark ? ... : ...` branches, and handlers with more than one statement leave the JSX.
- **Leave simple things inline.** A static style array (`[styles.card, { color }]`) and a one-call arrow (`() => setOpen(false)`) stay in the JSX, so the reader does not jump around for flat values.
- **Look for an existing `use<Feature>` hook before adding `useState`.** Forms, validation, pagination and selection usually have one.
- **Let the shared screen layout own safe areas, headers and scrolling.** A screen passes a title and children.

## Native UI

- **Use native tabs and native scrolling** instead of custom scroll-hide listeners.
- **Active tab icons are filled, and every tab has an icon.**
- **On screens with `headerShown: false`, pad the top by `insets.top`** so content clears the status bar.
- **Avoid `@expo/ui/jetpack-compose`** unless the project uses it. Its host boundaries and `<Text>` handling cause runtime errors.
- **Use `@expo/vector-icons` when targeting both platforms.** SF Symbols are iOS-only.
- **Guard effects in navigators that keep screens mounted** (`lazy: false`). Each mounted screen runs the shared effect. Return early when the screen is not the active one.
- **Keep guards for platforms not shipped yet.**
- **Ask for OS permissions only from a direct user action,** never on mount.
- **Use haptics only for state toggles and important actions.** Not for navigation cards, chips, close buttons or back taps.

## Theme and layout

- **Check `@deprecated` in the token module before using a token.** Leave existing uses in untouched files alone.
- **Keep colours out of `StyleSheet.create`.** A static stylesheet cannot follow a light or dark switch. Layout goes in the stylesheet, colours come from the theme above the `return`.
- **Check WCAG AA contrast in both themes.** Help text stays at body size.
- **iOS shadows point down** (`shadowOffset.height` greater than `shadowRadius`). Do not use `elevation` for them, since Android casts it on all sides. In dark mode use a hairline border instead.
- **Adjust flex and alignment before adding wrapper views or fixed widths.** When you remove a wrapper, restore the centring or spacing it provided. Read the full computed style before swapping a tag.

## Jest with Expo

- **Use the `jest-expo` preset,** not `react-native`.
- **Load `.env.local` explicitly in Jest setup.** Jest does not read it the way Metro does.
- **Put all ESM package exceptions in one `transformIgnorePatterns` regex.** Several entries combine so that everything is ignored.
- **Transform `.svg` imports with `transform`,** not `moduleNameMapper`, which returns an object instead of a component.
- **Mock globally only native modules with no JS fallback** (async storage, keychain, native SDKs). Utilities, loggers, hooks, routers and auth run for real so startup bugs fail tests.
- **Wrap assertions in `waitFor`.** Never wrap `render()` in `act`, which throws unmounted-root errors.
- **Render screens inside the real providers.**

## React Native checks

```bash
grep -n 'style={{' <file>                                   # inline style objects: hoist if conditional
sed -n '/StyleSheet.create/,/^})/p' <file> | grep -nE '#[0-9a-fA-F]{3,8}|rgb'   # must be empty
grep -nE '// *(Handlers|Derived|Styles|Effects|State)' <file>                    # banners: must be empty
```
