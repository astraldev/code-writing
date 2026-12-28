# State, stores and composables

A store is a warehouse: it holds a group of related data that separate areas of the app come to. A composable is a shop: it does one focused job for whoever walks in, and may keep what that job needs. The warehouse does not serve customers, and the shop does not stock the whole town.

Write down the answers that decide something. An answer you cannot give means the design is wrong.

## Any state

1. **Can this value be worked out from other state?** Then compute it, and do not store it.
2. **How long must this value last?** It can last until the component closes, until the visit ends, or for as long as the device or the account keeps it. Say what clears it, too.
3. **When a new request starts, what happens to the old one?** Cancel it, where it was made. Someone who searches "cat" and then "car" must never see the results for "cat" arrive last. What cannot be cancelled is ignored when it arrives.

## Store or composable

1. **Is it a group of data that separate areas need, or one focused job?** A group is a store, saved or not. A job is a composable, even when it keeps state.
2. **Which group does this value belong to, in one word?** Group values by what they mean. One small value with one user does not need a store.
3. **Does it hold enough to be worth splitting?** Then give each section its own store under one name: `settings/account`, `settings/profile`. AA and LiPo batteries are both batteries, on separate shelves. A good line to split on is what only this visit needs against what is private or persists, such as a session id.
4. **Do two places need the same kind of data without sharing it?** They are sections too, with the owner in the name: `player/main` and `player/preview`.

## Changing it

1. **What does the store let others do, in their words?** Give each change a clean action: `markRead()`, `add(item)`.
2. **Does an action here only repeat an assignment?** Then writing the field directly is allowed, when something needs to. If callers keep repeating the same steps around that write, the steps are a missing action.
3. **Does working with the store take several steps or the component's life?** Pair it with a composable, and leave the store plain.

## Fetching

1. **Is there one clean call that brings this data in?** The store may make it.
2. **Does it need parameters that change, several requests, retries or a loading state?** That is a composable's job. The store keeps the result only if other areas need it.

## Telling others

1. **Would this store have to know what others do with the news?** It should not. When it changes something others need and cannot reach cleanly, it broadcasts that, and whoever is interested subscribes. An order store says the order is complete, and knows nothing about the cart, the email or the stats. When its own work needs one step from another store, it calls that store's action.
2. **Do the others need the latest value, or to know that something happened?** Let them watch a value. Send an event once, to whoever subscribed.

## Composable

1. **Does this composable do anything with its value besides keep it up to date?** A timer composable counts seconds. If it also writes the count to local storage, then moving the count to a server means editing the timer, although the counting did not change. Put the storage code in a second composable, and let a third one call both. An animation has three such parts: running it, rebuilding it when its options change, and reading the reduced motion setting.
2. **Does the public composable have an option that only my own components use?** Move that option to a second, internal composable.
3. **Does it behave in two ways, depending on where it is used?** Give each way its own composable, and let the component pick one.
4. **Does it need the component to mount, unmount or update?** If not, it is a utility.
5. **What happens when its input changes?** Say which parts are updated in place and which are rebuilt.
6. **What does it start that has to be stopped, such as a timer or a listener?** Say when it stops each one.
7. **How many components call this only to read one value?** Each call sets up everything in the composable. If two hundred cards call `useSearch()` to know whether a search is running, the page sets up two hundred copies of its requests and timers. Put the state in `useSearchState()`, and let `useSearch()` hold the actions and read its state from there. A composable that does little when called needs no split.
