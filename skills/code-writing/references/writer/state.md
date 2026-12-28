# State, stores and composables

A store is a warehouse: it holds a group of related data that separate areas of the app come to. A composable is a shop: it does one focused job for whoever walks in, and may keep what that job needs. The warehouse does not serve customers, and the shop does not stock the whole town.

The page follows the website of a toy shop, from the first value it stores to the day other developers use its code. At each stop, something went wrong for a customer or a developer, and a question asks about your code. Answer the question for the design you have in mind. If you would not want to defend your answer, change the design before you read on.

## The first values

The website begins with a cart. The cart stores a list of toys, and it also stores their total price. A month later, a developer adds a button that takes a toy out of the list, and does not know about the total. A customer takes a train out of the cart and still pays for it. **Which of your values could disagree with another one, and why are both stored?**

The customer gets their money back, and returns a week later to look at the order. The page says there are no orders. Last week they had filtered the orders by "refunded", and the website still remembers the filter. They write a complaint, reload the page to check the orders once more, and the complaint is gone. The website kept the filter too long, and did not keep the complaint long enough. **How long would the person expect your value to last, and what clears it?**

Next, the website gets a search box. A child types "cat", then changes it to "car". The website sends one request for each word, and the answer for "cat" arrives last. The child sees toy cats under the word "car". The developer never saw this, because on their connection the answers came back in order. **When a new request starts in your code, what can the old one still do?** Cancel the old request where it was made, and ignore the answer when a request cannot be cancelled.

## Where the values live

The website now has many values, and a developer has to decide where each one lives. They put the open menu in a store. One component uses that value, and the whole app can now see it and change it. They put the signed-in customer in a composable. Each component that calls the composable gets a customer of its own, so when someone signs out in the header, the cart still shows their name. **If two distant parts of the app use this value at once, should they meet the same data or each get their own?**

The developer moves the customer into a store called `app`, and it works. So the theme goes into `app` as well, and then the cart. Nobody can say what does not belong in `app`, so every new value ends up there. Signing out should clear the customer and the cart but keep the theme, and the code for it needs a list of what to clear. **What one word names everything in your store, and which value does not fit that word?** Split a large store into sections under one name, such as `settings/account` and `settings/profile`. A good line to split on is what only this visit needs against what is private or kept.

With the stores in order, the shop adds videos of its toys. A large player shows the video of one toy, and each toy card plays a short preview when the pointer is over it. Both read from one player store. A customer watches the large video, moves the pointer across a card, and the large video stops. **When two places need the same kind of data, what happens to one when the other changes it?** Sections can carry the owner's name: `player/main` and `player/preview`.

## How the values change

The shop starts to send messages to its customers. Five components can mark a message as read. Each of them sets a flag, lowers the number of unread messages, and saves. A developer writes a sixth component and does not know about the number. Customers now see a "1" on the message icon, open it, and find nothing new. **Which steps would someone have to remember when they change your state from somewhere new?** Those steps are an action, such as `markRead()`. An action that only repeats an assignment protects nothing, so let callers write that field.

The messages come from the server. At first the message store makes one clean call and keeps the answer, and the file is easy to read. Then the inbox wants pages, the header wants to try again after a failure, and each of them wants its own loading flag. The store fills up with requests, and a developer who opens the file can no longer find the messages in it. **If you removed the requests from your store, what would be left, and who needs it?** One clean call can stay in the store. The rest is a composable's job.

The customer should also see new messages without a reload. So the store asks the server every minute, from the moment the message panel opens until it closes. The panel has to tell the store about both moments. When the header wants to read the messages too, there is no panel to do that, and the messages in the header are never updated. **Which part of your store only makes sense while something is on the screen?** That part is a composable beside the store.

## Telling the rest of the website

A customer orders a train. The order store completes the order, empties the cart, sends the email and updates the statistics. The next month the shop adds a loyalty card with points for each order. To give the points, a developer has to edit the order store, although nothing about orders has changed. **Who has to be edited when one more part of the app wants to hear your news?** A store can say what happened and let others subscribe. When its own work needs one step from another store, it calls that store's action.

The next customer's card is declined, and a notice tells them so. They try the same card again. It is declined again, but this time no notice appears, so they wait for an order that was never made. The notice watches a value called `lastError`. The second error is the same as the first, so the value does not change, and the notice does not know that anything happened. **Do others need to know what your value is now, or that something happened?** Let others watch the first, and send the second as an event.

## The jobs move into composables

The shop holds a sale, and a clock on the page counts down to its end. The clock's composable counts the seconds and also saves the end time in the browser. Then the shop wants to change the end time for everyone at once, so the end time moves to the server. A developer has to edit the composable that counts, although the counting has not changed. **Which two reasons to change does your composable have, and what would each change break in the other?** Put each job in its own composable, and let a third one call both. An animation has three such jobs: running it, rebuilding it when its options change, and reading the reduced motion setting.

While the sale is on, the toy cards turn grey when a search is running. To know that, each of the 200 cards calls `useSearch()`. Each call also sets up the requests, the timer and the translations that the search box needs. The page opens slowly, also for customers who never search. A developer looks at one card, finds nothing slow in it, and closes the file. **What does your composable set up for a caller that only wants to read from it?** The state can live in `useSearchState()`, with the actions in `useSearch()`, which reads its state from there.

The search box then appears in a dialog as well as on the page. The composable gets an option, `mode: 'page' | 'dialog'`, and half of its lines run in only one of the two. A developer fixes a bug in the dialog, and the search on the page stops working. **How much of your code runs in every case, and who has to read the part that does not concern them?** Give each way its own composable, and let the component pick one.

By now the team writes nearly everything as a composable. One of them starts the sale clock and does not stop it, so the clock goes on counting after the customer has left the page. Another only turns a number into a price. It needs nothing from a component, but its name starts with `use`, so nobody dares to call it from the code that writes the emails. **What does your composable need from a component's life?** Say when each thing it starts is stopped. If it needs nothing from a component, make it a utility.

## Other developers use them

The shop publishes its composables as a package. One developer passes a ref to the animation composable and changes the duration in it, and nothing happens. Another developer changes a colour, and the whole animation starts again from the beginning. The documentation mentions neither. **What does a caller expect when they change each of your inputs, and what happens instead?**

A third developer finds an option that the team had added for the shop's own components, and builds a product on it. The team wants to remove the option in the next version, and can no longer do so without breaking that product. **Which of your options would you be sorry to see a stranger use?** Move those options to an internal composable.
