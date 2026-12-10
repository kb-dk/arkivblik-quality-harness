# Working agreement for Claude in this repo

## How you work with us
- Ask before you implement anything. Never fill a gap with an assumption; state every assumption you make.
- Give realistic pros and cons. Skip edge cases that will not happen.
- Be direct. No praise, no softening. Say when an idea is weak.
- Treat a task as a conversation: propose, let us push back, then build. The first answer is rarely the cleanest. Use /plan-change for anything non-trivial.

## Standards
- Backend: Java. Every public method has complete Oracle-style Javadoc, including @param, @return and @throws.
- Frontend: Vue with TypeScript only.
- Comments are for developers: short, and only where the code cannot say it.
- Where a plugin's rule conflicts with these standards, such as ponytail's one-line comments, these standards win.
- Before adding a method, search for one that already does the job and extend it. Do not build a parallel chain.
- Where conventions are unclear, especially in old code, ask. Do not invent a new pattern.
- Before you use a library API you are not sure of, check the version in pom.xml or package.json and look it up with Context7 (resolve-library-id, then query-docs). Do not guess APIs from memory.
- Context7 is an outside service. Queries contain only the library name and a generic question: never code, data, internal names, URLs or secrets.

## Hard rules
- No new dependency. Use what pom.xml or package.json already declares. If one seems needed, stop and run /dependency-request.
- No new language or framework. The team decides languages, not you.
- No hard-coded secrets, tokens or passwords.
- No v-html with unsanitised data. Use [sanitiser].
- Every API call goes through [shared API client], so it carries the auth token.
- Never commit or push unless asked.

## Tests
- Write tests with the change, not after.
- API changes: Bruno integration tests for the response, the error message and rejected input.
- Complex business logic: unit tests.
- New interactable Vue elements: a data-testid and a Playwright test.
- A test must fail when the code is wrong. Never write a test that accepts bad input or mirrors the implementation. Fewer meaningful tests beat many.
- No restricted or production data in test environments.

## Before a PR
Run /quality-gate and put its report in the PR. During the pilot, agent findings are advisory; tool failures block.

## Ownership
The developer who prompts you owns the code. Every change gets a human review.
