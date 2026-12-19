# Africa Explorers — Product Requirements

## Product
Africa Explorers is a Nigerian tourism, membership, community and travel-savings platform prototype for www.africaexplorers.ng.

## Scope
- Frontend prototype with no production backend, authentication, database, custody or live payment processing.
- The frontend models the approved Paystack boundary for membership and savings without collecting card details or claiming a completed transaction.
- Use clearly identified local demonstration data and frontend state for all demonstrations.
- React + TypeScript + Tailwind CSS + Lucide icons.
- Preserve the existing route structure, photography, animation language, premium travel-magazine design and responsive layouts.

## Information architecture
- Public: `/`, `/about`, `/destinations`, `/destinations/:slug`, `/explorers`, `/explorers/:state`, `/join`, `/login`, `/member/:token`, `/contact`.
- Member area: `/dashboard`, `/dashboard/profile`, `/dashboard/savings`, `/dashboard/tours`, `/dashboard/past-tours`, `/dashboard/community`.
- Admin: `/admin`.

## State community page structure
Every state and FCT community page uses the same reference structure: History, Geography, Population, People and Culture, Tourism, Past Administrations, Executive Arm, Legislative Arm, Judiciary Arm, Federal Administration and Local Government Administration. Existing verified state descriptions, attractions and local imagery may be shown; historical, population, political, representative and LGA information remains a clearly marked verification placeholder until reliable sources and verification dates are available.

## Confirmed business rules
- There are 37 communities: Nigeria’s 36 states plus the FCT.
- Every member belongs to one state community and has a unique state-based membership code.
- **Platform membership costs ₦6,000.** Confirmed benefits are a membership card, member webpage/profile, mobile updates and an adventure savings account.
- **Direct Platinum membership costs ₦13,000.** It includes all Platform benefits, expected eligibility for organised tours and additional benefits whose details remain pending confirmation. A Platform-to-Platinum upgrade costs ₦10,000 additional.
- Everyone, including the founder, pays to enrol. Renewal cycle, expiry and grace-period rules are not yet confirmed (DEC-002).
- Organised tours are expected to be Platinum-focused, but whether all organised tours are Platinum-only is not yet confirmed. Members may choose their own destinations through destination discovery and personal travel planning.
- Each community has a State Coordinator and State Auditor role structure. Personnel, contact details and exact permissions are not yet confirmed and must not be invented in the frontend.
- State Auditors manage and monitor account records, flag discrepancies and generate reports; they do not approve each membership payment. Exact Auditor permissions are not yet confirmed (DEC-009). Payment records must distinguish membership fees, savings contributions and tour payments, and their statuses come from verified payment results, not Auditor approval.
- Members can maintain personal or family travel savings goals with a destination, target amount, balance, outstanding amount, travel date, contribution history and progress.
- For a family trip, the enrolling member owns and manages the savings account and fronts arrangements for family members. The frontend must not assume separate family accounts or invent withdrawal, transfer or refund rules.
- Membership fees remain separate from savings contributions and tour payments.

## Paystack and financial-record boundaries
- Paystack is the intended payment provider for both membership payments and savings contributions, but they remain separate transaction categories with separate business records.
- A membership payment activates or upgrades membership only after server-side verification. A savings payment becomes a completed contribution only after server-side verification and ledger posting.
- The frontend may show checkout-ready, pending, verified and rejected states based on backend payment verification, but it must not open a live checkout, request card details, claim a payment is verified without backend confirmation or calculate a trusted balance from user input.
- Savings custody, withdrawals, transfers, postponements, deductions and settlement arrangements are not approved frontend rules. The client has confirmed that savings are not withdrawable, that transferring savings costs the original owner 20% and that postponing a trip costs 10% (remainder travel-only). The calculation base, who receives the deductions, the net credit and the accounting remain open (DEC-006, DEC-007), and legal review is outstanding, so the frontend must not calculate or display deductions as final.
- The backend must use idempotent webhook handling, Paystack references, reconciliation records and ledger-derived balances.

