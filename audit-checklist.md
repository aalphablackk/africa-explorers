# Africa Explorers audit checklist

Audit date: 17 December 2026

## Routes reviewed

Public routes: `/`, `/about`, `/destinations`, `/destinations/:slug`, `/explorers`, `/explorers/:state`, `/join`, `/login`, `/contact`.

Member routes: `/dashboard`, `/dashboard/profile`, `/dashboard/savings`, `/dashboard/tours`, `/dashboard/past-tours`, `/dashboard/community`.

Administration and runtime: `/admin`, `/manus-routes.json`.

## Refinements completed

- Preserved the existing React + TypeScript + Vite + Tailwind project, route structure, photography, editorial typography, animation language and responsive layouts.
- Added the exact annual membership plans: Platform at ₦6,000/year, Direct Platinum at ₦13,000/year and Platform-to-Platinum upgrade at ₦10,000 additional.
- Limited stated Platform benefits to membership card, member webpage/profile, mobile updates and adventure savings account. Direct Platinum states all Platform benefits, organised-tour eligibility and that additional benefits remain pending confirmation; the Platform-to-Platinum upgrade is ₦10,000 additional and no unconfirmed benefits were invented.
- Clarified that membership is paid once yearly and that everyone, including the founder, pays to enrol. Join and dashboard flows remain frontend-only simulations.
- Kept exactly 37 state/FCT communities and added explicit State Coordinator and State Auditor role placeholders to community and admin surfaces without inventing names, contacts or permissions.
- Replaced unsupported homepage explorer/trip metrics and invented testimonial copy with a truthful 37-community explanation and neutral destination/savings cards.
- Kept illustrative member counts and records clearly labelled as sample/demo data.
- Renamed member-facing Premium terminology to Platinum where a membership tier is represented.
- Made organised tours explicitly Platinum-only and labelled tour dates, costs, availability and past-tour financial history as proposed or demonstration data.
- Added distinct payment lanes for membership fees, savings contributions and tour payments, with State Auditor review language and pending, approved and rejected demo statuses.
- Clarified personal versus family savings ownership: the enrolling member owns/manages the family goal and fronts arrangements for family members. No separate family account or withdrawal rule was invented.
- Preserved member-selected destination discovery and the existing destination routes.
- Added the consistent `Explore {state}` community-page title and 11-part state reference structure across all 37 state/FCT routes, using existing verified tourism content only and explicit verification placeholders for historical, population, government, representative and LGA records.
- Kept the four-image story carousel with local Nigerian imagery, matching captions, manual indicators and reduced-motion-safe behavior.
- Added a Paystack-ready membership checkout preview and a separate Paystack-ready savings contribution preview. Both are visibly frontend demonstrations and do not collect money or card details.
- Added a member dashboard QR identity panel with profile link, print/download affordance and explicit demo-token labelling.
- Added a privacy-safe public member profile route at `/member/:token` with approved-field examples and a clear backend-validation boundary.
- Added handover documentation covering the payment, ledger, QR-token, privacy and backend ownership decisions.

## Intentional prototype limitations

- No real authentication, account recovery, database, custody, banking or transaction processing.
- Paystack is represented as an intended future gateway; membership and savings payment panels are simulated only.
- QR visuals and `/member/:token` use illustrative demo identity data; no production token generation, validation, revocation or visibility controls exist.
- Contact email, telephone details and organisation locations remain marked as unconfirmed/demo information.
- State-specific tourism content and photography are confirmed only for Osun, Oyo, Lagos, Ekiti and Cross River; other state profiles remain clearly marked placeholders.
- Dashboard, admin, membership, member records, counts, tours and savings records are local illustrative data.
- State Coordinator and State Auditor personnel, permissions and approval workflows require backend and organisational confirmation.

## QA executed in this refinement pass

- `npm run build` passed: TypeScript compilation and Vite production build completed successfully.
- `git diff --check` passed with no whitespace errors.
- Production build passed after the Paystack/QR frontend additions.
- HTTP smoke checks returned 200 for all 17 checked URLs, including dynamic examples, the public member profile example and `/manus-routes.json`.
- Route-manifest assertion passed for all 16 declared route definitions, including `/destinations/:slug`, `/explorers/:state` and `/member/:token` templates.
- Source data assertion confirmed 37 state/FCT entries.
- Local image-reference check confirmed all 5 referenced `/public/images` assets exist.
- Earlier responsive screenshot review covered desktop and mobile layouts, including the About story opening. Fresh screenshot capture and browser console inspection were not available in this refinement pass; interactive behavior was checked through source and route behavior.

