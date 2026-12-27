# Writing code

Write the smallest correct change, on facts you checked. Write down the answers that decide something.

## Any change

1. **What was asked, in the user's words?** Every line in the diff serves that. The rest goes in the hand-back, as a suggestion.
2. **What did I read that proves this will work?** Name the file, type or library source. "It should" is a guess.
3. **What is already here that can do this?** Start with what the project and its installed packages provide. Use it, or extend it for everyone.
4. **If this turns out wrong, how many places change?** The answer is one. If it is more, the decision has no owner yet.
5. **Did a list of cases just get longer?** One more member of a union, `v-if`, `switch` case or title in a map means the next one will be added here too. Stop, and let each caller pass its own part in. This is not a mess beside the task: you are the one adding to it.
6. **What does this make dead?** Delete it in the same change.
7. **Is there a mess beside it?** Leave it, and mention it in the hand-back.

## Utility

1. **Why am I creating it?** For one short use the app will not need again, write it inline.
2. **Can I say its job without naming who uses it?** If not, it belongs to that feature. If I need "and", it is two utilities.
3. **Does the platform or an installed package do this properly?** Prefer the line that says what it does: `uniq(words)`, not `[...new Set(words)]`.
4. **Will the same thing be needed with another value?** Then the value is an argument: `days(7)` and `days(1)`, not `WEEK` in one file and `DAY` in the next.
5. **What does the caller decide?** The utility does the job, and the caller says how it behaves, without editing it.
6. **Is this the third copy?** Share it then. Share on the second when a mistake in it would have to be fixed in both.
7. **Is the idea complete?** What pauses can resume, and what saves can remove, even before anyone calls it.

## Function

1. **What must the caller say, and what has a good default?** The call names the work, then one options object holds the rules: `defineCachedEventHandler(handler, { maxAge: 60 })`.
2. **Can a reader follow the call without opening the definition?** A factory that returns a function hides the path. Use one only when the caller gains more than it hides.
3. **Why does it need another parameter?** `fn(subject, other, options)` is the most, maths aside. Beyond that, it does two jobs.
4. **Do all branches take the same steps?** Such as check, convert, store, apply. Put the difference in data, not in a copy of the function. Outside services are the exception: each is a class behind an interface.
5. **Do these functions all serve one feature?** Then they are a class. In client code, plain functions or a factory, so unused parts are dropped.
6. **Would two or three small named functions read better than this block?** Not one long function, and not one for each line.

## Types

1. **What does this type promise, and who checks it?** A cast keeps the promise and removes the check.
2. **Can a wrong call compile?** Make it a type error where that is cheap.
3. **Where does the value come from?** From outside, parse it at the edge once. From inside, let it be inferred.

## Errors

1. **Who needed this?** They handle its failure: a component that asked for data handles the data not coming. The fetcher only throws.
2. **What does the person see, and what does the developer see?** A quiet fallback answers neither.
3. **Does anything depend on it having worked?** If not, the error is irrelevant and may be swallowed. If something does, it may not.
4. **Is this an answer or an outage?** "Not found" is final. "Could not ask" can be retried or served from what is saved.
5. **What happens when it is used wrongly?** Go through each input: missing, out of range, or in conflict with another. It throws, and the message names the thing and what to pass: `` UploadField: pass `accept` or `maxSize` ``. A value that can become valid later, such as the number of a slide not added yet, disables its control instead. Never skip in silence.

## Order in a file

1. **Does it read from top to bottom?** Imports, types, constants, then the code, with a blank line between steps that do different things.

## Comments

1. **What does it say that a better name could not?** Without an answer, delete it.
2. **Is this a public library?** Then its API has JSDoc. In an app, only what is not trivial does.
3. **Will it still be true after the next edit?** It gives the reason for this code, not a description of its callers.

## A bug

1. **Have I seen it happen?** Reproduce it, then follow the path that really runs.
2. **Where does it start?** Fix it there, not where it shows, and look for the same mistake in its siblings.
3. **Is the fix trivial?** Then make it, and explain it after. If it changes how things are built, explain the cause, say what you would do, and wait.
