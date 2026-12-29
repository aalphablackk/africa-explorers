# Africa Explorers — Frontend Handover

## Handover status

This handover describes the frontend implementation on branch `feature/state-community-pages`, currently submitted in pull request [#1](https://github.com/aalphablackk/africa-explorers/pull/1). The branch preserves the existing React + TypeScript + Vite + Tailwind architecture and extends it with the requested state-community, Paystack and QR-profile frontend surfaces.

The application remains a frontend prototype. No production backend, live payment, authentication, ledger, account custody or real member identity has been implemented.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. For a production check:

```bash
npm run build
git diff --check
```

## Implemented frontend scope

### State communities

All 36 states and FCT Abuja are represented in `src/data.ts`. Each `/explorers/:state` page uses the same 11-part reference structure: History, Geography, Population, People and Culture, Tourism, Past Administrations, Executive Arm, Legislative Arm, Judiciary Arm, Federal Administration and Local Government Administration. Verified demonstration tourism content is limited to the approved state profiles; unverified content is labelled as requiring verification.

### Membership and payment preparation

The join confirmation state includes a Paystack-ready membership payment preview. The savings dashboard includes a separate Paystack-ready contribution preview. These controls only transition local UI state to “Pending verification”; they do not open Paystack, collect card details, create a transaction or activate membership.

The intended backend contract is:

1. Create a category-specific pending transaction.
2. Send the user to Paystack checkout.
3. Verify the Paystack reference server-side.
4. Process webhooks idempotently.
5. Activate/upgrade membership, or post a verified savings contribution to the savings ledger.
6. Reconcile the provider record, internal transaction and ledger entry.

Membership payments, savings contributions and tour payments must remain separate records even when they share one Paystack integration service.

### QR member identity

The member dashboard profile includes a QR/share card and a public profile link. The public route is `/member/:token`. The current branch uses a deterministic illustrative QR visual and a demo profile token so the experience can be reviewed without pretending that a real member identity exists.

Production requirements:

- Generate a unique, opaque, non-guessable token after membership activation.
- Encode only the public profile URL/token, never personal information.
- Validate active membership, token status and visibility server-side.
- Allow authorised revocation/regeneration and log sensitive changes.
- Exclude email, phone, address, passwords, savings balances, contribution history, bank details, private family/travel information and identity documents by default.
- Provide an unavailable/inactive profile state for invalid or revoked tokens.

## Files changed for this scope

- `src/App.tsx` — Paystack preview states, payment-status badges, QR visual, dashboard QR card and `/member/:token` public profile route.
- `public/manus-routes.json` — public member profile route registration.
- `requirements.md` — updated Paystack, ledger, QR, privacy and backend-boundary requirements.
- `architecture.md` — integration and handover architecture decisions.
- `audit-checklist.md` — completed frontend additions, limitations and outstanding backend work.
- `HANDOVER.md` — this implementation and backend handover guide.

## Data and content rules

All member, savings, tour, date, price, availability and administrative records remain illustrative. Do not promote demo values to production content. Population, government, representative and LGA content must retain source/year verification requirements. The client has confirmed that savings are non-withdrawable, that transfers cost the original owner 20% and that postponements cost 10% (remainder travel-only). These rules are not implemented or calculated in the frontend because the calculation base, who receives the deductions, the accounting treatment, financial custody and legal review are still outstanding (see docs/open-questions.md: DEC-003, DEC-006, DEC-007).

## Backend handoff checklist

- [ ] Confirm the membership renewal cycle, expiry and grace period (DEC-002).
- [ ] Confirm whether all organised tours are Platinum-only.

- [ ] Confirm Django REST Framework and PostgreSQL entity/schema design.
- [ ] Confirm Paystack account, transaction categories, callback/webhook strategy and settlement arrangement.
- [ ] Implement server-side payment verification and idempotent webhook processing.
- [ ] Separate `PaymentTransaction`, `Membership`, `SavingsContribution` and `SavingsLedgerEntry` records.
- [ ] Calculate savings balances only from verified ledger entries.
- [ ] Confirm State Coordinator and State Auditor permissions. Auditors monitor records, flag discrepancies and generate reports; they do not approve each membership payment (DEC-009).
- [ ] Implement authentication, member onboarding, receipts, notifications and audit logs.
- [ ] Implement secure QR token generation, validation, visibility controls and revocation.
- [ ] Confirm legal/financial rules for custody, withdrawals, transfers, postponements and refunds before exposing them in UI.
- [ ] Replace local mock data with API responses and Cloudinary-backed media.
- [ ] Add end-to-end payment, privacy, permission and responsive QA.

## Verification completed

- `npm run build` passed after the frontend additions.
- `git diff --check` passed.
- Existing route structure, design system, photography, animations and responsive layout direction were preserved.
- The branch remains separate from `main` and is ready for review through PR #1.


## Expanded frontend scope from the latest brief

The frontend now covers the independent pre-backend work for the public website, member experience and administration previews. New public surfaces include `/membership`, `/events`, `/products`, `/tours` and `/tours/:id`. New account-support screens include `/forgot-password`, `/reset-password` and `/verify-email`. The existing state directory and reusable state detail pages remain available for all 36 states and FCT.

The dashboard now includes membership details, savings contribution entry, trip planning and trip detail, family travellers, upcoming tours, booking records, Platinum benefits, transaction history and account settings. The settings surface includes public-profile visibility and QR regeneration affordances while clearly stating that backend permissions enforce the real result. The `/state-admin` preview separates Coordinator and Auditor views without granting local authority.

## Mock service and API handover

New fixture data lives in `src/services/mockServices.ts` rather than inside page components. It exposes API-shaped functions for events, products, trips, bookings, states, destinations and tours. These functions are the replacement seam for Django API calls; pages should continue calling service functions when real endpoints are introduced.

The planned service boundary is:

| Service | Frontend responsibility now | Backend replacement later |
| --- | --- | --- |
| `authService` | Form validation and preview states | Registration, login, reset and email verification |
| `membershipService` | Plan comparison and membership-card preview | Membership records, status and activation |
| `savingsService` | Goal, contribution and payment-state UI | Paystack verification, ledger and receipts |
| `tripService` | Trip planner, traveller and status UI | Trip, traveller and itinerary persistence |
| `tourService` | Catalogue, filters and booking request UI | Availability, eligibility and booking records |
| `contentService` | Events, products, destinations and states | Editorial/content APIs and media |
| `adminService` | Coordinator/Auditor/National preview screens | Role enforcement, reports and audit logs |

No Paystack secret key, authentication secret or production token belongs in this frontend.

## Frontend completion boundary

The screens, navigation, forms, mock interactions, empty/loading-style messaging, responsive layouts and backend replacement seams are now represented. Backend work is still required for identity, permissions, persistence, payment verification, ledger truth, QR token security, notifications, reports and all authoritative financial calculations.


## Final hardening pass

The final acceptance pass corrected several prototype hazards. The login form no longer automatically navigates to the dashboard or suggests that a session exists. It only displays a demo-submission notice. The QR regeneration control now provides a visible local refresh acknowledgement, but still states that secure token generation, revocation and persistence require backend implementation. Invalid state URLs render an explicit not-found state, and the Katsina fixture uses the canonical `katsina` slug.

Dependencies are pinned in `package.json` and `package-lock.json` to the versions used by the verified build. The repository now includes `scripts/check-fixtures.mjs`, exposed as `npm test`, for deterministic checks of the route manifest, 37 state/FCT entries and canonical fixture identifiers.

These changes improve prototype clarity only. They do not create authentication, persistence, payment processing, QR security or authority over state administration.
