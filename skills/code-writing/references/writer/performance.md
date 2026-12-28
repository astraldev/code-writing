# Performance

Read this page when your code runs many times a second, handles a long list, or adds to what a visitor downloads.

The page follows the website of a toy shop, from its first visitor to a tab that stays open all day. At each stop, something in the code made the website slow, and a question asks about your code. Answer the question for the design you have in mind. If you would not want to defend your answer, change the design before you read on.

Avoid the costs in this story while you write. For any other cost, measure first, and change the code only when the numbers say so.

## The first visitor arrives

A visitor opens the shop on an old phone. The page shows one icon, a basket. One import in the page's code looked small, but it brings in the list of every icon the shop has. The phone downloads the whole list before it draws the basket, and the visitor looks at a white screen until then. **What will someone download because of your change, and which part of it will they never use?**

The team changes the import, so the phone downloads only the basket. The screen is still white for two seconds, because every page also loads a tooltip library and a chat script. The visitor came to look at a toy train. They wait for both downloads and use neither. **What does your change load before the thing the visitor came for?** Import a heavy library in the component that shows it, and load other people's scripts after the page.

Loading the chat script later worked, so the team does the same with the price calculator. But every page shows a price, so every visitor still waits for the calculator. They now wait after the page appears instead of before. The calculator has also become async, and so has every function that calls it. **After your change, who still waits, when do they wait, and what did the callers have to take on?**

The phone now has all the code it needs, and it asks the server for the prices. The shop changes its prices once a week, but the server works them out again for every visitor. When one person reloads the page a hundred times, the database does the same work a hundred times and gives the same answer. **When does your answer change, and what is the earliest moment it could be worked out once for everyone?**

## The list appears

While the phone waits for the toys, the page shows 150 grey boxes in their place. Each box is a component. The framework sets up 150 components, and removes them all when the toys arrive half a second later. The phone does that work first, so the boxes delay the toys they stand in for. **What does each of your repeated items do that plain markup in one component could not?**

The boxes give way to 300 toy cards. Each card makes its own price formatter, its own translations and its own timer. The developer who wrote the card tested it with one card on the screen, where the cost was too small to notice. The real page makes 300 of each, all the same, and the visitor cannot scroll until it is done. **What in your component is the same for every copy of it, and why does each copy make its own?**

## The visitor scrolls and types

The visitor scrolls down the list, and the page stutters. On every frame, the scroll handler makes a new object for each card and throws the object away. The browser has to clean up those objects, and it stops the scroll while it does. **What does each call of your code make, and who could keep one and use it again?** In a library, let the caller pass in the object to fill, and offer a helper that makes that object.

The team keeps one object and uses it again, and the stutter gets shorter but does not go away. The handler also goes through the cards one by one. It sets a card's width, then reads the same card's height. The browser cannot give the new height without working out the layout again, so 100 cards cost 100 layouts in one frame. **In what order does your code read and write, and what does it measure that flex or grid could have worked out?** Reading a size while components mount has the same cost.

Scrolling is smooth now, and the visitor types "train" into the search box. Each letter appears late. The list already waits until the typing stops before it updates, so the developer thought the search was cheap. But the code filters all 300 toys on every key press, and only the update after the filtering waits. **Which line of yours does the expensive work, and is the delay before that line or after it?**

The team moves the filtering behind the delay. The letters are still a little late, because two other parts of the page never stop rendering. A clock counts down to the end of the sale. It shows seconds, but its value changes on every frame, and the value is kept in the page. So the page renders 60 times a second, and the clock shows the same number each time. The price filter renders with it, because the page passes it `:range="[min, max]"`. That is a new array on every render, with the same two prices in it. **How often does your value change, and how often does the thing on the screen change?**

The visitor finds the train and starts to write a reply under one of its reviews. At that moment, someone else likes the review. The review's key in the list includes the time of its last update, so the like gives the review a new key. The framework sees a review it does not know. It removes the old one, with the half-written reply inside, and builds a new one. **What makes your list treat an item as a different one, and is it a different one at that moment?**

## The tab stays open

The visitor writes the reply again, and leaves the tab open. All day they move between the list and the basket. Each visit to the list adds a listener that nobody removes, and each listener keeps the page it came from in memory. By the evening the tab is slow. The visitor reports it, and a developer opens the shop in a new tab, where everything is fast. **When your component is gone, what can still reach it?**

The developer finds the listeners by moving between the two pages 50 times without a reload. With the listeners removed, memory climbs more slowly, but it still climbs. The search keeps the result of every search, so that a second search for "train" is fast. Nothing ever removes a result. **How large can yours get, and what decides that an entry has to go?**

## The team makes the shop faster

Other visitors have complaints too. One says that the whole page freezes. A developer spends a day on making the list lighter, and then tries the page with three toys. It still freezes. A watcher changes the value that it watches, so it starts itself again and never ends. **Is your page stuck or only slow, and what did you try that shows which?**

Another visitor says that a page of old orders scrolls slowly. The profile shows the date library at the top, so a developer replaces the library. The page is as slow as before. One line in the shop's own code calls the library 400 times for each scroll, and that line now calls the new library 400 times. **Which of your own lines does the time lead back to, and what did you see that proves it?**

The developer changes that line, and measures the page before and after. The new version is 40 ms faster, and its code is harder to read. A colleague then runs the old version twice, and the two runs are 60 ms apart. The colleague also asks about the test page, which had a list of empty boxes. The real orders hold pictures, prices and dates. **Which of your numbers would someone doubt, and what would convince them?** Measure production builds, run the old one and the new one in turns, and run each several times.

The last complaint comes from the shop's own staff. When they open a folder in their app for the first time, its icons take a second to load. After that the icons are there at once. The app could load the icons in the background and hide that second. Someone would then have to maintain a queue, placeholder icons, and the code that swaps them for the real ones. The team decides to keep the second. **What does your faster version save, for whom and how often, and is that worth what the next person has to understand?**

With the complaints answered, the shop adds a page for second-hand toys. Ten toys are on it, and the team has two designs for the list. Both are equally simple, and with ten toys both are equally fast. In a year the page will have 5,000 toys, and by then nobody will have a reason to open this file. **Which of your designs would still be fast that day?**
