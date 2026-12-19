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

## Intentional prototype limitations

- No real authentication, account recovery, database, banking, payment gateway or transaction processing.
- Membership application and payment submission are simulated only.
- Contact email, telephone details and organisation locations remain marked as unconfirmed/demo information.
- State-specific tourism content and photography are confirmed only for Osun, Oyo, Lagos, Ekiti and Cross River; other state profiles remain clearly marked placeholders.
- Dashboard, admin, membership, member records, counts, tours and savings records are local illustrative data.
- State Coordinator and State Auditor personnel, permissions and approval workflows require backend and organisational confirmation.

## QA executed in this refinement pass

- `npm run build` passed: TypeScript compilation and Vite production build completed successfully.
- `git diff --check` passed with no whitespace errors.
- HTTP smoke checks returned 200 for all 17 known concrete routes, including dynamic examples and `/manus-routes.json`.
- Route-manifest assertion passed for all 16 declared route definitions, including `/destinations/:slug` and `/explorers/:state` templates.
- Source data assertion confirmed 37 state/FCT entries.
- Local image-reference check confirmed all 5 referenced `/public/images` assets exist.
- Earlier responsive screenshot review covered desktop and mobile layouts, including the About story opening. Fresh screenshot capture and browser console inspection were not available in this refinement pass; interactive behavior was checked through source and route behavior.

## Outstanding before backend development

- Confirm Platinum benefits beyond organised-tour eligibility.
- Confirm payment instructions, fee collection, State Auditor permissions, approval rules and any refund/transfer/withdrawal policy.
- Replace mock data with Django REST Framework/PostgreSQL models and Cloudinary-backed media.
- Add real authentication, member onboarding, coordinator/auditor workflows, notifications and payment reconciliation.
