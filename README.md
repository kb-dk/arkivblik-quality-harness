# arkivblik-quality-harness

The team's code quality harness for Claude Code, built from the quality workshop.

It is a plugin marketplace with one plugin, `kb-quality`, plus templates for each repo. `kb-quality` depends on `kb-coding-skills` from KB's `kb-skills` marketplace: its `kb-review` does the code review, and it bundles ponytail.

**New here? Start with [GETTING-STARTED.md](GETTING-STARTED.md).**

**Model:** tooling blocks, agents advise, people decide.

## What's inside

```
.claude-plugin/marketplace.json      marketplace "kb-quality"
plugins/kb-quality/
  .claude-plugin/plugin.json
  skills/                            9 skills (slash commands)
    plan-change          clarify, assumptions, options, step → verify plan
    disposable-check     draft only - everything is durable in the pilot
    dependency-request   approval request for a new library
    java-conventions     Javadoc, extend-don't-duplicate, errors, Solr limits
    vue-conventions      TS only, test ids, v-html, shared API client
    bruno-api-tests      response, error message, rejected input, auth, round-trip
    playwright-tests     a test with every interactable element
    quality-gate         tools → kb-review + agents in parallel → block / needs-human / warn
    convention-miner     draft conventions from old code
  agents/                            read-only reviewers
    test-critic, security-reviewer, standards-reviewer,
    kb-reviewer (KB self-hosted model via the gateway), convention-miner
  hooks/hooks.json + hooks/scripts/  Node, no packages
    guard-dependencies   PreToolUse: ask before pom.xml / package.json / lock files / npm install <pkg>
    guard-new-language   PreToolUse: ask before creating a file type not on the allow-list
    scan-secrets         PreToolUse: deny edits that write likely secrets
    lint-feedback        PostToolUse: run ESLint (or your backend lint) on the edited file, hand errors back
    stop-checks          Stop: run the repo's fast checks once before handing back
repo-templates/                      copy into each repo
  CLAUDE.md                          the working agreement
  .mcp.json                          Context7 MCP server (current library docs)
  .claude/settings.json              marketplaces, enabled plugins (kb-quality, kb-coding-skills), Context7 approved, permissions
  .claude/kb-quality.json            hook config: allowed file types, dependency files, lint, stop checks
  .github/                           PR template, CODEOWNERS, backend + frontend workflows
  config/                            Checkstyle Javadoc, ESLint rules, Maven Enforcer / Dependency-Check / PIT
docs/decisions.md, docs/traceability.md
```

## Install

1. The harness lives at `kb-dk/arkivblik-quality-harness` on GitHub. Tag each release (`v0.2.0`).
2. In each project repo, copy `repo-templates/` into the repo root and fill in the placeholders (below).
3. Commit `.claude/settings.json`. Everyone who trusts the repo folder gets both marketplaces (`kb-quality`, `kb-skills`) offered and the plugins enabled. Installing `kb-quality` also installs its dependency `kb-coding-skills`.

To try it locally first, without GitHub:

```bash
claude --plugin-dir ./plugins/kb-quality
# or
/plugin marketplace add ./arkivblik-quality-harness
/plugin marketplace add <path or URL of ai-coding-skills>
/plugin install kb-quality@kb-quality
```

Context7 needs internet access from the developer's machine; its queries carry only library names and generic questions (decision 10).

Requires Node 18+ on the developer's machine (for the hooks).

## Placeholders to fill in

| Placeholder | File(s) |
|---|---|
| `[sanitiser]`, `[shared API client]` | CLAUDE.md, `vue-conventions`, `security-reviewer`, ESLint config |
| `[path/to/shared/api/client]` | `config/eslint/kb-quality.eslint.mjs` |
| `[team]`, `[team-leads]`, `[security-reviewers]` (GitHub team slugs under `kb-dk`) | CODEOWNERS |
| `stopChecks` commands, folder names (`frontend/`, `bruno/`) | `.claude/kb-quality.json`, workflows |
| `allowedExtensions` | `.claude/kb-quality.json` (add a type only after an ADR) |

## Turn on in GitHub
- Branch protection on `main`: 1 approval, require review from Code Owners, required checks `quality-backend` and `quality-frontend`.
- Set the `BRUNO_ENV` repo variable when a test environment with made-up data exists.

## Daily use
- `/kb-quality:plan-change` at the start of a task.
- `/kb-quality:quality-gate` before a PR; paste the report in the PR template.
- The hooks run by themselves. A hook that asks is a prompt to involve the team, not an error.

## Not built yet
- Decision 7: "Testing example catalog" and "Defensive strategies for data when implementing".
- A custom ESLint rule for missing `data-testid` on interactable components (depends on your component set).
