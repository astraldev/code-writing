# Performance

Read this when code runs many times a second, handles a long list, or adds to what a visitor downloads. Write down the answers that decide something.

Avoid the costs below while you write. For anything else, measure first, and change it only when the numbers say so.

## Before you make it faster

1. **Is it stuck, or only slow?** Try it with three items. If it still freezes, look for a loop that never ends, or a watcher that changes what it watches. If it is fine with three and slow with many, the cost grows with the list.
2. **Which line does the time go to?** Find it in a profile before you change anything. A freeze that looks like slow JavaScript can be the browser working out the layout again and again. If the time is inside a library, look at which of our lines calls it and how often, because the library is rarely what is slow.
3. **What did you measure, and on what?** Measure a production build, before the change and after it, and give both numbers. A development build does extra work that visitors never pay for. Take the two builds in turns, a few times each, because one run can be fast by luck. If the gain is smaller than the difference between two runs of the same build, there is no gain, so leave the code as it was.
4. **Does the test look like real use?** A flat list of empty boxes says nothing about a dashboard with tables inside cards. Build the case where someone would feel the slowness, with its nesting and its real number of items.
5. **Are two designs equally simple?** Then take the one that stays fast when the list is long. A list that is short today can grow without anyone returning to this code.
6. **Is the cost paid once, and does removing it make the code harder to follow?** Then keep the simple code. A short wait the first time a folder opens can be better than a second system that loads its icons in the background.

## Work that can be avoided

1. **Could this be done before anyone asks for it?** Work done while building is done once. Work done on a request is repeated for every visitor, and the server pays each time.
2. **What happens if someone sends this request a thousand times?** If each one reaches the database for an answer that has not changed, keep the answer and serve it again.
3. **What does a page download to show one of these?** A page that draws one icon should not receive the list of every icon. Check what the build produced, because an import that looks small can bring the whole package.
4. **How many copies of this are made when the list appears?** A card that builds its own settings, translations or timer does it once for each card. Keep what never changes in one constant outside the component, and let all the cards share one timer.
5. **Does each repeated item need to be a component?** Every component costs time to create, whatever it shows. Many small items with no state of their own can be plain markup in one component, such as the shapes of a loading skeleton.
6. **Does loading this later remove the cost, or move it?** Code that some visitors never need is worth loading later. If nearly everyone needs it, they wait the same time at another moment, and every function that calls it now has to wait for it too.
7. **Does a page that never shows this still load it?** Import a heavy library in the component that shows it, and not for the whole app.
8. **Is this script someone else's?** Analytics and chat load after the page has loaded, because the visitor came for the page.

## Code that runs all the time

This is code called on every frame, scroll or pointer move.

1. **What does each call create?** Objects made on every call have to be cleaned up later, and the cleanup can interrupt the movement. Let the caller pass in an object to fill, and offer a helper that makes that object, so the fast way is also easy to use.
2. **Does it read the layout after changing it?** Reading a size or a position after a style change makes the browser work out the layout at once. In a loop, that happens for every item. Do all the reads first, then all the writes. Reading as a component mounts has the same cost, so read when an event needs the value, or after the first paint.
3. **Does the debounce delay the work, or only the reaction to it?** If a scroll handler filters the list on every call and only the watcher after it waits, the filtering still runs every time. Put the filtering inside the debounced function.
4. **Can CSS do what this measurement does?** Flex and grid can share out space without a script reading the size of every card.
5. **What renders again when this value changes?** A clock that shows seconds needs one update a second, not one for each frame. Store the value that is shown.
6. **Does an array or object written in the template look new on every render?** `:state="[x, y]"` makes a new array each time the parent renders. Compare what is inside it before doing the work again.
7. **Does the key of a list item change when its data does?** Then the whole item is thrown away and built again. Use an id that stays the same.

## Memory

1. **Who stops this?** A listener, timer or observer that outlives its component keeps running and keeps its memory. The code that starts it also stops it.
2. **What removes an entry from this list or cache?** If nothing does, it grows until the page is closed. Give it a limit.
3. **Does memory keep growing, or is it only high?** Move between pages several times without reloading, and compare. Memory that climbs each time is a leak. Memory that is high and steady is the size of the app, which is a different problem.
