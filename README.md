# Africa Explorers

A Nigeria-wide tourism, membership, savings, rewards and travel-management platform covering the 36 states and the Federal Capital Territory (FCT).

> **Project status:** Discovery and prototype stage. The deployed frontend is a demonstration, not a production financial or membership system. Confirmed client instructions are separated from decisions still awaiting definition.

## Start here

**[Africa Explorers — Project Overview and Action Plan](docs/AFRICA_EXPLORERS_PROJECT_OVERVIEW.md)** is the shareable plain-language briefing. It explains the product, membership, savings, cards, rewards, roles, risks and next steps.

## Product vision

Africa Explorers aims to help people discover tourism opportunities across Nigeria, join national and state-based communities, plan personal or family adventures, save towards trips, access member benefits and participate in organised tours.

## Membership pricing

| Option | Fee |
|---|---:|
| Platform membership | ₦6,000 |
| Direct Platinum membership | ₦13,000 |
| Upgrade from Platform to Platinum | Additional ₦10,000 |
| Total after joining Platform then upgrading | ₦16,000 |

The client confirmed that the higher upgrade total is intentional and encourages direct Platinum registration. Renewal and expiry rules remain open.

## Latest confirmed direction

- Everyone pays the applicable fee to join, including the founder.
- Every registered member receives a card. Zenith Bank is being explored, but a card company is also under consideration due to pricing.
- Jolly Money starts one month after registration and runs for 11 consecutive months. The stated monthly amount ranges from ₦100 to ₦100,000; a monthly draw determines the ultimate-prize winner. Exact award/draw mechanics remain open.
- Every member receives a unique savings account/virtual-account arrangement. The client has already indicated a bank partnership; API documentation and sandbox access are the outstanding technical items.
- Non-members may contribute to a member's savings.
- Both Platform and Platinum members can save and manage their own trips.
- Savings are not withdrawable under the current client instruction.
- Transfer to another person causes the original owner to lose 20%; postponing a trip causes the owner to lose 10%, and the remaining balance must be used for travel only. Calculation and accounting details remain open.
- Family members do not need profiles by default. The account owner supplies the traveller list; visa processing may require individual traveller records.
- Each state/FCT has a Coordinator and Auditor. State Auditors manage/monitor account records, flag discrepancies and generate reports.
- Membership fees go directly to the company's main account.

## Proposed technical direction

- Frontend: React, TypeScript and Tailwind CSS.
- Backend: Python and Django REST Framework.
- Database: PostgreSQL.
- Media: Cloudinary (proposed).
- Hosting and payment, bank-account, card, discount-network and messaging providers: to be selected and validated.

This is a proposed direction, not a final architecture decision.

## Documentation

- [Shareable project overview and action plan](docs/AFRICA_EXPLORERS_PROJECT_OVERVIEW.md)
- [Project brief](docs/project-brief.md)
- [Product requirements document](docs/product-requirements.md)
- [Business requirements and scope](docs/business-requirements.md)
- [Membership and benefits](docs/membership-and-benefits.md)
- [Savings and financial workflows](docs/savings-and-financial-workflows.md)
- [Roles and permissions](docs/roles-and-permissions.md)
- [Proposed system architecture](docs/system-architecture.md)
- [Roadmap and acceptance approach](docs/roadmap-and-acceptance.md)
- [Open questions and decision log](docs/open-questions.md)
- [Project handover](docs/handover.md)

## Important limitations

No live payment processing, bank integration, savings ledger, virtual account, card issuance, discount network, Jolly Money payout or WhatsApp automation should be considered implemented merely because it appears in the product concept or frontend prototype. These require confirmed business rules, provider agreements, security design, compliance review and testing.

## Working principles

1. Treat client-confirmed requirements separately from assumptions and proposals.
2. Do not invent financial rules or silently resolve open questions.
3. Keep financial movements auditable through an immutable transaction history.
4. Apply least-privilege access to member and financial information.
5. Agree scope, deliverables, acceptance criteria, commercial terms and change control before full implementation.
6. Keep production credentials and personal/financial data out of Git.
