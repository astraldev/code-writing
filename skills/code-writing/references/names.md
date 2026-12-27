# Names

Code reads like a story. Read the line aloud at the place it is used: if you have to open the definition to follow it, the name is wrong.

Write down the answers that decide something.

## Any name

1. **What does the story say here?** `if (isArticleInAnotherLanguage)` tells it. `if (isOther)` does not. A longer name that is clear beats a short one that needs the file around it.
2. **Would it still be true for a second user of it?** Never name a general thing after its first caller.
3. **Is there already a word for this in the project?** Use that word, spelled the same, everywhere.

## Yes or no

1. **Which verb makes the sentence true?** Any that reads well with what surrounds it: something `is`, `has`, `can`, `needs`, `shows` or `takes`. `if (needsApproval)`, `if (hasSubscription)`.

## Functions

1. **What does it do to get its answer?** The first word says so:

| Word | Promise |
| --- | --- |
| `find` | Looks through things. There may be none. |
| `get` | Gives what is there, at no cost. |
| `read` | Takes a value out of something else: storage, an address, an element. |
| `load`, `fetch` | Goes somewhere for it. It takes time and can fail. |
| `require` | Gives it, or throws. |
| `resolve` | Several sources could decide. This settles which. |
| `normalize` | Many shapes in, one shape out. |
| `parse` | Text or unknown data in, checked data out. |
| `format` | Data in, text for a person or a key out. |
| `to` | The same thing in another form. |
| `create` | A new one each time. |
| `pick`, `open`, `show`, `save` | What the person did, or what the screen now does. |

2. **Does the body keep that promise?** A `get` that calls the network is a `fetch`.

## Constants

1. **Do several files need it?** It goes in the project's config.
2. **Does only this file need it?** One object named for what it sets, `uploadConfig` or `searchConfig`, near the top. Upper case only where the project already uses it.
3. **Is it used once, and clear where it is?** Leave it there.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **vague names, metaphors:** No vague names (`data`, `current`, `key`), metaphors (`refreshTtl`, not `heartbeat`) or overstatement.
- **units in names:** Units in durations, sizes and thresholds (`durationMs`).
- **queries, handles:** Mark queries and handles (`newStoriesQuery`).
- **domain prefix:** Leave the enclosing domain out.
- **component names, plurals:** Components are singular nouns for what they are (`appearance-panel`), not plurals, layout words (`appearance-rows`) or vendor jargon. Routes are exempt. Flag existing plurals.
- **paired names:** Pairs are symmetrical (`on`/`off`).
- **event names:** Finished events are past tense with no prefix (`selected`), requests are commands (`refresh`).
- **hook names:** Hooks say when they run (`onBeforePaint`).
- **`build` functions:** `build` is for assembling a model from many parts.
- **semantic token names:** Semantic tokens (`--color-danger`) over scale steps (`--red-9`).
- **aliasing values:** Do not alias a value to rename it.
- **configurable names:** Read user-configurable names from config.
- **renaming:** Rename in its own change, not a bug fix. Renaming an export renames its file and updates every reference.
- **misspellings, typos:** Fix a misspelled filename when seen, and a misspelled shared token repo-wide in its own change.
- **library naming, sibling prefix:** Sibling exports share a prefix (`useLibTimeline`, `useLibLayout`).
- **option names:** Options read at the call site (`enterAnimation`, not `preset` or `onData`).
- **wrapped names:** Keep the library's names when they map one to one (`x`, not `translateX`).
- **wrapper helper names:** Name helpers for your concept (`Link`, not `ButtonLink`).
- **library attributes, `data-lib-*`:** User attributes stay distinct from library markers.
- **CLI command names:** CLI commands are verb and noun (`check env-files`), clear of system tool names.
- **key maps:** Rename to the wire key instead of adding a key map.
