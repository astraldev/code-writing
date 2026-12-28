# Command-line tools

Write down the answers that decide something. The general questions still apply.

1. **Who will run this?** A person at a terminal can be asked questions. A script or CI cannot, so a missing flag fails and is named. Show the user both options and let them pick.
2. **Are the command files piling up?** Then they get a `commands/` folder, one file for each, loaded lazily from the entry's `subCommands`. A single command needs no folder. Build each with `defineCommand` from `citty`.
3. **What does the description say that the name does not?** For `deploy`: "Ship the current build to the chosen environment", not "Deploy the app".
4. **Where does a shared argument's type come from?** The CLI library's own type, not `as const`.
