---
paths:
  - 'apps/**/repos/**'
  - 'apps/**/*.repo.ts'
  - 'apps/product/**'
  - 'libs/entities/**'
  - 'libs/schemas/**'
  - 'libs/configuration/**'
---

# Database

- Follow existing TypeORM and MongoDB conventions.
- Handle ObjectId and document operations correctly.
- Consider concurrent updates, data consistency, and database performance.
- Do not assume relational database features are supported by MongoDB.
- Never write raw SQL unless requested

## Client-Supplied Values Before Persisting

- Keep the request schema/DTO as the FE sends it. Do not remove or rename FE fields to enforce this rule.
- Treat client input as untrusted. Trust only raw inputs (e.g. `unitPrice`, `quantity`, `vatRate`). Never trust derived values the FE may send (e.g. `total`, `vatAmount`, `totalAmount`, `subtotal`).
- Recompute every derived value on the server, in the service or mapper, before writing to the database. Overwrite any FE-sent value; never merge or compare with it.
- Money: round to 2 decimals with one shared helper, at one defined step. Stored totals must equal exactly what PDFs, payment providers (Stripe) and responses use. Read these from the stored document; do not recompute them in another place.
- Validate raw inputs at the boundary (e.g. non-negative price, positive integer quantity) when the schema allows it.
- Prefer server-owned sources (e.g. product service) over client values when they exist.
