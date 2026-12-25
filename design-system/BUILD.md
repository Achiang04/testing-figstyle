# Build instructions

Follow these steps in order.

1. **Tokens, then components.** Build the values in `tokens/`, then every component in
   [components.md](components.md), inner components first. **Stop and ask the user to review.**
2. **Group states.** Screens under one heading in [index.md](index.md) are states of one screen:
   implement them as one. The grouping is automatic, so check the PNGs and split any that differ.
3. **Read [flows.md](flows.md).** If a tap or a state is not described, ask. Don't guess.
   Read [warnings.md](warnings.md) too.
4. **Build one screen group at a time**, reusing the components. Build modals with the screen that opens them.
5. **Check every state.** Screenshot it, compare with its PNG, and record pass or fail in
   `figstyle-progress.md` in the project root, outside this folder (a sync overwrites this folder).
6. **Follow the project's own AGENTS.md / CLAUDE.md** for where code goes and how to run and screenshot it.

Done means: every state in index.md is recorded as pass, or as fail with the reason the user accepted.
