# kb-quality plugin

The team's code quality harness from the quality workshop: nine skills (plan-change, quality-gate, conventions, Bruno and Playwright tests, dependency requests and more), five read-only agents (test-critic, security-reviewer, standards-reviewer, kb-reviewer, convention-miner) and hooks that ask before dependency or language changes, deny hard-coded secrets, feed lint errors back and run fast checks before Claude hands back.

`quality-gate` uses `kb-review` from `kb-coding-skills` (a dependency, from the `kb-skills` marketplace) for the code review, and adds the repo's tools, the team's agents and the pilot triage.

Tooling blocks, agents advise, people decide. Configure the hooks per repo in `.claude/kb-quality.json`. See the README at the repository root for install, placeholders and the GitHub setup.
