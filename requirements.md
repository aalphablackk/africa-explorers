# Africa Explorers — Product Requirements

## Product
Africa Explorers is a Nigerian tourism, membership, community and travel-savings platform prototype for www.africaexplorers.ng.

## Scope
- Visual prototype only; no real backend, authentication, payment gateway, database or banking integration.
- Use clearly identified local demonstration data and frontend state for all demonstrations.
- React + TypeScript + Tailwind CSS + Lucide icons.
- Preserve the existing route structure, photography, animation language, premium travel-magazine design and responsive layouts.

## Information architecture
- Public: `/`, `/about`, `/destinations`, `/destinations/:slug`, `/explorers`, `/explorers/:state`, `/join`, `/login`, `/contact`.
- Member area: `/dashboard`, `/dashboard/profile`, `/dashboard/savings`, `/dashboard/tours`, `/dashboard/past-tours`, `/dashboard/community`.
- Admin: `/admin`.

## State community page structure
Every state and FCT community page uses the same reference structure: History, Geography, Population, People and Culture, Tourism, Past Administrations, Executive Arm, Legislative Arm, Judiciary Arm, Federal Administration and Local Government Administration. Existing verified state descriptions, attractions and local imagery may be shown; historical, population, political, representative and LGA information remains a clearly marked verification placeholder until reliable sources and verification dates are available.

## Confirmed business rules
- There are 37 communities: Nigeria’s 36 states plus the FCT.
- Every member belongs to one state community and has a unique state-based membership code.
- **Platform membership costs ₦6,000 per year.** Confirmed benefits are a membership card, member webpage/profile, mobile updates and an adventure savings account.
- **Direct Platinum membership costs ₦13,000 per year.** It includes all Platform benefits, eligibility for organised tours and additional benefits whose details remain pending confirmation. A Platform-to-Platinum upgrade costs ₦10,000 additional.
- Membership is paid once yearly. Everyone, including the founder, pays to enrol.
- Organised tours are restricted to Platinum members. Members may choose their own destinations through destination discovery and personal travel planning.
- Each community has a State Coordinator and State Auditor role structure. Personnel, contact details and exact permissions are not yet confirmed and must not be invented in the frontend.
- The State Auditor approves or rejects payments. Payment records must distinguish membership fees, savings contributions and tour payments and support pending, approved and rejected statuses.
- Members can maintain personal or family travel savings goals with a destination, target amount, balance, outstanding amount, travel date, contribution history and progress.
- For a family trip, the enrolling member owns and manages the savings account and fronts arrangements for family members. The frontend must not assume separate family accounts or invent withdrawal, transfer or refund rules.
- Membership fees remain separate from savings contributions and tour payments.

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

## Future backend boundary
The frontend is prepared conceptually for Django REST Framework, PostgreSQL and Cloudinary. Implementing authentication, coordinator/auditor workflows, payment processing, notifications, reconciliation and production data remains future backend work.
