# Checklist

Report each item as **pass** (with the command output or file and line), **fixed**, **not applicable** or **not checked** (with the reason). "Done" is not a result.

## Greps

Run in bash from the repo root. Each prints candidates. Judge every hit.

```bash
# The branch the work started from. Without a remote, HEAD covers uncommitted work.
BASE=$(git merge-base HEAD origin/HEAD 2>/dev/null || git merge-base HEAD origin/main 2>/dev/null || git rev-parse HEAD)

# Every added line as file:line: text, including untracked files.
ADDED() {
  git diff "$BASE" -U0 -- "$@" | awk '
    /^\+\+\+ b\//   { file = substr($0, 7) }
    /^@@/             { split($3, a, ","); line = substr(a[1], 2) }
    /^\+[^+]|^\+$/    { print file ":" line ": " substr($0, 2); line++ }'
  git ls-files --others --exclude-standard -- "$@" | while read -r f; do
    awk -v f="$f" '{ print f ":" NR ": " $0 }' "$f"
  done
}
CODE=$(ADDED '*.ts' '*.tsx' '*.js' '*.jsx' '*.mjs' '*.cjs' '*.mts' '*.vue' '*.astro' '*.svelte' '*.css' '*.scss')
FILES=$(git diff --name-only --diff-filter=d "$BASE"; git ls-files -o --exclude-standard)
hits() { echo "## $1"; grep -E "$2" <<< "$CODE"; }

hits 'any' '[:<,|(]\s*any\b|\bas any\b|\bany\[\]'
hits 'casts' '\bas [A-Za-z{(\[]' | grep -vE '\bas const\b|import .* as |\* as |export \{[^}]* as '
hits 'suppressions' '@ts-(ignore|expect-error|nocheck)|eslint-(disable|enable)'
hits 'destructured parameters' '(function\s*\w*\s*|=\s*(async\s*)?)\(\s*\{[^)]*\}[^)]*\)\s*(=>|\{)'
hits 'forwarding arrows' '\.(catch|then)\(\w+ => \w+\(\w+\)\)'
hits 'String.raw' 'String\.raw'
hits 'debug output' 'console\.(log|debug|info|trace|dir)\(|debugger\b'
echo '## nested ternaries'; sed 's/?\.//g; s/??//g' <<< "$CODE" | grep -E '\?[^;?]*\?|\?[^;]*:[^;]*\?'
hits 'comments (skip URLs)' '(^|[^:])//|/\*|<!--'
hits 'raw colours outside tokens' '#[0-9a-fA-F]{3,8}\b'
hits '!important' '!important'
hits 'arbitrary sizes' '\b[a-z-]+-\[[0-9.]+(px|rem)\]'
hits 'fixed line heights' 'line-height:\s*[0-9.]+(px|rem|em)'
hits 'unitless 0 in calc' 'calc\(.*[-+] 0\s*\)|calc\(\s*0\s*[-+]'
hits 'layout reads (before writes, not per frame)' 'scrollWidth|getComputedStyle|getBoundingClientRect'
hits 'clickable divs' '<(div|span)[^>]*(@click|v-on:click|onClick)'
hits 'mocks (edges only)' 'vi\.mock|jest\.mock'
hits 'text selectors (browser tests)' 'getByText|hasText'
echo '## new barrel files'
{ git diff --name-only --diff-filter=A "$BASE"; git ls-files -o --exclude-standard; } | grep -E '(^|/)index\.(ts|js|mts)$'
echo '## more than two exports'
while read -r f; do echo "$(grep -cE '^export (default|const|let|function|async function|class)' "$f" 2>/dev/null) $f"; done <<< "$FILES" | awk '$1 > 2'
echo '## shell in config'; git grep -nE 'execSync|spawnSync|child_process' -- '*.config.*'
git diff --shortstat "$BASE"; git diff "$BASE" -- '*package.json'
```

## By reading the whole diff

- [ ] Only files and edits the request needs. Nothing the user deleted came back. No placeholder data.
- [ ] Dead code is gone. A simplification removed more than it added.
- [ ] Each new file, helper, constant, option and dependency earns its place and sits in the right module.
- [ ] Names are specific, with units and singular components. Three or more parameters use an options object.
- [ ] Siblings with the same pattern were fixed.
- [ ] Missing input throws, numeric inputs have a maximum, and batches validate before writing.
- [ ] New public options have JSDoc and `@default`.
- [ ] No JavaScript does what HTML or CSS can. Icon-only controls have labels, and ARIA follows real state.
- [ ] UI was seen in a browser: phone width, both themes, WCAG AA contrast.
- [ ] Tests cover this code, not a library. A regression test failed before the fix.
- [ ] Full typecheck and affected tests ran after the last edit. No process left running.
- [ ] Reviewer claims and browser-support claims were checked against primary sources.

## Stack checks

[Vue](./stacks/vue.md#vue-checks), [Nuxt](./stacks/nuxt.md#nuxt-checks), [React Native](./stacks/react-native.md#react-native-checks), [server](./stacks/server.md#server-checks).
