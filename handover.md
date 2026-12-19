# Africa Explorers — Project Handover

## 1. Project identity

- Name: Africa Explorers.
- Repository: https://github.com/aalphablackk/africaexplorers
- Frontend demonstration: https://theafricaexplorers.web.app/
- Current stage: discovery and frontend prototype.
- Documentation branch: `docs/project-foundation`.

## 2. Project summary

Africa Explorers is a Nigeria-wide tourism, membership, savings, rewards and travel-management platform covering all 36 states and the FCT.

## 3. Confirmed business rules

### Membership
- Platform membership: ₦6,000.
- Direct Platinum membership: ₦13,000.
- Platform-to-Platinum upgrade: ₦10,000 additional; total paid across both stages is ₦16,000.
- The higher upgrade cost is intentional and encourages direct Platinum registration.
- Every registered member receives a card.
- Renewal rules remain open.

### Savings and trips
- Every member receives a unique savings account/virtual-account arrangement.
- Both Platform and Platinum members can save and manage personal trips.
- Non-members may contribute to a member's savings.
- Savings are not withdrawable under the current client instruction.
- Transfer to another person causes the original owner to lose 20%.
- Postponing a trip causes the owner to lose 10%; remaining money must be used for travel only.
- Family members do not need platform profiles by default. The account owner supplies the traveller list; visa processing may require individual traveller records.

### Rewards and cards
- Jolly Money starts one month after registration and runs for 11 consecutive months.
- The stated amount is at least ₦100 and at most ₦100,000 per month.
- A monthly draw determines the ultimate-prize winner. The exact award model remains unresolved.
- Zenith Bank is being explored for card provision/customisation; a dedicated card company is also under consideration because of pricing.

### Administration
- Every state/FCT has a Coordinator and Auditor.
- State Auditors manage/monitor accounts, flag discrepancies and generate reports.
- Auditors are not assigned approval of every membership payment.

## 4. Current implementation status

The deployed website is an initial frontend demonstration. It must not be described as a complete production system. Authentication, backend APIs, database persistence, real payment processing, savings ledger, virtual accounts, card issuance, discount network, Jolly Money payouts and automated communication integrations are not confirmed as implemented.

## 5. Current technical proposal

React + TypeScript + Tailwind frontend; Django REST Framework backend; PostgreSQL database; Cloudinary for media. Hosting and third-party providers remain subject to review.

## 6. Critical risks and dependencies

1. Savings fund custody, bank product and regulatory model are not fully documented.
2. Bank API documentation and sandbox access are pending.
3. Card issuer is not selected; discount-network coverage must be verified.
4. Jolly Money draw, eligibility, funding and payout rules need definition.
5. The 20% transfer and 10% postponement calculations and accounting need definition.
6. Auditor and Coordinator permissions need an approved access matrix.
7. Membership renewals and tour eligibility need confirmation.
8. Family traveller and visa-data handling needs a privacy design.
9. Scope, schedule, budget, acceptance and support terms need commercial agreement.

## 7. Immediate next steps

1. Update the decision log as the client answers the remaining priority questions.
2. Obtain the bank's virtual-account API documentation, sandbox access and settlement/reconciliation specifications.
3. Compare Zenith Bank and alternative card-provider proposals, including card type, cost, API and fulfilment.
4. Obtain written Jolly Money draw, eligibility, funding and payout rules.
5. Approve the 20% transfer and 10% postponement accounting policies.
6. Approve the Coordinator/Auditor permission matrix.
7. Hold a workflow discovery session covering membership, contributions, savings, trips, family travellers and tours.
8. Finalise PRD, architecture, acceptance criteria and phased estimate.
9. Agree written statement of work, milestones, budget, change control and IP ownership before full implementation.

## 8. Handover checklist

- [ ] Membership renewal and lifecycle rules approved.
- [ ] Jolly Money rules and funding approved.
- [ ] Card issuer and discount provider selected.
- [ ] Bank virtual-account technical integration documented.
- [ ] Savings custody and compliance model approved.
- [ ] Transfer and postponement rules fully specified.
- [ ] Auditor and Coordinator permissions approved.
- [ ] Family/visa traveller data requirements approved.
- [ ] Scope, milestones, commercial terms and acceptance criteria agreed.
- [ ] Production security, backup and support plans approved.

## 9. Repository conventions

- Keep work on feature branches; do not develop directly on the default branch.
- Use pull requests for review and integration.
- Never commit credentials, API keys, customer records or real financial data.
- Update the decision log and relevant documents whenever the client changes a requirement.
- Label prototype/demo content clearly.
