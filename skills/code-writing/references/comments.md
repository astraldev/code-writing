# Comments

## Internal comments

Default is none: a comment that repeats the code goes stale and hides the ones that matter. Keep a comment only when all three hold:

1. A better name, type or guard could not say it.
2. A reader with no context understands it, in plain words.
3. The file already uses comments. Types files and comment-free modules stay that way.

A comment that survives:

- Is one line after a blank line, directly above the code it explains. If it needs more, rename the code first.
- States the mechanism or reason, not the steps: `// Return early so the native file manager does not open`.
- Suits domain facts and library gaps: `// subscriptionId present means edit, not a new follow.` When it names a cause, it also says what the code does about it.
- Is verified. For a claim about a dependency, open its source. A wrong comment is worse than none.
- Does not describe the caller, other functions or one caller's option.
- Uses exact counts, not "various" or "above". Sibling comments are worded in parallel.

Never write section banners (`// ---- Handlers ----`, `// 1. Refs`, `<!-- Header -->`), restatements of the code, or design debates (those go in an ADR or the PR). Exceptions: region markers in a long file, and a marker on a block whose syntax is not self-explanatory, such as a translation block.

- Leave the user's comments. Trim your own.
- A comment the user asks for is one plain line in their terms.
- Config files get the minimum. An approved file gets no comment for a simple fix.
- C and Objective-C use the codebase's block form, without `Returns:` boilerplate.
- A suggested comment is a draft: run it through the three tests.
- When the user flags one comment, check every comment you added (`git diff <base> -U0`).
- A dependency patch gets two lines: why it exists, and what is lost.

## Public API JSDoc

- Document every exported option, prop, type field and composable, never one field and not its siblings, since partial hover docs send readers back to the source.
- Add `@default` wherever there is one: `/** Animation duration in ms. @default 400 */`
- Describe what the caller observes, not how it works: creation and disposal first, then updates.
- Link the paper or article above a non-obvious algorithm. A deliberate reimplementation gets one line naming what it matches.
- Private helpers get no JSDoc.
