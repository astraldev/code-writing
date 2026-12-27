# Architecture

The shape to aim for: a small core that knows nothing of who uses it, a contract at its edge, features that plug into the contract, and thin entry points that connect them.

Write down the answers that decide something.

## The path

1. **What path does it follow, in one line, and does every case take it?** Such as "feature, request, saved copy, network, save". A case with its own route is a second design.
2. **What does each part know, and is that only its own job?** A function that fetches an article does not know how articles are saved.
3. **Which way do the imports point?** Utilities, then core, then features, then entry points. The core never names a feature.

## The owner

1. **Who owns this value, rule or resource?** One place. The others ask it, and never keep a copy or inherit it.
2. **How do the others reach it?** Through what the owner offers. If they cannot, that is what is missing. The owner offers the work as well as the fact: `useReducedMotion()` gives `isReduced()` and `withReducedMotion(params)`, so an animation passes its parameters through and adds only what is special to it.

## The files

Write the file tree in your plan, with a few words on each file's job. An existing project's own folders come first.

1. **What is this file's one job, in a few words?** If I need "and", it is two files.
2. **What kind of thing is it?** That is its folder: `components/`, `composables/`, `utils/`. Beside those folders lie only an entry, such as `module.ts` or `plugin.ts`, and in a feature's folder the files that are its core.
3. **Does it have only one user?** Then it stays in that user's file, unless it is a job of its own.
4. **Does one thing take several files?** They get a folder named after it: `providers/stripe/` holds its client and its icon. A thing that fits in one file needs no folder.
5. **Is a folder of similar things mixed with the code that runs them?** Keep only the similar things in it. Their shared type and the list of them go one level up.

## The next feature

1. **When another one of these arrives, do I add a file or edit the core?** Another page, provider or kind, not another field. A `switch` that grows with every page means the page should pass that part in.
2. **What is the smallest change to the core that makes every caller shorter?** Compare it with a fix in one caller, and count the lines of both.
3. **Does it bring in something from outside?** Then it is a class behind an interface, and everything else sees only the interface.

## When what is there is bad

1. **Is this fix trivial?** Then fix it and carry on with the code as it is.
2. **Is it the user's own project, without many users yet?** Propose a redesign.
3. **Is it someone else's, or do many people depend on it?** Carry on with the way it is.
