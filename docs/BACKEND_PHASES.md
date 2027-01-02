# Backend implementation roadmap (proposed)

Start only after frontend verification and approval. Django REST Framework + PostgreSQL are proposed, not yet installed here. Each phase needs migrations where applicable, tests, API docs, permissions, worklog and acceptance evidence.

| Phase | Scope | Exit gate |
|---|---|---|
| B01 | Project foundation, environment, PostgreSQL, CI | Repeatable setup and tests |
| B02 | Identity, registration, login, recovery | Authentication and abuse tests |
| B03 | State communities and roles | 37 communities; cross-state access denied |
| B04 | Tourism content | Published content and admin authorization |
| B05 | Membership lifecycle | Private agreed terms, staff authorization and approved renewal policy |
| B06 | Membership payments | Signed callbacks, idempotency, receipts |
| B07 | Digital identity and cards | Privacy, revocation, issuer agreement |
| B08 | Ledger | Immutable entries, reversals, reconciliation |
| B09 | Savings and bank integration | Sandbox, custody approval, verified deposits |
| B10 | Transfers and postponements | Approved deduction accounting, invariant tests |
| B11 | Trips and travellers | Ownership and privacy tests |
| B12 | Tours and bookings | Capacity, concurrency, cancellation policies |
| B13 | Benefits and Jolly Money | Approved funding, eligibility and draw rules |
| B14 | Administration and audit | Scoped reports, discrepancy workflow |
| B15 | Notifications and workers | Retry, deduplication, consent |
| B16 | Frontend API integration and security | End-to-end tests and negative cases |
| B17 | Production readiness | Staging acceptance, backups, monitoring, sign-off |

No live money handling until legal/compliance, custody and provider requirements are approved. No merge or deployment without approval. Follow open-questions.md and roadmap-and-acceptance.md.

## Revised frontend inputs — 2027-01-02
B02: create an authenticated prospect account independently of membership payment; profile completion is not a payment gate. B03–B04: state → town/district → place directory with mandatory valid parent keys, public member biographies (opt-in), content ownership, pagination and state/town filtering. B05–B07: private terms and renewal agreed before live checkout; card/benefit entitlements derive from verified payment, not client state. B09: four savings interests do not create a virtual account; discussion request and authorized staff assignment precede plan visibility and any contributions; product/provider eligibility remains open. B11–B12: unpaid user can create permitted planning drafts and express tour interest; entitlement and booking confirmation under approved server rules. See REVISED_COMMUNITY_FRONTEND.md.

B04 acceptance: nested place detail, state/town parent validation, published-only filtering, empty towns, stable URLs. B05/B09 acceptance: unpaid access remains intact; no public price; separate interest, discussion and staff-assigned plan records; user can read own plans but cannot assign or modify agreed terms; staff actions are audited. Verified contribution ledger remains independent.
