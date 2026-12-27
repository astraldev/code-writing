# Names: for the reviewer

Check the diff against each line that applies.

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
