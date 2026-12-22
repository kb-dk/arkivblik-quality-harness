# Chronicle of the Beholder

What the "Slay the Beholder" session changed in **kb-quality-harness** (base package `kb-arkivblik-quality-harness.zip`, loaded 2026-12-09 14:51 UTC).
Exported 2026-12-10 12:05 UTC by dev2@building-blocks.online.

The dice set the pace of each fight; the party decided, rule by rule, what was kept, reworded or cut.

## Changed files

| File | Fight | Party | Lines | Enchanted by | Sealed |
|---|---|---|---|---|---|
| `plugins/kb-quality/skills/dependency-request/SKILL.md` | The Phantom Import | Frontend | +0 / −0 | — | dev3@building-blocks.online, 2026-12-10 11:50 |
| `plugins/kb-quality/skills/java-conventions/SKILL.md` | The Slob Chain | Backend | +0 / −0 | dev6@building-blocks.online, dev7@building-blocks.online | dev7@building-blocks.online, 2026-12-10 11:50 |
| `plugins/kb-quality/skills/vue-conventions/SKILL.md` | The v-html Mimic | Frontend | +0 / −0 | — | dev3@building-blocks.online, 2026-12-10 11:52 |
| `plugins/kb-quality/skills/bruno-api-tests/SKILL.md` | The Yes-Man Test | Backend | +0 / −0 | dev4@building-blocks.online | dev7@building-blocks.online, 2026-12-10 11:52 |
| `plugins/kb-quality/skills/playwright-tests/SKILL.md` | The Untested Button | Frontend | +1 / −1 | dev3@building-blocks.online | dev3@building-blocks.online, 2026-12-10 11:55 |
| `plugins/kb-quality/agents/security-reviewer.md` | The Leaky Stacktrace | Backend | +0 / −2 | dev7@building-blocks.online, dev4@building-blocks.online, dev6@building-blocks.online | dev6@building-blocks.online, 2026-12-10 12:01 |
| `repo-templates/CLAUDE.md` | The Slop Beholder | Main quest | +0 / −0 | — | dev7@building-blocks.online, 2026-12-10 12:05 |

## plugins/kb-quality/skills/dependency-request/SKILL.md — The Phantom Import

- Smell: AI picks library X instead of Y: adds a package nobody approved, or one that does not even exist.
- Objective: Fix the Steps so an agent stops before adding a package nobody approved, or one that does not exist.
- Finding: Theme 3: AI picks library X
- Party: Frontend; rolls: dev8@building-blocks.online 4, dev3@building-blocks.online 16, dev8@building-blocks.online 6, dev3@building-blocks.online 10, dev8@building-blocks.online 10, dev3@building-blocks.online 1, dev8@building-blocks.online 2, dev3@building-blocks.online 20
- Enchanted by nobody; sealed by dev3@building-blocks.online at 2026-12-10 11:50 UTC

Review:

- [x] Kept: **Check what is already there.** Read `pom.xml` and/or `package.json`. Search the codeb… (dev3@building-blocks.online)
- [x] Kept: **Check whether plain code is enough.** If the need is under ~50 lines of straightforwa… (dev3@building-blocks.online)
- [x] Kept: **Write the request** below and show it to the developer. Do not edit dependency files. (dev3@building-blocks.online)
- [x] Kept: The developer takes the request to the team (meeting or PR). Only after approval may th… (dev3@building-blocks.online)

```diff
```

## plugins/kb-quality/skills/java-conventions/SKILL.md — The Slob Chain

- Smell: Builds a whole new method chain to dodge one null, and leaves public methods without Javadoc.
- Objective: Fix "Extend, don't duplicate" so an agent adds one null check instead of a new method chain.
- Finding: Slob: method chain instead of a null check
- Party: Backend; rolls: dev2@building-blocks.online 12, dev6@building-blocks.online 15, dev7@building-blocks.online 11
- Enchanted by dev6@building-blocks.online, dev7@building-blocks.online; sealed by dev7@building-blocks.online at 2026-12-10 11:50 UTC

Review:

- [x] Kept: Before adding a method, search for one that already does the job and extend it. (dev7@building-blocks.online)
- [x] Kept: **The slob example from the workshop:** a value can be `null` in one case. The slob fix… (dev6@building-blocks.online)

```diff
```

## plugins/kb-quality/skills/vue-conventions/SKILL.md — The v-html Mimic

