# Writing code

Write the smallest correct change, on facts you checked. Write down the answers that decide something.

## Any change

1. **What was asked, in the user's words?** Every line in the diff serves that request. Anything else you would add goes in the hand-back, as a suggestion.
2. **What did I read that proves this will work?** Name the file, the type or the library source. "It should work" is a guess. For something you call, also read two or three places that already call it.
3. **Which code already handles the other cases like this one?** Look in the project, then in its installed packages. If one place already handles every other kind of discount, add the new discount there, even when that place needs a change to accept it. A discount handled somewhere else becomes a second system to keep in step.
4. **If this decision turns out wrong, how many files do I edit to change it?** It should be one. If it is more, several files hold a copy of the decision. Keep it in one file, and let the others read it from there.
5. **Did a list of cases just get longer?** One more member of a union, `v-if`, `switch` case or title in a map means the next one will be added here too. Stop, and let each caller pass its own part in. This is not a mess beside the task: you are the one adding to it.
6. **Which code does nothing once this change is in?** Delete it in the same change. A change meant to simplify the code removes more than it adds.
7. **Is there bad code next to the code I am changing?** Leave it as it is, and mention it in the hand-back. An edit nobody asked for hides the real change.

## Utility

1. **Why am I creating this utility?** For one short use that the app will not need again, write the code inline.
2. **Can I describe its job without naming the code that uses it?** If not, keep it in that feature. If the description needs "and", write two utilities.
3. **Which is easier to read and understand: the package's line or mine?** `uniq(words)` says what it does, and `[...new Set(words)]` has to be worked out. See [`dependencies.md`](./dependencies.md) for when a package is too much.
4. **Will this be needed with another value?** Then take the value as an argument. One `days()` function gives `days(7)` and `days(1)`, and replaces a `WEEK` constant in one file and a `DAY` constant in another.
5. **Can a caller change how it behaves without editing it?** The utility does the job. The caller passes in how the job is done, as arguments or options.
6. **If one copy has a mistake, does the other copy have it too?** Then move the code to one place as soon as there are two copies, as with a price calculation. Otherwise a fix in one copy leaves the other one wrong. Copies that only look alike, such as two similar layouts, can stay separate until there is a third. When you do share the code, convert every place that has a copy.
7. **Is the utility complete?** If it can pause, it can also resume. If it can save, it can also remove. Write both, even when nothing calls the second one yet.

## Function

1. **Which arguments must the caller pass, and which can have a default?** The required ones come first. One options object holds the rest: `defineCachedEventHandler(handler, { maxAge: 60 })`.
2. **Can a reader follow the call without opening the definition?** A factory returns a function, so the reader has to open the factory to learn what that function does. Use one only when it saves its callers more than that costs.
3. **Why does this function need another parameter?** `fn(subject, other, options)` is the most it takes, except for maths. A function that needs more does two jobs, so split it.
4. **Where did this value come from?** A reader who meets `order.total` halfway down knows the answer, and one who meets `total` has to look for it. Take the object under one name and read its fields where they are used: `save(order: Order)`, then `order.total`. Do not take it apart in the parameter list. React components may, because that is how they are usually written.
5. **Do all the branches run the same steps, such as check, convert, store and apply?** Then write the steps once, and put what differs between the branches in data. Outside services are the exception: each is a class behind an interface.
6. **Do these functions all serve one feature?** Then they are a class: one place to manage that feature. In client code, plain functions or a factory, so unused parts are dropped.
7. **Does this function do the work itself, or call the functions that do?** One that calls others reads as a list of steps, with the details in small named functions. Avoid one long function, and avoid one function for every line.

## Types

1. **Does the compiler check this type, or did I cast it?** A cast tells the compiler to accept the type without checking it. A wrong value then fails later, while the app runs.
2. **Does a call with the wrong arguments still compile?** Make it a type error when that takes only a small change to the types.
3. **Does this value come from outside the app?** Parse it once, where it enters, as with a response or saved data. A value the app creates needs no written type, because TypeScript infers it.

## Errors

1. **Which code asked for this data?** That code handles the failure. A component that asked for data decides what to show when the data does not arrive. The function that fetches the data only throws.
2. **When this fails, what does the person using the app see, and what does the developer see?** A fallback that hides the failure tells neither of them.
3. **Does any other code depend on this having worked?** If none does, as with analytics, the error may be swallowed. If some does, it may not.
4. **Is this "not found" or "no connection"?** "Not found" is an answer, so say it, and let the person change what they typed. "No connection" is not something the person did. Say it plainly, in one place for the whole app, and disable the controls that cannot work without it. Never show one as the other.
5. **What happens when it is used wrongly?** Go through each input: missing, out of range, or in conflict with another. The message names the thing and what to pass: `` UploadField: pass `accept` or `maxSize` ``. In a site, it throws. In a module, it throws in development and only logs in production: why should an error in a package break the code that installed it? A value that can become valid later, such as the number of a slide not added yet, disables its control instead. Never skip in silence.

## Order in a file

1. **Does it read from top to bottom?** Imports, types, constants, then the code, with a blank line between steps that do different things.

## Comments

1. **What does this comment say that a better name could not?** If there is no answer, delete the comment.
2. **Is this a public library?** Then its API has JSDoc. In an app, only what is not trivial does.
3. **Will this comment still be true after the next edit?** Write the reason for the code below it. Do not describe which code calls it, because that changes.

## A bug

1. **Have I seen it happen?** Reproduce it with a test that fails, then follow the path that really runs. See [`tests.md`](./tests.md).
2. **Could the code that looks wrong be deliberate?** Look for a note, a comment or a commit that explains it. If one does, say how the request goes against it before you change it.
3. **Where does it start?** Fix it there, not where it shows, and look for the same mistake in its siblings.
4. **Is the symptom the same after the fix?** Then the cause was wrong. Look again from the start, instead of adding to the first fix.
5. **Is the fix trivial?** Then make it, and explain it after. If it changes how things are built, explain the cause, say what you would do, and wait.
