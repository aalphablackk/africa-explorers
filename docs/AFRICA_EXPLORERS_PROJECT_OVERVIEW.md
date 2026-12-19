# Africa Explorers — Project Overview and Action Plan

**Document purpose:** A plain-language briefing for anyone joining, reviewing, advising on or delivering the Africa Explorers project.  
**Status:** Discovery and prototype stage. This document reflects client clarifications received on 18 December 2026.  
**Repository:** https://github.com/aalphablackk/africaexplorers

---

## 1. What is Africa Explorers?

Africa Explorers is a Nigeria-wide tourism, membership, savings, rewards and travel-management platform. It is intended to cover all 36 states and the Federal Capital Territory (FCT).

The platform will help people discover destinations and tourism experiences, join a national and state-based community, access member benefits, save towards personal or family trips, and participate in organised tours.

The public website is expected to include the organisation's home, about and contact pages; membership information; destinations; tours; state communities; events; local products; and member-facing areas.

## 2. Who will use it?

- **Visitors:** Explore destinations, tours and membership information.
- **Platform members:** Join the platform, receive a member card and WhatsApp updates, save towards and manage personal trips.
- **Platinum members:** Receive Platform features plus additional benefits and rewards.
- **Non-member contributors:** Contribute to a member's savings account without necessarily joining the platform.
- **State Coordinators:** Coordinate their state community. Exact permissions still need approval.
- **State Auditors:** Manage/monitor account records, flag discrepancies and generate reports.
- **Family travellers:** Are listed and managed by the member who owns the trip/savings account. They do not need separate platform profiles by default, except where visa processing requires individual records.
- **National administrators and operations staff:** Provide national oversight; exact roles and permissions still need approval.

## 3. Membership and pricing

| Option | Fee | Meaning |
|---|---:|---|
| Platform membership | ₦6,000 | Entry-level membership |
| Direct Platinum membership | ₦13,000 | Join directly as Platinum |
| Upgrade from Platform to Platinum | ₦10,000 additional | A Platform member pays an additional ₦10,000 to upgrade |
| Total after joining Platform then upgrading | ₦16,000 | ₦6,000 + ₦10,000 |

The client confirmed that the higher total for upgrading is intentional. It is designed to encourage people to register directly as Platinum members.

Every person must pay the applicable fee to become a member, including the founder. Membership renewal frequency, expiry and grace-period rules still need confirmation.

## 4. Member cards and Platinum benefits

Every registered member—Platform or Platinum—receives a card.

The client is exploring Zenith Bank for providing and customising the cards but considers its pricing high. A dedicated card company is also being considered. The provider has not been selected. The exact distinction between a payment/debit card, discount card and membership identity card must be confirmed.

Platinum benefits described by the client include:

1. Access to a discount-card programme intended to cover more than 10,000 retail outlets and service providers across Nigeria. The provider and coverage must be verified.
2. **Jolly Money:** begins one month after registration and runs for 11 consecutive months. The stated monthly amount ranges from a minimum of ₦100 to a maximum of ₦100,000. A monthly draw determines who wins the ultimate prize.
3. A state membership catalogue delivered to the member's doorstep for four consecutive quarters.
4. Access to a WhatsApp community with updates about state events, destinations, made-in-state products and discount locations.
5. A specialised savings/reward account for adventure savings, with Afrocentric souvenirs and arts as rewards.
6. A personalised webpage for monitoring savings.

**Important Jolly Money clarification still needed:** Does every eligible Platinum member receive a monthly amount within the ₦100–₦100,000 range and the draw awards an additional ultimate prize, or does the draw select who receives the monthly award? Eligibility, funding, payout and missed-month rules must also be documented before building it.

## 5. Savings and travel rules

These are the client's latest instructions:

- Every member receives a unique savings account/virtual-account arrangement.
- Both Platform and Platinum members can save towards and manage their own trips.
- A non-member may contribute to a member's savings.
- Savings are not withdrawable under the current client instruction.
- If an account is transferred to another person, the original owner loses 20% of the money.
- If a trip is postponed, the owner loses 10% of the money.
- After postponement, the remaining balance must be used for travel only.
- The member who owns the account manages family travel arrangements and supplies the list of travellers.
- Family members do not need platform profiles by default. Individual traveller records may be needed if visa processing requires them.

### Financial rules that must not be guessed

The client has confirmed the 20% and 10% losses, but has not yet defined the calculation and accounting details. Before implementation, confirm:
- The amount used to calculate each deduction.
- Who receives or retains each deduction.
- The net amount credited after a transfer.
- Whether transfers can be reversed.
- Whether postponement can happen more than once and whether cancellation is different.
- What qualifies as an allowed travel expense.
- How failed deposits, mistaken payments, disputes, refunds, fraud, death, account closure and platform shutdown are handled.

## 6. Bank and payment arrangements

