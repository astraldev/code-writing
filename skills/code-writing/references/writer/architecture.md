# Architecture

The shape to aim for: a small core that knows nothing of who uses it, a contract at its edge, features that plug into the contract, and thin entry points that connect them.

Write down the answers that decide something.

## Is this a module or a site?

This changes the answers to the rest. Ask who can do something about it when the code is wrong.

**A module runs inside code you will never see.** The people who installed it cannot edit it, and you cannot see how they call it or where they run it. So it assumes nothing about its surroundings and brings what it needs with it. What they see while calling it is all the help they get. A mistake in how it is called must reach the developer who made it, and must never take down their site in front of a visitor. Everything in it serves one purpose, so its files are sorted by what kind of thing they are, and any part of it may be the part someone relies on.

**A site is the whole program.** You own every caller, know where it runs, and can change all of it today. So a mistake should stop it at once, while you are looking. The project's own setup can be relied on, and a guard against something that cannot happen only hides a fault. Its files are sorted by feature, because a feature is what you come back to change.

## The core

1. **If nobody had asked for this page, what here would still exist?** An order, a price and a delivery exist without a checkout page. Those are the core. They go in `core/`, each on its own, with no framework, no page and no wording for the screen. The page is only one way to use them.
2. **What does this part need to know, and am I passing it more than that?** To show its total, an order needs the delivery price. If the order receives the courier's whole price table, it has to know how couriers charge, and adding a pick-up point means editing the order. Pass the order an object with one function that returns the price. The courier and the pick-up point each implement that function in their own file.

## The path

1. **Does every case go through the same steps, from start to end?** Write the steps in one line, such as "feature, request, saved copy, network, save". A case that has its own steps is a second design to maintain.
2. **Does each part know only what its own job needs?** A function that fetches an article does not know how articles are saved. If that function also starts to manage timing or layout, move that code out of it.
3. **If I deleted this feature, would the core still work?** It does when the imports go one way: features import the core, and the core never imports or names a feature. Utilities import neither, and entry points import all of them.

## The owner

1. **Which one file holds this value, rule or resource?** The other files read it from there. They do not keep a copy, and they do not inherit from it to share it.
2. **Can the owner do what I need from it?** If it cannot, add that to the owner, instead of writing it in the file that needs it. The owner offers the work as well as the fact, so callers do not repeat the work. `useReducedMotion()` returns `isReduced()`, and also `withReducedMotion(params)`, which changes an animation's parameters. An animation passes its parameters through and adds only what is special to it.

## The files

Write the file tree in your plan, with a few words on each file's job. An existing project's own folders come first.

1. **Which two unrelated changes would both edit this file?** A cart file works out discounts and also saves the cart. Adding a new kind of discount and saving the cart to a server are unrelated, but both edit that file, so the discounts and the saving belong in two files. A file that calls other files is edited only when the steps change. A checkout function calls the payment, the stock and the email, and holds no code that belongs to any of them.
2. **What do these files have in common?** The folder is named for the answer. In a module they share a kind: `components/`, `composables/`, `utils/`. In a site they share a feature: `features/auth/`, sorted by kind inside once it grows. Beside those folders lie only an entry, such as `module.ts` or `plugin.ts`, and in a feature's folder the logic that only it needs.
3. **Is this a helper, or another job?** A helper that one file uses stays in that file. Code with another job, such as keeping time or drawing, gets its own file even when only one file uses it.
4. **Are two or three of these six files about the same thing?** They get a folder named after it: `providers/stripe/` holds its client and its icon, and removing Stripe means deleting one folder. A thing that fits in one file needs no folder.
5. **Does this folder hold similar things, and also the code that uses them?** Keep only the similar things in it, such as one folder for each payment provider. Their shared type and the list of them go one level up.

## The next feature

1. **To add another page, provider or kind, does someone add a file or edit the core?** They should add a file. A `switch` that gets a new case for every page means each page should pass in its own part.
2. **Which cases will come next, and will their authors have to come back and edit this?** Name two or three before you design, as a senior developer would, and include one that behaves differently and not only the easy one. Then find the smallest change to the core that lets each caller do its own part.
3. **Does it bring in something from outside?** Then it is a class behind an interface, one for each service. Slack and Google Sheets are different services, so why would one file manage both? Everything about Slack is in one place, and everything else sees only the interface.

## When what is there is bad

1. **Is this fix trivial?** Then fix it and carry on with the code as it is.
2. **Is it the user's own project, without many users yet?** Propose a redesign.
3. **Is it someone else's, or do many people depend on it?** Carry on with the way it is.
