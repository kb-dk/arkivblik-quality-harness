---
name: quality-gate
description: Run the team's quality gate on the current change before a PR. Runs the fast checks, then the review agents in parallel, and merges their findings into one block / warn / needs-human report.
---

# Quality gate

**Model:** tooling blocks, agents advise, people decide. During the pilot every agent finding is **advisory** (decision 3). Nothing here replaces the human review.

## 1. Find the change
- Base: `origin/main` unless the developer names another branch.
- `git diff --stat <base>...HEAD` and `git status` (include uncommitted work). If there is no change, say so and stop.

## 2. Run the fast tooling first
Run whatever of these the repo has; read `.claude/kb-quality.json` (`stopChecks`) for the exact commands. Report each as pass / fail / not run.
- Backend: `mvn -q verify` or the configured subset (Checkstyle, JUnit, Enforcer).
- Frontend: ESLint, `vue-tsc --noEmit`, unit tests.
- Secrets: `gitleaks protect --staged` or `gitleaks detect` if installed.
- Dependencies: `npm audit --audit-level=high`, Dependency-Check if configured.
- Bruno: `bru run` for the touched collection folders, if a test environment is available.

A failing tool check is a **block**. Do not ask the agents to re-find what a tool already found.

## 3. Run the reviewers in parallel
Start all of these at the same time, each with the same scope ("review the diff against <base>"):
- `ponytail-review` (from the ponytail plugin) - the base review. Its "Ship" verdict never overrides a needs-human finding.
- `test-critic` agent
- `security-reviewer` agent
- `standards-reviewer` agent
- `kb-reviewer` agent (the KB self-hosted model; skip and say so if `LM_TOKEN` is not set)

## 4. Merge the findings
- Drop findings without a concrete failure case.
- Merge duplicates; keep the clearest wording and note which reviewers agreed.
- Sort into three groups:
  - **Block** - tool failures only (during the pilot).
  - **Needs human** - every security-reviewer finding; anything touching restricted data, auth, the filtered frontend API, dependencies or a new language.
  - **Warn** - everything else from the agents.

## 5. Report

```markdown
# Quality gate - <branch> vs <base>

## Tools
| Check | Result |
|---|---|
| Checkstyle | pass |
| ...        | ...  |

## Block (n)
- file:line - what fails - tool

## Needs human (n)
- file:line - finding - failure case - (security-reviewer, ponytail-review)

## Warn (n)
- file:line - finding - failure case - (reviewer)

## Not checked
- what no tool or reviewer looked at

## For the PR checklist
- [ ] Tests read, and would fail on wrong code
- [ ] Security considered
- [ ] Gate report read
- [ ] App run against real data (large functional change)
- [ ] New dependencies and languages approved
```

Do not fix anything in this skill. Offer to fix the block and warn items afterwards, one at a time.
