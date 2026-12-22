---
name: plan-change
description: Plan a non-trivial change before writing code. Use at the start of any task that touches more than one file, changes behaviour, adds an API, or where the requirement is unclear. It plans a single change before coding; for a feature that spans several tasks, use `kb-coding-skills:feature-pipeline`.
---

# Plan the change before you build it

The team's working agreement: ask before you implement, never fill a gap with an assumption, and treat the task as a conversation. The first answer is rarely the cleanest.

## Steps

1. **Restate the goal** in one or two sentences. If you can't, ask.
2. **Ask the clarifying questions** that would change what you build. Ask them all at once, numbered. Do not ask about things you can find in the code yourself; read the code first.
3. **List your assumptions** explicitly, one per line, so the developer can correct them.
4. **Find what already exists.** Search for methods, components and utilities that already do part of the job. Prefer extending an existing method over building a parallel chain.
   **Check the libraries you will use.** For any library API in the plan, read its version in `pom.xml` / `package.json` and confirm the API with Context7 (`resolve-library-id`, then `query-docs`). Queries carry only the library name and a generic question, never code or internal names.
5. **Give realistic options** when there is more than one way. For each: what it costs, what it risks, and when you would pick it. Skip edge cases that will not happen. Be direct and say which option you recommend and why.
6. **Durability.** During the pilot everything is durable. Say so in the plan; do not relax standards because a change "looks small".
7. **Write the plan** in this format (from the Karpathy guidelines), one line per step:

   ```
   1. <step> → verify: <the check that proves the step worked>
   2. <step> → verify: <check>
   ```

   A verify step is a concrete check: a test that fails before and passes after, a Bruno request, a Playwright run, a lint rule. "Looks right" is not a check.
8. **Test plan.** Name the tests you will write with the change (see the `bruno-api-tests` and `playwright-tests` skills): unit tests for complex business logic, Bruno for API changes, Playwright and a `data-testid` for new interactable Vue elements.
9. **Stop and wait** for the developer to approve or push back. Do not start implementing in the same turn as the plan.

## Output

```
Goal: ...
Questions:
1. ...
Assumptions:
- ...
Existing code to reuse: path/File.java#method, ...
Options (if any): ...
Plan:
1. ... → verify: ...
Tests: ...
Durability: durable (pilot rule)
```
