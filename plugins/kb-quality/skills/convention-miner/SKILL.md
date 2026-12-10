---
name: convention-miner
description: Draft coding guidelines from an existing (often old) codebase for the team to approve. Use when conventions are unclear or undocumented. Delegates to the convention-miner agent.
---

# Mine conventions from the codebase

Old code has conventions nobody wrote down. This skill drafts them so the team can **approve, change or reject** them. Nothing it produces is a rule until the team says so.

## Steps
1. Ask the developer which area to look at (module, package, `src/` folder) and which topics matter: naming, layering, error handling, logging, API shape, tests, Vue component structure.
2. Hand the scope to the `convention-miner` agent.
3. Show the draft. Every proposed convention must cite **at least three** places in the code where it is followed, and list counter-examples.
4. Mark each as **consistent** (followed almost everywhere), **mixed** (two competing patterns; the team must pick one) or **unclear**.
5. Save the draft only where the developer says (suggestion: `docs/conventions/<area>.md`, status `draft`).

The team approves the draft in a meeting or PR. Approved conventions can then move into CLAUDE.md or the `java-conventions` / `vue-conventions` skills.