- Smell: Renders unsanitised HTML with v-html and calls fetch directly, so the auth token goes missing.
- Objective: Fix the Security rules so an agent never renders unsanitised HTML or bypasses the API client.
- Finding: Security: v-html, API client + token
- Party: Frontend; rolls: dev3@building-blocks.online 2, dev8@building-blocks.online 10, dev3@building-blocks.online 1, dev8@building-blocks.online 3, dev3@building-blocks.online 17, dev8@building-blocks.online 2, dev3@building-blocks.online 7, dev8@building-blocks.online 5, dev3@building-blocks.online 8, dev8@building-blocks.online 6, dev3@building-blocks.online 19, dev8@building-blocks.online 15
- Enchanted by nobody; sealed by dev3@building-blocks.online at 2026-12-10 11:52 UTC

Review:

- [x] Kept: **No `v-html` with unsanitised data.** If HTML must be rendered, pass it through `[sani… (dev3@building-blocks.online)
- [x] Kept: **Every API call goes through `[shared API client]`**, so it carries the auth token. No… (dev3@building-blocks.online)
- [x] Kept: Check user input before sending it: type, length, allowed characters. The backend valid… (dev3@building-blocks.online)
- [x] Kept: Never put tokens or secrets in frontend code or in `localStorage`. (dev3@building-blocks.online)
- [x] Kept: Changes to the filtered frontend API (what data the frontend may see) always need a hum… (dev3@building-blocks.online)

```diff
```

## plugins/kb-quality/skills/bruno-api-tests/SKILL.md — The Yes-Man Test

- Smell: API tests that only check status 200 and happily accept bad input.
- Objective: Fix the table of minimum Bruno tests so a test that only checks status 200 can never pass review.
- Finding: Tests that pass on wrong code
- Party: Backend; rolls: dev7@building-blocks.online 16, dev2@building-blocks.online 5, dev4@building-blocks.online 5, dev6@building-blocks.online 16, dev7@building-blocks.online 18
- Enchanted by dev4@building-blocks.online; sealed by dev7@building-blocks.online at 2026-12-10 11:52 UTC

Review:

- [x] Kept: **Happy path** | The response status, shape and key values are right (dev6@building-blocks.online)
- [x] Kept: **Error message** | The error response has the agreed status and message, and **no sens… (dev6@building-blocks.online)
- [x] Kept: **Rejected input** | Invalid input is rejected (400/422), not silently repaired or acce… (dev6@building-blocks.online)
- [x] Kept: **Auth** | The request without a token, or with the wrong role, is rejected (dev6@building-blocks.online)
- [x] Kept: **Serialisation round-trip** | For new or changed DTOs: what the backend sends is what … (dev6@building-blocks.online)

```diff
```

## plugins/kb-quality/skills/playwright-tests/SKILL.md — The Untested Button

- Smell: Ships buttons and inputs with no data-testid and no Playwright test.
- Objective: Fix the Rules so every Playwright test an agent writes would fail on a broken button.
- Finding: Testing: e2e (Playwright)
- Party: Frontend; rolls: dev8@building-blocks.online 11, dev3@building-blocks.online 18, dev8@building-blocks.online 19, dev3@building-blocks.online 16, dev8@building-blocks.online 15
- Enchanted by dev3@building-blocks.online; sealed by dev3@building-blocks.online at 2026-12-10 11:55 UTC

Review:

- [x] Kept: Use the Playwright version in `package.json`; check unfamiliar APIs with Context7 rathe… (dev3@building-blocks.online)
- [x] Kept: A test must fail when the code is wrong. A test with no `expect` is not a test. (dev3@building-blocks.online)
- [x] Kept: Fewer meaningful tests beat many shallow ones. (dev3@building-blocks.online)
- [x] Reworded: No restricted or production data; use made-up data. → No restricted or production data; use made-up data - unless tests are run against dev s… (dev3@building-blocks.online)

```diff
- - No restricted or production data; use made-up data.
+ - No restricted or production data; use made-up data - unless tests are run against dev servers.
```

## plugins/kb-quality/agents/security-reviewer.md — The Leaky Stacktrace

- Smell: Error responses carry stack traces and SQL; Solr gets debugQuery and unchecked rows.
- Objective: Fix the reviewer’s Rules so every finding comes with a real failure case, and nothing else gets through.
- Finding: Security: error messages, Solr limits
- Party: Backend; rolls: dev7@building-blocks.online 14, dev6@building-blocks.online 3, dev2@building-blocks.online 5, dev4@building-blocks.online 11, dev7@building-blocks.online 14, dev6@building-blocks.online 7, dev2@building-blocks.online 13, dev4@building-blocks.online 20
- Enchanted by dev7@building-blocks.online, dev4@building-blocks.online, dev6@building-blocks.online; sealed by dev6@building-blocks.online at 2026-12-10 12:01 UTC

Review:

- [x] Kept: **No failure case, no finding.** Every finding states the concrete abuse or failure: wh… (dev6@building-blocks.online)
- [x] Cut: **Read the callers and the data flow**, not only the changed lines. Follow the value fr… (dev6@building-blocks.online)
- [x] Cut: End with a **Not checked** line. (dev6@building-blocks.online)

```diff
- 2. **Read the callers and the data flow**, not only the changed lines. Follow the value from where it enters to where it is used.
- 3. End with a **Not checked** line.
```

## repo-templates/CLAUDE.md — The Slop Beholder

- Smell: AI Slop itself: confident, verbose, and never asks before it builds.
- Objective: Both parties agree the Hard rules every repo gets, consistent with every scroll sealed on the way.
- Finding: Working agreement
- Party: Main quest; rolls: dev8@building-blocks.online 1, dev2@building-blocks.online 9, dev3@building-blocks.online 3, dev6@building-blocks.online 8, dev7@building-blocks.online 14, dev4@building-blocks.online 3, dev8@building-blocks.online 8, dev2@building-blocks.online 7, dev3@building-blocks.online 20, dev6@building-blocks.online 13, dev7@building-blocks.online 10, dev4@building-blocks.online 4, dev8@building-blocks.online 20, dev2@building-blocks.online 19, dev3@building-blocks.online 17, dev6@building-blocks.online 15
- Enchanted by nobody; sealed by dev7@building-blocks.online at 2026-12-10 12:05 UTC

Review:

- [x] Kept: No new dependency. Use what pom.xml or package.json already declares. If one seems need… (dev3@building-blocks.online)
- [x] Kept: No new language or framework. The team decides languages, not you. (dev3@building-blocks.online)
- [x] Kept: No hard-coded secrets, tokens or passwords. (dev7@building-blocks.online)
- [x] Kept: No v-html with unsanitised data. Use [sanitiser]. (dev3@building-blocks.online)
- [x] Kept: Every API call goes through [shared API client], so it carries the auth token. (dev3@building-blocks.online)
- [x] Kept: Never commit or push unless asked. (dev7@building-blocks.online)

```diff
```

## Unchanged files

- `.claude-plugin/marketplace.json`
- `docs/decisions.md`
- `docs/traceability.md`
- `GETTING-STARTED.md`
- `plugins/kb-quality/agents/convention-miner.md`
- `plugins/kb-quality/agents/kb-reviewer.md`
- `plugins/kb-quality/agents/standards-reviewer.md`
- `plugins/kb-quality/agents/test-critic.md`
- `plugins/kb-quality/.claude-plugin/plugin.json`
- `plugins/kb-quality/hooks/hooks.json`
- `plugins/kb-quality/hooks/scripts/guard-dependencies.mjs`
- `plugins/kb-quality/hooks/scripts/guard-new-language.mjs`
- `plugins/kb-quality/hooks/scripts/lib.mjs`
- `plugins/kb-quality/hooks/scripts/lint-feedback.mjs`
- `plugins/kb-quality/hooks/scripts/scan-secrets.mjs`
- `plugins/kb-quality/hooks/scripts/stop-checks.mjs`
- `plugins/kb-quality/README.md`
- `plugins/kb-quality/skills/convention-miner/SKILL.md`
- `plugins/kb-quality/skills/disposable-check/SKILL.md`
- `plugins/kb-quality/skills/plan-change/SKILL.md`
- `plugins/kb-quality/skills/quality-gate/SKILL.md`
- `README.md`
- `repo-templates/.claude/kb-quality.json`
- `repo-templates/.claude/settings.json`
- `repo-templates/config/checkstyle/javadoc-checks.xml`
- `repo-templates/config/eslint/kb-quality.eslint.mjs`
- `repo-templates/config/maven/pom-snippets.xml`
- `repo-templates/.github/CODEOWNERS`
- `repo-templates/.github/pull_request_template.md`
- `repo-templates/.github/workflows/quality-backend.yml`
- `repo-templates/.github/workflows/quality-frontend.yml`
- `repo-templates/.mcp.json`

## After the session: 0.2.0

Changed after the export, to fit next to `kb-coding-skills` in the `kb-skills` marketplace:

- `quality-gate` now runs `kb-coding-skills:kb-review` for the code review, including its data gate and acceptance-criteria check, and stops if `kb-coding-skills` is missing. The tools, the team's agents and the Block / Needs human / Warn triage are unchanged.
- `kb-quality` declares `kb-coding-skills@kb-skills` as a dependency.
- Ponytail now comes from `kb-coding-skills`. The template no longer enables the separate `ponytail` plugin; uninstall it if you have it. The bundled ponytail has no hooks and no always-on mode.
- `kb-reviewer` and the `LM_TOKEN` setup are unchanged. The gate does not pass `--local` to kb-review.
- `plan-change` points multi-task features to `kb-coding-skills:feature-pipeline`.
