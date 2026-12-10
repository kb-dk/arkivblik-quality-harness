---
name: disposable-check
description: Check whether a piece of software is genuinely disposable before anyone relaxes the quality rules for it. DRAFT - during the pilot everything is durable, so this only records the case for later.
---

# Disposable or durable?

> **Pilot rule (decision 1):** during the pilot everything is treated as durable. This skill does not switch any rule off. It produces a written case the team can look at once the pilot ends.

Something may be disposable only if **all** of these are true. Ask the developer each question; do not answer for them.

| # | Check | Why it matters |
|---|---|---|
| 1 | An agent could rebuild it from scratch in a week or two | If it takes longer, it is an asset, not a throwaway |
| 2 | Nothing else depends on it: no other system, job, export or API consumer | Dependants turn "disposable" into "durable by accident" |
| 3 | It holds no data that is expensive to migrate, clean or rebuild | Data outlives code |
| 4 | It has no users with opinions about how it works | Users turn a prototype into a product |
| 5 | It has a named owner who will delete it | Without an owner it will never be deleted |
| 6 | It touches no restricted or personal data | Security rules apply regardless |

## Output

```
Candidate: <name / path>
1 Rebuild in 1-2 weeks: yes/no - <evidence>
2 No dependants: yes/no - <evidence>
3 No expensive data: yes/no - <evidence>
4 No opinionated users: yes/no - <evidence>
5 Named owner: <name or "none">
6 No restricted data: yes/no - <evidence>
Verdict: durable (pilot rule). Case for disposable after the pilot: <one line>
```

Any "no" means durable, even after the pilot.
