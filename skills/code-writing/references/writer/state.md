# State, stores and composables

A store is a warehouse: it holds a group of related data that separate areas of the app come to. A composable is a shop: it does one focused job for whoever walks in, and may keep what that job needs. The warehouse does not serve customers, and the shop does not stock the whole town.

Write down the answers that decide something. An answer you cannot give means the design is wrong.

## Any state

1. **Is it state, or can it be worked out from other state?** Work it out.
2. **How long must it live?** The component, the visit, the device or the account. Say when it is cleared, too.
3. **When a new request starts, what happens to the old one?** Cancel it, where it was made. Someone who searches "cat" and then "car" must never see the results for "cat" arrive last. What cannot be cancelled is ignored when it arrives.

## Store or composable

1. **Is it a group of data that separate areas need, or one focused job?** A group is a store, saved or not. A job is a composable, even when it keeps state.
2. **What group is it, in one word?** Group by what the data means. One small thing with one user is not a group.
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
2. **Is this a value or an event?** A value is watched. An event is sent once to whoever subscribed.

## Composable

1. **How many jobs does it do?** One. Running an animation, rebuilding it on change and reading the motion setting are three composables, and the bigger ones call the smaller.
2. **Is the public one as small as it can be?** An option that only my own components need belongs in a second, internal composable.
3. **Does it behave in two ways, depending on where it is used?** Give each way its own composable, and let the component pick one.
4. **What does it need from the component's life?** If nothing, it is a utility.
5. **What happens when its input changes?** Say what is updated in place and what is rebuilt.
6. **What does it clean up, and when?**