## QR-linked public member profiles
- Activated members are intended to receive a unique QR code containing an opaque, non-guessable profile URL or token; the QR must not contain personal information directly.
- The member dashboard and digital card should provide QR display, download and profile sharing. The public profile route should show only approved fields and a clear unavailable state for revoked, inactive or invalid tokens.
- Public profiles must not expose email, phone, address, passwords, savings balance, contribution history, bank information, family/private travel information or identity documents by default.
- The current prototype includes an illustrative QR/profile preview only; token generation, validation, visibility controls, revocation and audit logging remain backend work.

## Demonstration-data rules
- Sample tour cards, dates, prices, availability labels and past-tour financial history must be visibly identified as demonstration, proposed or to be confirmed.
- Sample member records, member counts, dashboard figures, admin statistics and savings records must be visibly identified as illustrative or demonstration data.
- Unconfirmed coordinators, auditors, contact details, permissions and organisational statistics must not be presented as genuine.
- Homepage community cards must use confirmed structural information or clearly neutral explanatory copy, not unsupported membership or trip statistics or invented testimonials.

## UX expectations
- Preserve the premium editorial travel direction: photography-led layouts, generous whitespace and strong hierarchy.
- Keep desktop, tablet and mobile layouts responsive.
- Preserve working navigation, search, filtering, forms, demonstration buttons and the story/destination image motion.
- No empty or lorem ipsum sections and no dead-end navigation.
- Prototype actions must communicate their simulated nature.

## Frontend implementation in the current prototype
- Added a Paystack-ready membership checkout preview to the join confirmation state.
- Added a separate Paystack-ready savings contribution preview to the savings dashboard.
- Added QR display/share/download affordances to the member profile dashboard.
- Added `/member/:token` as a public profile route using privacy-safe demonstration fields.
- Added explicit copy distinguishing frontend preview states from live payment, verification and ledger behaviour.

## Future backend boundary
The frontend is prepared conceptually for Django REST Framework, PostgreSQL, Cloudinary and a shared Paystack integration service with separate membership and savings workflows. Implementing authentication, coordinator/auditor workflows, payment processing, webhook verification, reconciliation, notifications, token security and production data remains future backend work.


## Expanded frontend completion requirements

Before backend integration, the frontend should provide complete public, account and administration journeys using local fixtures. This includes the public website, state directory and reusable state details, membership comparison, events, Made-in-State products, tour catalogue and booking request UI; authentication/support forms; member dashboard pages for membership, profile/card/QR, savings, trips, family travellers, tours, bookings, benefits, transactions and settings; and separate Coordinator, Auditor and National administration previews.

All fixture-backed pages must expose clear loading, empty, unavailable, pending, success and error-style states where those states matter. Preview actions must state when no request, payment, account change or financial update has actually occurred.

## Frontend service boundary

Keep fixture data separate from UI components through service functions. The current offline seam is `src/services/mockServices.ts`. Future services should be replaceable with Django REST API calls for authentication, membership, savings, payments, trips, tours, content and administration. API base URLs belong in environment configuration. Paystack secret keys and all other secrets must remain out of frontend code.

## Expanded route groups

Public additions are `/membership`, `/events`, `/products`, `/tours` and `/tours/:id`. Account-support additions are `/forgot-password`, `/reset-password` and `/verify-email`. Member additions include `/dashboard/membership`, `/dashboard/savings/contribute`, `/dashboard/trips`, `/dashboard/trips/new`, `/dashboard/trips/:id`, `/dashboard/family`, `/dashboard/bookings`, `/dashboard/benefits`, `/dashboard/transactions` and `/dashboard/settings`. Administration includes `/state-admin`. FCT local administration is represented by six Area Councils, not state LGAs.

## Explicit non-goals before backend integration

The frontend must not claim that a user is authenticated, a membership is activated, a payment succeeded, a savings balance changed, a QR token is valid, a permission was granted, a trip was persisted, a booking was confirmed or a deduction was calculated. Those outcomes require backend truth.


## Hardening requirements

The login preview must never automatically create a session or redirect as though authentication succeeded. QR regeneration may expose a local visual acknowledgement for usability testing, but production token generation, revocation and persistence remain backend-owned. Invalid state identifiers must show a not-found state rather than silently substituting another community. Fixture identifiers should use canonical slugs, including `katsina`.

The project should keep deterministic dependency versions and provide a repeatable `npm test` command for fixture and route-manifest checks. These checks do not replace browser, accessibility, API, payment or permission testing.
