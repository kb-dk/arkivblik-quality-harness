# Decisions baked into the harness

| # | Decision | Where it lives |
|---|---|---|
| 1 | Everything is durable during the pilot | `disposable-check` is a draft only; PR template |
| 2 | Java and Vue/TS by default; other languages case by case, recorded as an ADR | `guard-new-language` hook asks; `allowedExtensions` |
| 3 | AI review is advisory during the pilot; tool failures block | `quality-gate`, all reviewer agents |
| 4 | Governance sets severity thresholds; until then critical and high block | `npm audit --audit-level=high`, Dependency-Check `failBuildOnCVSS=7` |
| 5 | Restricted data goes to a separate security review (ASVS findings workshops); changes to the filtered frontend API are needs-human | `security-reviewer` |
| 6 | Build on `kb-coding-skills` from KB's `kb-skills` marketplace: `kb-review` is the base review and runs its bundled `ponytail-review` (v5.3.3); no separate slop reviewer; the Javadoc standard wins over ponytail's comment rule | `settings.json`, `plugin.json`, `quality-gate`, CLAUDE.md |
| 7 | Open: "Testing example catalog" and "Defensive strategies for data when implementing" | not built yet |
| 8 | Short human checklist in the PR template | `.github/pull_request_template.md` |
| 9 | GitHub: CODEOWNERS, PR template, branch protection (1 human approval + required checks) | `.github/` |
| 10 | Context7 gives Claude current docs for the declared library versions. It is an outside service: queries carry only library names and generic questions, never code, data, internal names or secrets | `.mcp.json`, CLAUDE.md, skills, `standards-reviewer` |

The verifier model: **tooling blocks, agents advise, people decide.**
