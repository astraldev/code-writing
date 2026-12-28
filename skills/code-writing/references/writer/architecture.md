# Architecture

The shape to aim for: a small core that knows nothing of who uses it, a contract at its edge, features that plug into the contract, and thin entry points that connect them.

Write down the answers that decide something.

## The path

1. **What path does it follow, in one line, and does every case take it?** Such as "feature, request, saved copy, network, save". A case with its own route is a second design.
2. **What does each part know, and is that only its own job?** A function that fetches an article does not know how articles are saved. If it starts to manage time or layout, does that belong there?
3. **If I deleted this feature, would the core still work?** Then the imports point the right way: utilities, then core, then features, then entry points. The core never names a feature.

## The owner

1. **Who owns this value, rule or resource?** One place. The others ask it, and never keep a copy or inherit it.
2. **How do the others reach it?** Through what the owner offers. If they cannot, that is what is missing. The owner offers the work as well as the fact: `useReducedMotion()` gives `isReduced()` and `withReducedMotion(params)`, so an animation passes its parameters through and adds only what is special to it.

## The files

Write the file tree in your plan, with a few words on each file's job. An existing project's own folders come first.

1. **What is this file's one job, in a few words?** If I need "and", it is two files. A file that runs the others only runs them: a game's `play()` calls the clock, the screen and the keys, and does not know how any of them works.
2. **What do these files have in common?** The folder is named for the answer. In a module they share a kind: `components/`, `composables/`, `utils/`. In a site they share a feature: `features/auth/`, sorted by kind inside once it grows. Beside those folders lie only an entry, such as `module.ts` or `plugin.ts`, and in a feature's folder the files that are its core.
3. **Is this a helper, or another job?** A helper with one user stays in that user's file. Another job, such as keeping time or drawing, gets its own file even with one user.
4. **Are two or three of these six files about the same thing?** They get a folder named after it: `providers/stripe/` holds its client and its icon, and removing Stripe means deleting one folder. A thing that fits in one file needs no folder.
5. **Is a folder of similar things mixed with the code that runs them?** Keep only the similar things in it. Their shared type and the list of them go one level up.

## The next feature

1. **When another one of these arrives, do I add a file or edit the core?** Another page, provider or kind, not another field. A `switch` that grows with every page means the page should pass that part in.
2. **Which cases will come next, and will their authors have to come back and edit this?** Name two or three before you design, as a senior developer would, and include one that behaves differently and not only the easy one. Then find the smallest change to the core that lets each caller do its own part.
3. **Does it bring in something from outside?** Then it is a class behind an interface, one for each service. Slack and Google Sheets are different services, so why would one file manage both? Everything about Slack is in one place, and everything else sees only the interface.

## When what is there is bad

1. **Is this fix trivial?** Then fix it and carry on with the code as it is.
2. **Is it the user's own project, without many users yet?** Propose a redesign.
3. **Is it someone else's, or do many people depend on it?** Carry on with the way it is.
