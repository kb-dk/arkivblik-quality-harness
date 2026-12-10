---
name: vue-conventions
description: The team's Vue and TypeScript frontend conventions. Use whenever you write or change frontend code in this repo.
---

# Vue + TypeScript conventions

## Language
- TypeScript only: `<script setup lang="ts">` in components, `.ts` for everything else. No new `.js` files.
- No `any` unless a comment says why. Type props and emits.

## Interactable elements
- Use the team's fixed set of interactable components (buttons, inputs, selects, links, dialogs) from the existing component library. Do not hand-roll a new button.
- Every new interactable element gets a `data-testid` and a Playwright test written with it (see `playwright-tests`).
- `data-testid` naming: `<feature>-<element>-<purpose>`, e.g. `loan-renew-button`.

## Library APIs
- Use the version declared in `package.json`. Before using an API of Vue, Vue Router, Pinia, Playwright or any other declared library that you are not sure of, look it up with Context7 (`resolve-library-id`, then `query-docs`) for that version.
- Queries carry only the library name and a generic question. Never code, data, internal names or secrets.

## Security
- **No `v-html` with unsanitised data.** If HTML must be rendered, pass it through `[sanitiser]` first. ESLint `vue/no-v-html` blocks this in CI.
- **Every API call goes through `[shared API client]`**, so it carries the auth token. No raw `fetch` or a new `axios` instance.
- Check user input before sending it: type, length, allowed characters. The backend validates too; the frontend check is for the user.
- Never put tokens or secrets in frontend code or in `localStorage`.
- Changes to the filtered frontend API (what data the frontend may see) always need a human security review.

## Style
- Follow the existing component structure and naming in the folder you are working in. Where it is unclear, ask.
- Comments are short and only where the code cannot say it.
- No new dependencies (see `/dependency-request`).

> Replace `[sanitiser]` and `[shared API client]` with the real names in this repo's CLAUDE.md.
