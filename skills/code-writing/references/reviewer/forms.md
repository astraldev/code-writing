# Forms: for the reviewer

Check the diff against each line that applies.

- **dirty baseline:** Reset the dirty baseline after the first data loads.
- **unavailable options:** Disable an unavailable option and keep it visible, so users know it exists.
- **backend options:** List only options the backend accepts.
- **submit, redirect, double click:** Await the request before navigating, redirect only on success, and block a second submit.
- **separate forms:** Each flow has its own form and page.
- **conditional fields:** Show conditional fields only when needed.
- **labels, descriptions:** Every input has a label and description.
- **pending button, spinner:** A control that starts a request shows it and is disabled, and no global cursor rule overrides its wait cursor.
- **field formatting:** Formatting belongs to the field, its rules to the form.
