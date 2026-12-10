---
name: dependency-request
description: Write a request for the team to approve a new or upgraded dependency. Use when a library seems needed, or when the dependency hook stops an edit to pom.xml, package.json or a lock file.
---

# Request a dependency

The team decides dependencies, not the agent (theme 3). A new library must be agreed in a meeting or a PR before it is added.

## Steps

1. **Check what is already there.** Read `pom.xml` and/or `package.json`. Search the codebase for an existing library or utility that already does the job. If one exists, use it and stop here. Use Context7 (`resolve-library-id`, then `query-docs`) to check whether a library you already declare can do the job at its current version.
2. **Check whether plain code is enough.** If the need is under ~50 lines of straightforward code, say so: that is usually better than a dependency.
3. **Write the request** below and show it to the developer. Do not edit dependency files.
4. The developer takes the request to the team (meeting or PR). Only after approval may the change be made, by the developer or by you on their explicit instruction.

## Request template

```markdown
## Dependency request: <groupId:artifactId or package name> <version>

**Goal:** what we need it for, in one sentence.
**Where:** which module / app.
**Already available?** What pom.xml / package.json already has, and why it is not enough.
**Alternatives considered:** plain code, existing library X, library Y - with one line each on why not.
**Duplicated functionality:** does it overlap with something we already use? (e.g. a second HTTP client, a second date library)
**Security:** known CVEs (npm audit / Dependency-Check), licence, maintainer activity, last release date, transitive dependencies it pulls in.
**Size and reach:** bundle size (frontend) or transitive count (backend).
**Exit:** how hard it would be to remove later.
**Decision:** _to be filled in by the team_ - approved / rejected, by whom, date, link.
```

Context7 queries carry only library names and generic questions. Never paste credentials, internal URLs with tokens or restricted data into the request.
