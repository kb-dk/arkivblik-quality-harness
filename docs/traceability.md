# From workshop notes to harness

| Workshop theme / concern | Harness piece | Kind |
|---|---|---|
| Ask before implementing; no assumptions; realistic pros and cons; be direct | CLAUDE.md "How you work with us", `plan-change` | Guidance |
| Disposable or durable? | `disposable-check` (draft), decision 1 | Guidance |
| Standards: Javadoc, TS only, short comments | CLAUDE.md, `java-conventions`, `vue-conventions`, Checkstyle, ESLint, `standards-reviewer`, `lint-feedback` hook | Block (tool) + advise |
| AI picks library X instead of Y | `guard-dependencies` hook, `/dependency-request`, CODEOWNERS, Maven Enforcer | Ask + block |
| AI uses outdated or invented library APIs | Context7 (`.mcp.json`), CLAUDE.md, `plan-change`, conventions skills, `standards-reviewer` | Guidance + advise |
| AI writes a language we can't read (the Rust dilemma) | `guard-new-language` hook, decision 2 | Ask |
| Slob: a new method chain instead of one null check | `java-conventions`, `standards-reviewer` (parallel chains), `kb-review` (`kb-coding-skills:ponytail-review`) | Advise |
| Old code with unclear conventions | `convention-miner` skill + agent | Draft for team |
| Testing at unit, integration (Bruno) and e2e (Playwright) level | `bruno-api-tests`, `playwright-tests`, CI jobs | Block (tool) |
| Tests that pass on wrong code / accept bad input | `test-critic`, PIT / Stryker as evidence | Advise |
| Security: v-html, API client + token, input checks, error messages, Solr limits | ESLint rules, `security-reviewer`, `scan-secrets` hook, gitleaks | Block (tool) + needs-human |
| Hard-coded secrets | `scan-secrets` hook (deny), gitleaks, permissions deny on `.env` | Block |
| Known-vulnerable dependencies | npm audit, Dependency-Check | Block |
| What the gate must stop | `quality-gate` report: block / needs-human / warn | Process |
| The developer owns the code; human review | CLAUDE.md "Ownership", PR checklist, branch protection | People decide |
