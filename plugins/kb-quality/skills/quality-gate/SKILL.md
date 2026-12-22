---
name: quality-gate
description: Run the team's quality gate on the current change before a PR. Runs the fast checks, then kb-review (from kb-coding-skills) and the team's review agents in parallel, and sorts their findings into one block / needs-human / warn report.
---

# Quality gate

**Model:** tooling blocks, agents advise, people decide. During the pilot every agent finding is **advisory** (decision 3). Nothing here replaces the human review.

The review itself comes from `kb-coding-skills:kb-review`. This skill adds the repo's tools, the team's agents and the pilot triage. If `kb-coding-skills:kb-review` is not available, say so, give the install command `claude plugin install kb-coding-skills@kb-skills`, and stop. Do not fall back to another review.

## 0. Data gate
Before you read the diff, apply step 1 (Data gate) of `kb-coding-skills:kb-review`. The agents below read the diff too, so the gate comes first. If it says stop, stop here and pass its message on. Do not route around it.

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
Give each the same scope ("review the diff against <base>, uncommitted changes included").
- Start these agents in the background first:
  - `test-critic`
  - `security-reviewer`
  - `standards-reviewer`
  - `kb-reviewer` (the KB self-hosted model; skip and say so if `LM_TOKEN` is not set)
- Then run `kb-coding-skills:kb-review` on the same base. Do not pass `--local`: `kb-reviewer` already covers the KB model. Do not run `ponytail-review` separately; kb-review runs it.

If kb-review stops at its data gate, stop the quality gate too and pass its message on.

kb-review writes its own report and findings panel. Use them as input to step 4; do not make a second findings-panel call.

## 4. Merge the findings
kb-review has already verified its findings; use its verified list. For the agents' findings:
- Drop findings without a concrete failure case.
- Merge duplicates across all reviewers; keep the clearest wording and note which reviewers agreed.

Sort into three groups:
- **Block** - tool failures only (during the pilot).
- **Needs human**
  - every security-reviewer finding;
  - any finding that touches restricted data, auth, the filtered frontend API, dependencies or a new language;
  - kb-review findings with action `ask`;
  - acceptance criteria kb-review marks `missing`, `partial` or `unclear`;
  - a kb-review verdict of `Rework`.
- **Warn** - everything else. Keep kb-review's severity and action (`must` / `should` / `nice`, `fix` / `test` / `skip`) and sort `must` first. Mark kb-review's "Outside this change" findings "(outside change)".

kb-review's `rejected` findings are dropped; count them under "Not checked". A kb-review "Ship" verdict never overrides a needs-human finding.

## 5. Report

```markdown
# Quality gate - <branch> vs <base>

KB review: <verdict> · Data: <data gate outcome> · base `<sha>` → target `<sha>`

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | <criterion from kb-review> | met | file:line |

## Tools
| Check | Result |
|---|---|
| Checkstyle | pass |
| ...        | ...  |

## Block (n)
- file:line - what fails - tool

## Needs human (n)
- file:line - finding - failure case - (security-reviewer, kb-review)

## Warn (n)
- file:line - finding - failure case - (reviewer; kb-review severity and action)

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
