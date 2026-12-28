# Checklist

Report each item as **pass** (with the command output or file and line), **fixed**, **not applicable** or **not checked** (with the reason). "Done" is not a result.

## Script

Run it from the project, with this skill's folder in place of `<skill>`:

```bash
node <skill>/scripts/check.mjs           # against origin's default branch, else HEAD
node <skill>/scripts/check.mjs <base>    # against the branch or commit the work started from
```

It lists added lines that may break a rule, new names, comments with the code below them, and the `package.json` diff. Untracked files are included. Hits are candidates, not verdicts: judge every one. Run all of it, not a few greps of your own. If Node is missing, report it as not checked.

## By reading the whole diff

- [ ] Each written design answer is true of the diff, with a file and line.
- [ ] The code fits what it is, a module or a site: folders, errors, imports and docs.
- [ ] Only files and edits the request needs. Nothing the user deleted came back. No placeholder data.
- [ ] Dead code is gone. A simplification removed more than it added.
- [ ] Each new file, helper, constant, option and dependency earns its place and sits in the right module.
- [ ] Each name the script lists was judged alone: it says what it holds or does where it is called. Report the ones you renamed. Units are in names, and components are singular.
- [ ] Each comment the script lists is true of the code below it, and says what that code cannot. After an edit by script, the file was read again.
- [ ] No function takes more than three parameters, maths aside, and settings are in a last `options` object.
- [ ] Siblings with the same pattern were fixed.
- [ ] Missing input throws, or in a module throws in development and logs in production. Numeric inputs have a maximum, and batches validate before writing.
- [ ] In a public library, new options have JSDoc and `@default`.
- [ ] No JavaScript does what HTML or CSS can. Icon-only controls have labels, and ARIA follows real state.
- [ ] UI was seen in a browser: phone width, both themes, WCAG AA contrast.
- [ ] Tests cover this code, not a library. A regression test failed before the fix.
- [ ] The tests written or changed for this work exist, and passed after the last edit. The full suite ran once the user had reviewed. The typecheck ran only if the project is small. The hand-back names whichever has not run. No process left running.
- [ ] Reviewer claims and browser-support claims were checked against primary sources.

## Stack checks

[Vue](./stacks/vue.md#vue-checks), [Nuxt](./stacks/nuxt.md#nuxt-checks), [server](./stacks/server.md#server-checks).
