# Africa Explorers — Architecture & Design

## Technical architecture
- Vite-powered React + TypeScript single page application.
- Tailwind CSS with a small global token layer in `src/index.css`.
- `react-router-dom` route map for public, community, dashboard and admin views.
- Local mock data modules provide states, destinations, members, tours, savings and announcements.
- Shared layout primitives: public header/footer, dashboard shell, admin shell, section headings, cards, buttons and badges.
- Frontend state only: search/filter state, tabs, form submission banners, non-authenticated demo form states, demo edit mode, Paystack checkout states and QR/profile preview states.
- `public/manus-routes.json` lists all routable pages and dynamic templates.


## Updated integration boundaries

### Paystack
Paystack is the intended gateway for membership payments and savings contributions. The frontend deliberately presents two separate lanes: membership payment/upgrade and savings contribution. Both are checkout-ready demonstrations only. A future shared payment service should create category-specific transactions, redirect to Paystack, verify the result server-side, reject duplicate webhook processing and write separate membership or savings records. Payment status must remain distinct from savings ledger balance and from tour payments.

### QR member identity
The dashboard and digital membership card are designed to display an opaque QR-linked profile identity. The current QR is a deterministic illustrative visual, not a live scannable identity. Production QR tokens must be non-guessable, validated server-side, revocable, privacy-scoped and logged. The public profile route should expose approved fields only and never expose savings or private contact information.

### Backend handover boundary
The frontend does not own payment custody, webhook verification, financial reconciliation, account permissions, profile-token security or withdrawal policy. Those decisions belong to the Django REST Framework/PostgreSQL backend and require confirmed financial, legal and organisational rules before implementation.

## Design exploration
1. Coastal editorial journal — a sea-and-sand travel magazine with soft serif headlines and documentary photography (0.07).
2. Forest atlas — a premium Nigerian field guide with strong forest-green blocks, warm paper surfaces and gold cartographic accents (0.06).
3. Modern cultural salon — an art-forward community platform with deep charcoal, framed photography and bolder geometric typography (0.08).

## Chosen direction: Forest atlas

### Design movement
Contemporary African editorial travel design: part field guide, part member club.

### Core principles
- Let imagery carry place and emotion; keep copy concise and confident.
- Use an atlas-like rhythm: framed media, ruled dividers, location labels and sectional signposts.
- Balance warm paper surfaces with deep forest anchors so the experience feels premium, grounded and trustworthy.
- Favor intentional asymmetry and generous whitespace over dense dashboard grids.

### Color philosophy
Deep forest green `#123C32` anchors trust, belonging and the landscape. Warm sand `#F4EFE5` behaves like a tactile paper stock. Muted gold `#C59B54` signals curation and membership without feeling flashy. Charcoal `#17211F` gives editorial weight; sage `#E6EDE7` makes data surfaces feel calm.

### Layout paradigm
A layered field guide: wide image-led hero blocks, offset content rails, slender eyebrow labels, ruled dividers and occasional full-bleed color bands. Dashboard pages reuse the same editorial frame rather than switching to a generic SaaS grid.

### Signature elements
- Explorer marker: a small gold compass/asterisk mark used next to labels and in the wordmark.
- Atlas rule: thin horizontal dividers with compact uppercase location metadata.
- Photo frames: destination photography is cropped with low-radius corners and subtle inset borders.
- Atlas navigation: centered route families open on hover or focus into a dark glass panel; each item swaps in its own local destination image and short editorial description.

### Interaction philosophy
Interactions should feel like opening pages in a travel journal: soft lifts, understated color shifts, clear focus rings and inline confirmation rather than noisy modals. Search/filter controls should feel tactile and immediate.

