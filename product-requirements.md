# Product Requirements Document (PRD)

**Status:** Updated from latest client clarifications; remaining decisions are listed in [Open Questions](open-questions.md).  
**Product:** Africa Explorers  
**Coverage:** Nigeria — 36 states and FCT

## 1. Product vision

Provide a central digital platform through which people can discover Nigerian destinations, join a national and state-based community, access membership benefits, save towards personal or family adventures and participate in organised tours.

## 2. User groups

- Public visitor and prospective member.
- Platform member.
- Platinum member.
- Non-member savings contributor.
- State Coordinator.
- State Auditor.
- National administrator and finance/operations staff.
- Tour manager and support/content staff (roles to be confirmed).
- Family travellers listed by a member; individual profiles are not required by default, except where visa processing requires them.

## 3. Core capabilities

### 3.1 Public discovery
Present the organisation, destinations, state tourism information, events, tours, membership options and contact information. Content ownership and moderation workflow remain to be agreed.

### 3.2 Registration, membership and cards
Support Platform membership at ₦6,000, direct Platinum membership at ₦13,000 and a ₦10,000 additional fee for upgrading from Platform to Platinum. The client confirmed the upgrade price is deliberately higher overall to encourage direct Platinum registration.

Every registered member receives a card. The issuer is not yet selected: Zenith Bank is being explored, but a dedicated card company is also under consideration due to pricing. Card type, personalisation, fulfilment and provider integration remain open.

### 3.3 Member profile
Maintain member identity and contact details, membership code, state community, occupation, workplace, travel history and biography where required and approved. Apply data minimisation and privacy controls.

### 3.4 State communities and roles
Provide communities for all 36 states and the FCT. Each has a Coordinator and Auditor. The Auditor manages/monitors account records, flags discrepancies and generates reports. Exact permissions and Coordinator duties remain to be approved.

### 3.5 Savings and contributions
Every member receives a unique savings account/virtual-account arrangement. Both Platform and Platinum members can save and manage their own trips. Non-members may contribute to a member's savings. Savings are not withdrawable under the current client instruction.

A transfer to another person results in a 20% loss to the original owner. Postponing a trip results in a 10% loss, and the remaining money must be used for travel only. Calculation bases and deduction accounting remain open; do not implement guessed rules.

### 3.6 Family travel
The member who owns the savings account manages family trip arrangements and provides the traveller list. Family members do not need their own platform profiles unless visa processing requires them. Collect only necessary traveller details and protect them appropriately.

### 3.7 Platinum benefits and rewards
Platinum benefits include the discount-card programme, Jolly Money, quarterly state catalogue, WhatsApp community, specialised savings/reward account, Afrocentric souvenirs/arts rewards and personalised savings webpage. Jolly Money starts one month after registration and runs for 11 consecutive months. The client stated a monthly minimum of ₦100 and maximum of ₦100,000, with a monthly draw to decide the ultimate-prize winner. The exact award/draw model is unresolved.

### 3.8 Tours
Both Platform and Platinum members can manage their own trips. Earlier client information stated organised platform tours are for Platinum members; confirm whether every organised tour is Platinum-only. Support tour details, capacity, pricing, eligibility, booking, participant lists and operational updates after rules are agreed.

### 3.9 Notifications
WhatsApp mobile updates are part of Platform membership; Platinum includes a WhatsApp community. Provider, consent, group privacy, moderation, templates and costs need agreement. Email/SMS/in-app alerts are not yet confirmed.

### 3.10 Administration and reporting
Provide state-level Auditor tools for account monitoring, discrepancy flags and report generation. National oversight, finance reconciliation and Coordinator permissions require an approved access matrix.

## 4. Non-functional expectations

- Security: authentication, least privilege, secure secrets and protected personal/financial data.
- Integrity: auditable financial records and traceable adjustments.
- Reliability: prevent duplicate payment processing and duplicate webhook effects.
- Privacy: collect only necessary personal and traveller data; define retention/access rules.
- Accessibility: responsive interfaces across common mobile and desktop devices.
- Maintainability: documented APIs, automated tests, migrations and deployment procedures.
- Observability: structured logs, error monitoring and operational audit trails.

## 5. Acceptance approach

Each feature needs agreed user stories, testable acceptance criteria, role-based scenarios, negative cases and evidence. Financial workflows require reconciliation and edge-case tests before live use.

## 6. Provisional release sequence

1. Discovery, business rules and UX approval.
2. Public website and tourism content.
3. Identity, membership, cards and state administration.
4. Membership payment integration and reconciliation.
5. Savings, virtual-account integration and contribution ledger.
6. Transfer/postponement rules and family travel.
7. Platinum benefits and provider integrations.
8. Tours, reporting, security hardening and production readiness.

Sequence depends on client priorities, provider readiness and legal/compliance review.