The client has already indicated a bank partnership and that the bank said it could help open virtual accounts. The existence of a bank partner is therefore known; the outstanding work is technical and operational.

When integration begins, obtain:
- Bank/provider API documentation.
- Sandbox/test credentials and access.
- Virtual-account creation and member-mapping process.
- Deposit notification/webhook documentation.
- Transaction status, settlement and reconciliation reports.
- Fees, limits, reversal rules, support contacts and contractual requirements.

Membership fees are paid directly to the company's main account. Do not assume savings funds are held in that same account. The bank/provider and client must document who legally holds savings funds, how funds are safeguarded and how reconciliation works.

## 7. State administration

Each state and the FCT is expected to have:
- A **Coordinator**, responsible for state community coordination. Exact system permissions remain to be agreed.
- An **Auditor**, who manages/monitors account records, flags discrepancies and generates reports.

The Auditor is not described as approving every individual membership payment. The system should provide traceable records and audit history. The client still needs to approve the exact Auditor access, reporting, reconciliation and escalation permissions.

## 8. Current project and technical status

A frontend demonstration is available at: https://theafricaexplorers.web.app/

The project is currently in discovery/prototype stage. The demonstration must not be treated as proof that backend functionality or financial integrations are live.

The current technical direction is a proposal:
- Frontend: React, TypeScript and Tailwind CSS.
- Backend: Python and Django REST Framework.
- Database: PostgreSQL.
- Media: Cloudinary, subject to confirmation.
- Hosting and all financial/card/messaging providers: to be selected and reviewed.

No live savings ledger, bank virtual-account integration, payment processing, card issuance, discount network, Jolly Money payout or automated WhatsApp service should be promised until implemented, tested and approved.

## 9. What needs to be done next?

### Priority 1 — Close business rules
- [ ] Confirm membership renewal, expiry and reactivation rules.
- [ ] Define the Jolly Money draw, eligibility, funding and payout.
- [ ] Define the 20% transfer and 10% postponement calculations and accounting.
- [ ] Confirm whether all organised tours are Platinum-only.
- [ ] Define cancellation, refund, failed-payment and dispute rules.

### Priority 2 — Confirm partners and compliance
- [ ] Obtain the bank's virtual-account API documentation and sandbox access.
- [ ] Document savings fund custody, settlement and reconciliation.
- [ ] Compare Zenith Bank with alternative card companies on card type, cost, API and fulfilment.
- [ ] Verify the discount merchant network and its coverage.
- [ ] Obtain qualified legal/compliance review of non-withdrawable savings, fund custody and deductions.

### Priority 3 — Approve operating roles and workflows
- [ ] Approve Coordinator permissions.
- [ ] Approve Auditor access, discrepancy workflow and reporting.
- [ ] Map member registration, payment, upgrade and card fulfilment.
- [ ] Map savings contributions, transfers and postponements.
- [ ] Map personal trips, family traveller lists and visa-related data.
- [ ] Map organised tour booking and eligibility.

### Priority 4 — Agree delivery
- [ ] Finalise product requirements and system architecture.
- [ ] Define testable acceptance criteria for each feature.
- [ ] Agree phased deliverables, timeline, budget and payment milestones.
- [ ] Agree support, maintenance, change control, data ownership and intellectual property.
- [ ] Begin production implementation only after the scope and commercial terms are approved.

## 10. Main risks to manage

1. **Financial custody and compliance:** The platform must not casually take custody of member savings or present itself as a bank/wallet. The bank/provider and legal operating model must be clear.
2. **Unspecified deductions:** The 20% and 10% rules affect customer money. The exact calculation and accounting must be explicit and transparent.
3. **Rewards funding:** Jolly Money requires a funded, auditable and fair draw/payout process.
4. **Provider dependency:** Cards, virtual accounts, discounts and messaging depend on external providers, pricing, contracts and APIs.
5. **Personal data:** Member profiles and family/visa traveller details require access controls, consent and retention rules.
6. **Scope and commercial risk:** A project of this breadth needs agreed phases, deliverables, acceptance criteria, payment milestones and change control before full development.

## 11. Supporting project documents

- [Project brief](project-brief.md)
- [Business requirements](business-requirements.md)
- [Product requirements document](product-requirements.md)
- [Membership and benefits](membership-and-benefits.md)
- [Savings and financial workflows](savings-and-financial-workflows.md)
- [Roles and permissions](roles-and-permissions.md)
- [Proposed system architecture](system-architecture.md)
- [Roadmap and acceptance](roadmap-and-acceptance.md)
- [Open questions and decision log](open-questions.md)
- [Project handover](handover.md)

---

**How to use this document:** Share this overview with a team member, technical adviser or project stakeholder to explain what Africa Explorers is, what the client has confirmed, and what remains to be decided. Use the linked detailed documents for implementation-level requirements.