---
name: playwright-tests
description: Write a Playwright test for a new or changed interactable Vue element. Use whenever you add a button, input, form, dialog or other element a user can interact with.
---

# Playwright tests for Vue elements

The test is written **with** the element, not after.

## Steps
1. Give the element a `data-testid` (see `vue-conventions` for naming).
2. Add or extend a spec in the repo's existing Playwright folder, next to the specs for the same feature.
3. Select by test id: `page.getByTestId('loan-renew-button')`. Not by CSS class or text that may change.
4. Test what the user sees happen, not the implementation:
   - the element is visible and enabled when it should be, and disabled when it should be;
   - interacting with it gives the right result (navigation, message, updated value);
   - invalid input shows the error and does not submit.
5. Mock the API only at the network edge (`page.route`) and only when the real backend is not available in the test environment; never mock the component itself.
6. Run the spec and show the result.

## Example

```ts
import { test, expect } from '@playwright/test';

test('renew button renews the loan and shows the new due date', async ({ page }) => {
  await page.goto('/loans');
  const renew = page.getByTestId('loan-renew-button').first();
  await expect(renew).toBeEnabled();
  await renew.click();
  await expect(page.getByTestId('loan-due-date').first()).not.toHaveText('2026-01-01');
  await expect(page.getByTestId('loan-renew-error')).toHaveCount(0);
});
```

## Rules
- Use the Playwright version in `package.json`; check unfamiliar APIs with Context7 rather than guessing.
- A test must fail when the code is wrong. A test with no `expect` is not a test.
- Fewer meaningful tests beat many shallow ones.
- No restricted or production data; use made-up data - unless tests are run against dev servers.
