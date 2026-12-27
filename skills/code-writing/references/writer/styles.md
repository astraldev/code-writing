# Styles and layout

Write down the answers that decide something.

## Where a value comes from

1. **How does this project style things?** One system per component, and it is the project's.
2. **Which rule decides this value now?** Change that one. Never win by force.
3. **Is this the third time I write this value?** Then it is a token. Twice is not yet.
4. **What role does the token play?** `surface`, `background`, `border`, `danger`: a role, not a shade. Change the use of a token, never the token, for one screen.
5. **Am I reaching for a value off the scale?** A relative one is fine: `max-h-[calc(100dvh-2rem)]`. About five alike means a variant is missing, or the styling setup is wrong. Fix that, and not the fifth place.

## Themes

1. **Can the component not know about dark mode?** Prefer tokens that change with the theme. Use `dark:` classes when the project does, or when colour schemes change while it runs.

## Space

1. **Is it a list of things in a flex or grid?** Space them with `gap`. A margin is for one element that stands apart.
2. **What moves while this loads, opens or fails?** Reserve its space.
3. **How does it look on a phone?** Write that first, then add for wider screens, in CSS. In a container that can be resized, ask the container and not the screen.
4. **Does it hold with the longest text, in both themes, by keyboard?** Look at it.