### Animation
Use quiet, editorial motion rather than decorative effects: the homepage hero crossfades between four existing destination images with a slow documentary zoom, the story page uses one restrained scroll-expanding image moment containing a four-image local carousel, the active slide has a compact progress control, and below-the-fold sections reveal once as the reader reaches them. Supporting hover transitions remain in the 160–240ms ease-out range, and every motion layer respects `prefers-reduced-motion`. The landing-page chrome stays intentionally minimal.

### Business-rule boundaries
The frontend presents Platform at ₦6,000, Direct Platinum at ₦13,000 and a Platform-to-Platinum upgrade at ₦10,000 additional (renewal cycle to be confirmed), 37 state/FCT communities, member-selected destination discovery, organised tours whose Platinum-only eligibility is still to be confirmed, and savings goals. Membership fees, savings contributions and tour payments are separate concepts; demo payment records show pending, verified and rejected states that come from backend verification, not Auditor approval, and no money is processed. State Auditors monitor records, flag discrepancies and generate reports. State Coordinator and State Auditor profiles are placeholders until personnel, permissions and workflows are confirmed. Counts, member records, tour details and financial history are explicitly illustrative.

### Typography system
Use `DM Sans` for all interface/body copy and `Playfair Display` for large editorial headlines. Eyebrows use compact uppercase DM Sans with letter spacing. H1 is 56–72px desktop and 40–48px mobile; body is 16–18px with 1.6 line height; dashboard numbers are 28–36px.

### Brand essence
Africa Explorers is Nigeria's member-powered field guide to discovering the country together. Personality: curious, grounded, welcoming.

### Brand voice
Headlines are invitational and specific, never generic. CTAs sound like an invitation to move, not a software action.
Examples: “Make room for the road ahead.” / “Find your people in every state.”

### Wordmark & logo
A compact compass-star mark sits before a high-contrast `Africa Explorers` wordmark. The mark is built from four directional ticks and a small gold center, suggesting orientation and shared movement.

### Signature brand color
Deep forest green `#123C32` is the ownable signature color, used for the wordmark, primary buttons and section anchors.


## Expanded frontend structure

The frontend remains a route-driven React application, but the independent work is now organized into four experience families:

- Public website: home, about, membership, destinations, states, events, local products, tour catalogue and contact.
- Account and member dashboard: login/support screens, overview, profile/card/QR, membership, savings, trips, family travellers, tours, bookings, benefits, transactions and settings.
- Administration previews: national administration at `/admin` and role-separated state administration at `/state-admin`.
- Backend replacement seams: local fixture access through `src/services/mockServices.ts`.

New pages deliberately use existing primitives such as `PageTitle`, `Button`, `Field`, `ProfileField`, `PaymentStatus`, `MockNotice`, cards, tables and responsive layout utilities. This keeps the new workflows visually consistent with the forest-atlas direction instead of introducing a second dashboard design language.

### Service replacement strategy

Page components should call service functions and render loading, empty, error and success states around the result. The current `mockServices` module returns local fixtures synchronously so the prototype works offline. When Django is available, the same functions should become asynchronous API calls using an environment-configured base URL. Secrets, Paystack secret keys and permission decisions must remain server-side.

### State content rule

The reusable state page remains a content-safe template. FCT uses its six Area Councils in the local-administration section rather than presenting FCT as a state with LGAs. State-specific population, history, political office-holder, representative and LGA/Area Council facts remain source-verification work.

## Hardening decisions

Prototype forms are deliberately non-navigating when their outcome would imply backend authority. Login, payment, contribution, booking and account-support forms can show local preview states, but their copy must identify that no server-side result occurred. Error states are rendered at the route boundary for invalid community identifiers so an unknown state cannot inherit another state's content.

QR controls are UI affordances only until the backend supplies opaque tokens and revocation endpoints. The local QR refresh acknowledgement exists to prove the interaction is wired without pretending to rotate a production credential. `scripts/check-fixtures.mjs` provides a small deterministic guardrail for fixture count, route metadata and canonical identifiers; it complements, rather than replaces, browser and integration tests.
