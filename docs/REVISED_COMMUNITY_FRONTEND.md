# Revised community frontend — review branch

## Decision record — 2027-01-02
Source: client reply supplied by project owner and owner-approved prospect registration image/workflow.
Confirmed navigation: About Us, Contact Us, Join Our Club, Meet Our Club Members, Explore Nigeria. The last three each select one of 36 states + FCT; exploration then selects a town. Explore Nigeria progresses through state → town → places → place detail. One primary community on registration; other community selections are recorded as interests until multi-membership rules are agreed. No payment required to create a prospect account, enter dashboard, fill profile, explore, plan trips, manage demo travellers or save tour interest. Activation and real entitlement remain backend-owned.

## What changed
- Five-item public navigation, login action, featured communities, distinct state selectors with search/region filter. Legacy routes remain accessible.
- /join/:state initial prospect form includes name, sex, residence, occupation/workplace, WhatsApp/email, social handle, tourism services, places travelled, savings interests, other state interests, proposed sign-up date and referral.
- Four savings interests appear immediately on dashboard as awaiting discussion; the user can request discussion, add interests, and see an agreed plan when assigned by staff. A clearly labeled in-session staff-assignment simulation supports frontend review; no financial account is created. No real data transmission, credentials, verification email or persistent registration. UI demo in memory only.
- /members/:state contains only sample profiles actually assigned to that state; /members/:state/:code validates state and code. No fabricated membership per state. Legacy demo QR token is constrained.
- /explore/:state/:town lists searchable local places; /explore/:state/:town/:place validates all three path segments and renders the place detail with back-links. Starter town/district names and place coverage are incomplete; unmapped towns show an empty state. State-level events, products and tours remain separate, not a substitute for town places.
- Account context defaults to unpaid; registration enters shared dashboard; edit profile, plan own trip, family travellers, save tour interest, view benefits and savings options. No unrelated sample balances or card on unpaid routes. Paid sample mode explicitly reachable from login and retains legacy sample dashboard for regression review. Exiting preview clears prospect context; refresh clears demo state.
- Membership and tour screens no longer display proposed prices; arrangements are discussed privately. No public product prices either. Existing paid sample ledger figures are illustrative savings activity, not advertised prices. No financial state changes. Real authentication and profile storage deferred.
- Existing brand tokens, type and photos retained; applied Alpha Design Intelligence AGENTS guidelines for semantic links/forms, clear focus, fluid grids, mobile-first and responsive touch targets.

## Deferred / open
- Owner confirmed no displayed pricing; privately agreed membership and plan terms, eligibility, renewal, account verification and survival of previous savings/Jolly Money/trip requirements remain to be finalized. No assumption of paid rights or bank/account issuance.
- Complete verified town, LGA, destination, shop, event, hotel and tour content remains editorial work. No town photos fabricated. Campaign support/video, full benefits fulfilment, actual shop payments, admin CRUD and payment integrations remain pending.
- Detailed profile may later need emergency, identification, health, consent and benefits fields using secure collection only. No secret/sensitive data requested by the new demo.
- Paid demo remains illustrative; not a security boundary. Backend must enforce all ownership, eligibility and staff authorization. No production deployment.

## Backend direction
Proposed independent resources: users/profiles, prospect applications, community memberships, community-interest links, states with stable IDs, towns with state FK and compound unique slug, places with required town FK and unique town/slug, published public biographies with opt-in, events, products, tours, trip drafts, travellers, booking interests, savings interests, discussion requests, staff-assigned savings plans (private agreed terms), payment attempts, verified memberships/card entitlements. Separate profile-completion state from payment status; an unpaid authenticated account has general access. Payment confirmation server side only. Validate private vs public fields, prevent state/code mismatch, implement staff state scope. Update B02–B05 and B07–B13 after client scope signoff.

## Review
Run npm ci, npm test, npm run build, npm run dev. Optional Playwright smoke script: start npm run preview -- --host 127.0.0.1; supply PLAYWRIGHT_MODULE (installed playwright-core module path) and CHROMIUM_PATH (installed Chromium binary) and run node scripts/review-smoke.mjs. PREVIEW_URL defaults to http://127.0.0.1:4173.
Test desktop/mobile, all three directories, invalid nested routes, prospect registration, profile updates, trips, family, tour interest, savings options, no financial activity, paid sample mode, SPA refresh, and no overflow. Do not use real personal information.

## Worklog
2027-01-02: read existing main requirements/route manifest and Alpha Design Intelligence guidance; isolated implementation for branch review; revised frontend source and fixture tests. See final verification below.
- Verification: npm ci (network-enabled retry) succeeded; npm test passed 37 state/FCT fixtures, 43 manifest routes, all 37 town seeds and four savings categories; npm run build passed (TypeScript + Vite).
- Local Chromium browser smoke passed at desktop 1280 and mobile 390: all five desktop navigation labels, 37 entries across each selector, search, Osun → Osogbo, invalid town, empty Lagos member list, Osun biography, initial unpaid registration and profile edit, own trip, tour interest, savings options, no transactions, mobile navigation and no horizontal overflow on the six tested routes. No uncaught runtime errors. This is not exhaustive cross-device or live Firebase acceptance. System Chromium wrapper was unavailable; used installed headless Chromium package for the test.
- No backend, payment, merge, deployment, or paid provider operation performed.

## Owner clarification — follow-up
The client-facing flow is registration → dashboard (unpaid access) → selected savings interests → discussion with club → staff adds agreed savings plan → plan appears in members’ dashboard. Do not display prices or make presumed fee/payments a gate. Assignment in the current preview is explicitly a simulation, not a permission model. Real assignment must be scoped to authorized club staff and use an auditable API with separate membership and savings status.

Exploration hierarchy: Nigeria → state/FCT → town/district → places → individual place. Existing places are reused only where an explicit town mapping is present. Additional editorial location references: [Nike Art Foundation](https://nikeartfoundation.com/contact-ekaabo/), [Freedom Park Lagos](https://www.freedomparklagos.com/), [University of Ibadan Zoological Garden](https://zoogarden.ui.edu.ng/about-us-0), [FCT Millennium Park](https://www.fcta.gov.ng/ova_por/millennium-park-abuja/), [Tour Nigeria Abuja](https://tournigeria.gov.ng/abuja/). Confirm access and opening arrangements before visits; no complete town/place inventory is claimed.

Follow-up validation: fixture checks passed (37 state/FCT entries and 44 routes); production build passed; browser smoke passed on desktop and mobile with state-town-place navigation, invalid parent/child rejection, place search, no advertised prices, new prospect dashboard, discussion request, simulated assignment, overview persistence within session, and existing trip/tour/profile/transaction journeys. No deployment or live payment performed.
