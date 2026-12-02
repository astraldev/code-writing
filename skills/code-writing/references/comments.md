# Comments

Rules for comments inside code and for JSDoc on public APIs. Prose in docs and
READMEs follows the `writing` skill.

## Internal comments

### The default is none

Write a comment only when all three of these hold:

1. The code cannot say it. A better name, a type, a guard or the next line would not carry the same fact.
2. A reader with no context understands it in plain words. No jargon chains like "composing component's rule for a slotted svg".
3. The file already uses comments. A types file or a comment-free module stays comment-free.

If any one fails, delete the comment. When unsure, delete it.

### What a surviving comment looks like

- **One line, after a blank line.** Use two lines only when the reason does not fit in one. In C and Objective-C, use the block form the codebase requires, without `Returns:` boilerplate.
- **State the mechanism or the reason, not the steps and not the outcome story.** `// Return early so the native file manager does not open` names what happens. `// Archive Utility shows extracted files in Finder` narrates.
- **Non-obvious domain facts are worth a line.** `// subscriptionId present means edit, not a new follow.`
- **Describe only the line or block directly below.** A comment above a condition says what that condition tests. It does not describe the caller, name another function, or mention one caller's option inside a generic helper.
- **Use exact counts and lists.** Not "various" or "other". Not positional words like "above".
- **Word sibling comments in parallel.**
- **A requested comment is one plain line in the requester's terms.** Do not list every branch.
- **If the code needs a long comment, rename the code first.** If a comment's framing is wrong, rewrite it from scratch instead of patching words.

### Never write

- Section banners: `// ---- Handlers ----`, `// 1. Refs`, `<!-- Loading state -->`.
- Restatements of a rule or of the code: `// Storage keys as constants`.
- Design debates. Decisions belong in an ADR or the PR.

### Comments from reviewers and other agents

- **Treat a suggested comment as a draft.** Run it through the three tests above. Never paste it in as written.
- **When the user flags one comment, audit every comment you added.** Run `git diff <base> -U0` and check every added comment line in every touched file, not only the one quoted.

### Config files and patch headers

- **Keep comments in config files (`.csproj`, Vite, CI) to the minimum.**
- **A dependency patch gets a two-line header.** Why the patch exists, and what feature is lost. Explain any unfamiliar symbol inline.

## Public API JSDoc

- **Document every exported option, prop, type field and composable.** Editor hover shows it. Do not document one field and leave its siblings blank.
- **Add `@default` to every property that has a default.** `/** Animation duration in ms. @default 400 */`
- **Describe behaviour the caller can observe.** Say "calls run once the element mounts", not "buffered in a proxy queue". Cover creation and disposal first, then how updates behave.
- **A deliberate reimplementation gets one line naming what it matches.** `/** Same reactivity model as VueUse toReactive, kept inline to avoid a dependency. */`
- **Do not copy public JSDoc onto private helpers.** Keep internal helpers unexported and lean.
