# Forms

A person should know what is wrong before they reach the button, and never lose what they typed to a failed save.

Write down the answers that decide something. An existing project's own form behaviour comes first.

## Showing errors

1. **Has the person settled?** Show an error once they stop typing for a moment, like a debounce, not on every key. There is no fixed time: tune it by how it feels in this field.
2. **Will they know before they get to the button?** That is the aim. An error first seen on submit came too late.

## The button

1. **Can it do anything?** If not, it is disabled.
2. **Is something wrong that they have not been told?** Then keep it enabled, so pressing it tells them. A disabled button with no visible reason is a dead end.

## Saving

1. **Did it fail?** The form goes back to what they typed, never to the old values or an empty form, and says there was an error.
2. **Was it the connection?** Nothing they typed is wrong, so also give them a way to send it again.
3. **Did they skip?** Then skip. What they typed is not saved.

## Who owns it

1. **Which component is this form in?** That one owns its rules. The fields do not know them.
2. **Should this form be a shared block?** Almost never. Share the inputs, and write each form where it is used.

## For the reviewer

The writer may skip this. Check the diff against each line that applies:

- **dirty baseline:** Reset the dirty baseline after the first data loads.
- **unavailable options:** Disable an unavailable option and keep it visible, so users know it exists.
- **backend options:** List only options the backend accepts.
- **submit, redirect, double click:** Await the request before navigating, redirect only on success, and block a second submit.
- **separate forms:** Each flow has its own form and page.
- **conditional fields:** Show conditional fields only when needed.
- **labels, descriptions:** Every input has a label and description.
- **pending button, spinner:** A control that starts a request shows it and is disabled, and no global cursor rule overrides its wait cursor.
- **field formatting:** Formatting belongs to the field, its rules to the form.