## Outstanding before backend development

- Confirm Platinum benefits beyond organised-tour eligibility.
- Confirm payment instructions, fee collection, State Auditor permissions, approval rules and any refund/transfer/withdrawal policy.
- Replace mock data with Django REST Framework/PostgreSQL models and Cloudinary-backed media.
- Add real authentication, member onboarding, coordinator/auditor workflows, Paystack checkout/webhook verification, idempotency, ledger reconciliation, notifications and payment receipts.
- Implement secure QR token generation, public-profile visibility controls, revocation/regeneration and audit logging.
- Confirm financial custody, withdrawal, transfer and postponement rules before exposing them in product copy or calculations.


## Latest frontend scope completed

- Added public membership comparison with Platform, Direct Platinum and Platform-to-Platinum pricing, including the ₦16,000 cumulative total when Platform is followed by an upgrade.
- Added public events and Made-in-State product catalogue previews with filters/listing cards and demonstration labels.
- Added public tour catalogue, tour detail and booking-request preview screens.
- Added forgot-password, reset-password and email-verification screens with frontend-only success states.
- Added dashboard membership details, trip planner/detail, family travellers, booking records, Platinum benefits, transaction history and account settings screens.
- Added separate Coordinator and Auditor state-administration previews and preserved the national administration preview.
- Added `src/services/mockServices.ts` so new fixture content is separated from UI components and can be replaced with API services later.
- Added route-manifest entries for all new public, dashboard, auth-support and administration screens.
- Updated FCT local-administration wording to use six Area Councils rather than state LGAs.

## Latest QA executed

- `npm run build` passed after the expanded frontend additions.
- `git diff --check` passed.
- `public/manus-routes.json` is valid JSON and contains 36 declared route definitions.
- The existing 37-state/FCT source assertion remains valid.

## Remaining backend-owned work

- Replace `mockServices` with authenticated Django REST API services and environment-based API configuration.
- Add real registration, login, password reset, email verification and membership activation.
- Add Paystack initialization, server-side verification, idempotent webhooks, receipts and reconciliation.
- Add authoritative savings ledger, third-party contributor attribution, transfer/postponement approval and financial calculations.
- Add persisted trips, travellers, itineraries, bookings, events, products and content workflows.
- Enforce Coordinator, Auditor and National administrator permissions server-side.
- Add QR token generation, validation, visibility enforcement, revocation/regeneration and audit logging.
- Confirm Platinum benefits, Jolly Money rules, provider relationships and organised-tour eligibility before treating mock cards as live policy.


## Final frontend hardening pass

The audit findings were addressed without changing the visual direction. Login no longer redirects or implies a real session; it now reports that the submitted form is a demo-only state. QR regeneration now has a visible local preview response while explicitly deferring token regeneration to the backend. Invalid community slugs now render a not-found state instead of silently showing Osun. Katsina now uses the canonical `katsina` slug. Community announcements are marked proposed/demo content.

Package dependencies are pinned to the versions used by the successful build rather than `latest`. A repeatable `npm test` command now validates the route manifest, the 37 state/FCT fixture entries and the canonical Katsina slug through `scripts/check-fixtures.mjs`.

## Hardening QA executed

- `npm test` passed: 37 state/FCT entries and 36 route definitions validated.
- `npm run build` passed after the hardening changes.
- `git diff --check` passed.
- Existing HTTP route smoke checks remain valid for the 36 declared routes; invalid-state rendering is now handled in the application rather than falling back to Osun.
- No real authentication, payment, QR token regeneration or backend permission was introduced by this pass.


## Alignment with client clarifications (19 December 2026)

The following earlier statements are superseded by docs/open-questions.md:

- "Annual" pricing (₦6,000/year, ₦13,000/year) and "paid once yearly": the renewal cycle is open (DEC-002). Fees are ₦6,000, ₦13,000 and ₦10,000 additional for the upgrade.
- "Organised tours explicitly Platinum-only": whether all organised tours are Platinum-only is open.
- "State Auditor review language and pending, approved and rejected demo statuses": Auditors monitor, flag discrepancies and generate reports; they do not approve each membership payment (DEC-009). Statuses now come from backend verification (pending, verified, rejected).
- Transfer (20%) and postponement (10%) losses are confirmed by the client; calculation and accounting remain open (DEC-006, DEC-007) and are not implemented in the frontend.

Outstanding: confirm renewal cycle, organised-tour eligibility, Auditor permissions and the deduction accounting.
