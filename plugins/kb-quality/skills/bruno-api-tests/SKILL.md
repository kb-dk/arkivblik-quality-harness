---
name: bruno-api-tests
description: Write Bruno integration tests for an API change. Use whenever an endpoint is added or its request, response, validation or errors change.
---

# Bruno API tests

Write the tests **with** the change, not after. Put them in the repo's Bruno collection next to the existing requests for the same resource; follow the folder and environment layout already there.

## Every API change gets at least these

| Test | What it proves |
|---|---|
| **Happy path** | The response status, shape and key values are right |
| **Error message** | The error response has the agreed status and message, and **no sensitive details** (no stack trace, SQL, internal path, personal data) |
| **Rejected input** | Invalid input is rejected (400/422), not silently repaired or accepted |
| **Auth** | The request without a token, or with the wrong role, is rejected |
| **Serialisation round-trip** | For new or changed DTOs: what the backend sends is what Jackson reads back (field names, dates, enums, nulls) |

## Example (`.bru`)

```
meta {
  name: Renew loan - rejects unknown item
  type: http
  seq: 3
}

post {
  url: {{baseUrl}}/api/loans/renew
  body: json
  auth: bearer
}

auth:bearer {
  token: {{token}}
}

body:json {
  { "itemId": "does-not-exist" }
}

tests {
  test("rejects unknown item with 404", () => {
    expect(res.status).to.equal(404);
  });
  test("error message leaks nothing internal", () => {
    const body = JSON.stringify(res.body);
    expect(body).to.not.match(/Exception|at [a-z]+\.|SELECT |\/home\/|\/opt\//i);
  });
}
```

## Rules
- Unsure of Bruno's test or scripting API? Look it up with Context7 rather than guessing.
- A test must fail when the code is wrong. Do not assert only `status == 200`.
- Never accept bad input in a test to make it pass.
- Tokens come from the Bruno environment (`{{token}}`), never written into the file.
- No restricted or production data in test environments; use made-up data.
- Run the collection with the Bruno CLI (`bru run <folder> --env <env>`) and show the result.
