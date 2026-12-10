---
name: java-conventions
description: The team's Java backend conventions. Use whenever you write or change Java code in this repo.
---

# Java conventions

## Javadoc (the team standard wins over any plugin)
- Every **public** method has complete Oracle-style Javadoc: a summary sentence, `@param` for every parameter, `@return` for non-void methods, `@throws` for every checked exception and for unchecked exceptions a caller should expect.
- Public classes and interfaces have a class-level Javadoc saying what they are for.
- Where a plugin's rule (for example ponytail's one-line comments) conflicts with this, this standard wins.
- Inline comments are for developers: short, and only where the code cannot say it. No comments that restate the code.

```java
/**
 * Finds the active loan for a patron and item.
 *
 * @param patronId the patron's id; must not be {@code null}
 * @param itemId   the item's barcode
 * @return the active loan, or {@link Optional#empty()} if the item is not on loan to the patron
 * @throws IllegalArgumentException if {@code patronId} is {@code null}
 */
public Optional<Loan> findActiveLoan(String patronId, String itemId) {
```

## Extend, don't duplicate
Before adding a method, search for one that already does the job and extend it.

**The slob example from the workshop:** a value can be `null` in one case. The slob fix adds a new method chain (`findLoanOrNull` → `mapLoanSafe` → ...) next to the existing one. The right fix is one null check (or an `Optional`) in the existing chain, plus a test for the null case.

## Follow the existing pattern
- Use the patterns the surrounding code already uses (layering, naming, exception handling, logging). Where conventions are unclear, especially in old code, **ask**. Do not invent a new pattern.
- No new dependencies (see `/dependency-request`). No new language or framework.

## Library APIs
- Use the version declared in `pom.xml`. Before using an API of Spring, Jackson, JUnit or any other declared library that you are not sure of, look it up with Context7 (`resolve-library-id`, then `query-docs`) for that version.
- Queries carry only the library name and a generic question. Never code, data, internal names or secrets.

## Errors and security
- Error responses never carry stack traces, SQL, internal paths or personal data.
- Validate input at the boundary (controller / API layer). Reject, don't repair, invalid input.
- No hard-coded secrets; read them from configuration.
- Solr queries go through the existing SolrShield limits: `debugQuery` is forbidden and `rows` is capped at 100.

## Tests
- Complex business logic gets unit tests (JUnit) written with the change.
- API changes get Bruno tests (see `bruno-api-tests`), including a Jackson serialisation round-trip for new or changed DTOs.
- A test must fail when the code is wrong.
