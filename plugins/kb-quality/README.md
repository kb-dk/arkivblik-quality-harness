# kb-quality plugin

The team's code quality harness from the quality workshop: nine skills (plan-change, quality-gate, conventions, Bruno and Playwright tests, dependency requests and more), five read-only agents (test-critic, security-reviewer, standards-reviewer, kb-reviewer, convention-miner) and hooks that ask before dependency or language changes, deny hard-coded secrets, feed lint errors back and run fast checks before Claude hands back.

Tooling blocks, agents advise, people decide. Configure the hooks per repo in `.claude/kb-quality.json`. See the README at the repository root for install, placeholders and the GitHub setup.
