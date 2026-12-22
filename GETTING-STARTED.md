# Getting started with the kb-quality harness

There are two paths. The **team lead** sets the harness up once per repo. Each **developer** checks their setup once, then follows the same four steps for every task.

---

## Team lead: set up once (about an hour)

### 1. Release the harness
1. The harness lives at `kb-dk/arkivblik-quality-harness` on GitHub.
2. Tag the version: `git tag v0.2.0 && git push --tags`.

### 2. Add the templates to a project repo
Copy everything in `repo-templates/` into the root of the project repo:

| File | What to do |
|---|---|
| `CLAUDE.md` | Replace `[sanitiser]` and `[shared API client]` with the real names. |
| `.mcp.json` | Adds Context7 for current library docs. Use as is. |
| `.claude/settings.json` | Use as is. |
| `.claude/kb-quality.json` | Check the `stopChecks` commands and folder names (`frontend/`). |
| `.github/CODEOWNERS` | Replace the team handles. |
| `.github/pull_request_template.md` | Use as is. |
| `.github/workflows/*.yml` | Check folder names, Java and Node versions. |
| `config/` | Merge the Checkstyle, ESLint and Maven snippets into your own config. |

Commit and push.

### 3. Turn on the GitHub rules
On `main`, under branch protection:
- Require 1 approval and review from Code Owners.
- Require the checks `quality-backend` and `quality-frontend`.
- Set the repo variable `BRUNO_ENV` once a test environment with made-up data exists.

### 4. Try it before the team does
Open the repo in Claude Code and do one small task (see "Every task" below). Check that:
- editing `pom.xml` makes Claude ask first;
- creating a `.rs` file makes Claude ask first;
- writing `password = "something-real"` is refused;
- `/kb-quality:quality-gate` produces a report.

---

## Developer: check your setup once (about 10 minutes)

1. **Node 18 or later** on your machine (`node --version`). The hooks need it.
2. **Open the repo in Claude Code and trust the folder.** Claude Code offers the `kb-quality` and `kb-skills` marketplaces from `.claude/settings.json`; accept both. If you're not offered them, run:
   ```
   /plugin marketplace add kb-dk/arkivblik-quality-harness
   /plugin marketplace add https://sbprojects.statsbiblioteket.dk/stash/scm/ark/ai-coding-skills.git
   /plugin install kb-quality@kb-quality
   ```
   Installing `kb-quality` also installs `kb-coding-skills`. If you had the separate `ponytail` plugin, uninstall it: `kb-coding-skills` bundles the same ponytail skills.
3. **Check:** `/plugin` lists `kb-quality` and `kb-coding-skills` as enabled and no separate `ponytail`, and `/mcp` lists `context7` as connected.
   - Context7 works without a key. For higher rate limits, get a free key at context7.com/dashboard, export it as `CONTEXT7_API_KEY`, and add `"headers": { "Authorization": "Bearer ${CONTEXT7_API_KEY}" }` to the `context7` entry in `.mcp.json` (do it in a PR, not just locally).
   - Never put code, data, internal names or secrets in a Context7 question.
4. **For kb-reviewer** (optional): export `LM_TOKEN` in your shell from Bitwarden → KB developer collection → mac-studio-ai-api-key. Never paste it into the chat. Without it, the gate skips kb-reviewer and says so.

---

## Developer: every task

### 1. Plan
```
/kb-quality:plan-change
```
Describe the task. Claude asks its questions, lists its assumptions and finds code to reuse, then proposes a plan where every step has a check. Push back, then approve. Claude doesn't build until you do.

### 2. Build
Work as usual. The hooks run by themselves:

| You see | What it means | What to do |
|---|---|---|
| Claude asks before changing `pom.xml` / `package.json` | A dependency needs the team's sign-off | Run `/kb-quality:dependency-request` and take it to the team |
| Claude asks before creating a new file type | A new language is a team decision | Decide with the team, record an ADR |
| An edit is refused as a secret | It looks like a hard-coded secret | Move it to configuration; if it's a false positive, add the path to `secretScanIgnore` |
| Claude fixes lint errors without being asked | The lint hook handed them back | Nothing |
| Claude goes back to fix a failing check before handing back | The stop checks failed | Nothing, or tell it why it can't be fixed now |

When Claude uses a library API, it checks the declared version's docs with Context7 first. If it guesses instead, ask it to look it up.

Write the tests with the change: `/kb-quality:bruno-api-tests` for API changes, `/kb-quality:playwright-tests` for new interactable Vue elements.

### 3. Run the gate
```
/kb-quality:quality-gate
```
Fast tools run first. Then `kb-review` (from kb-coding-skills, with its correctness, ponytail and acceptance-criteria checks) and the team's agents (test-critic, security-reviewer, standards-reviewer, and kb-reviewer if `LM_TOKEN` is set) read the diff in parallel. If the change holds Sensitive data and you are on a cloud model, the gate stops before reading the diff. You get one report sorted into **Block**, **Needs human** and **Warn**. During the pilot, agent findings are advisory; tool failures block.

### 4. Open the PR
Paste the gate report into the PR template, tick the checklist honestly, and ask for review. One human approval and green checks merge it. You own the code.

---

## Other skills

| Command | When |
|---|---|
| `/kb-quality:java-conventions`, `/kb-quality:vue-conventions` | Claude loads these itself; call them to check the rules |
| `/kb-quality:convention-miner` | Old code with unclear conventions; drafts rules for the team to approve |
| `/kb-quality:disposable-check` | Records why something might be disposable later; everything is durable in the pilot |

## When something goes wrong
- **A hook doesn't fire:** run `/plugin` and check `kb-quality` is enabled; check `node --version`.
- **The stop checks take too long:** trim `stopChecks` in `.claude/kb-quality.json` to the fast ones.
- **A rule is wrong for your repo:** raise it with the team and change `CLAUDE.md` or `.claude/kb-quality.json` in a PR (CODEOWNERS will ask the team leads).
