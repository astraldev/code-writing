# Tests

A test costs run time and upkeep forever. It pays only by failing when something a person or caller cares about breaks.

Write down the answers that decide something.

## When to write them

1. **Is this a new feature?** Build its base first, then test what is expected of it.
2. **Is this a bug?** The test comes first. Write one that fails because of the bug, which proves the bug exists, then write the fix. A trivial fix whose bug could not come back unnoticed needs none.
3. **Does the project already work another way?** Follow it.

## Fixed control points

A test holds on to a few named points in the interface, and nothing else. The markup around them can be rewritten without touching a test.

1. **If someone rebuilds this markup tomorrow, how many tests change?** The answer is none. If it is not, the test knows too much about the structure.
2. **What are the control points here?** What a person presses or types in, and what they read: `data-action="pause"`, `data-view="timer"`, or the tags the project already uses. Never a tag, a class, a position, a look or the wording.
3. **Is there one helper that knows how to find them?** Tests say `app.action('pause')` and `app.view('timer')`. How that finds an element is written once.

## What to test

1. **What should a person be able to rely on here?** On a website, test that in a real browser, through the control points. The name says it: "closing the page keeps the draft".
2. **Is there logic a flow cannot pin down?** Test that directly, such as the edge cases of a calculation. Never test one behaviour in both places.
3. **What does a library's caller do, and what will they get wrong?** Test both through the public API: the normal use, and what each mistake does in development and in production.
4. **Is it trivial?** `1 + 1` needs no test. Neither do getters, constants, or what the platform and libraries already promise.

## What to fake

1. **Is it outside the app?** The network, the clock, and what the environment lacks may be faked. Our own stores, composables and routes stay real.

## When to run them

Tests cost compute, and a run is wasted if the code is about to change. The one exception is a bug's own test, which runs once before the fix, to see it fail. For the rest, ask in this order:

1. **Is every task we agreed on finished?** If not, do not run them yet.
2. **Is the user still to review, or planning something else?** Then do not run them. Hand back, and say the tests have not run and what they wait for.
3. **Is all of it settled?** Run them once, on what changed. If you cannot tell, ask whether anything else is coming.

## How it reads

1. **Does it read from top to bottom, like the code?** The name says what happens, in one sentence. Then: set up, act, check.

## When one fails

1. **Is the test badly written?** Then fix the test: it checks wording, timing or how the code is built. If it checks what the code owes, the code is wrong.
