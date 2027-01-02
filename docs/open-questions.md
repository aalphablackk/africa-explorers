# Open Questions and Decision Log

This document separates client-confirmed statements from unresolved decisions. Update it whenever the client provides a new instruction. Do not silently turn assumptions into requirements.

## A. Priority decisions still required

### Membership
- [ ] Confirm whether fees are annual, one-time or another renewal cycle.
- [ ] Define renewal, grace period, expiry, suspension and reactivation.
- [ ] Define application approval, identity checks and payment verification.
- [ ] Confirm exact Platform profile/dashboard features and whether savings tools are identical across tiers.
- [ ] Confirm whether all organised tours are Platinum-only.

### Jolly Money
- [ ] Clarify whether every eligible Platinum member receives a monthly amount between ₦100 and ₦100,000, with a separate ultimate-prize draw, or whether the draw selects the monthly award recipient.
- [ ] Define eligibility, draw method, winner verification, funding source, payout method, timing, public record and dispute process.
- [ ] Define treatment of missed months, membership expiry and members who upgrade during the 11-month period.
- [ ] Confirm whether Jolly Money is cash, account credit or travel-restricted credit, and any tax/terms responsibilities.

### Cards and discount network
- [ ] Choose Zenith Bank or another card company as issuer/provider.
- [ ] Confirm whether card is a payment/debit card, discount card, membership ID card or combination.
- [ ] Confirm whether Platform and Platinum cards differ.
- [ ] Obtain provider pricing, API documentation, sandbox, fulfilment/replacement process and support terms.
- [ ] Verify the discount network and the claim of 10,000+ outlets/providers.

### Savings and financial operation
- [ ] Confirm the bank/provider product, API documentation, sandbox access, virtual-account creation and transaction notification process. The existence of a bank partnership is already known; do not re-ask whether a bank partner exists.
- [ ] Confirm the legal entity/provider holding savings funds and the custody/settlement model.
- [ ] Confirm the 20% transfer deduction base, recipient's net credit, deduction beneficiary, recipient eligibility and reversibility.
- [ ] Confirm the 10% postponement deduction base, deduction beneficiary, postponement limits and timing.
- [ ] Define what happens when a trip is cancelled rather than postponed.
- [ ] Define the permitted travel-only uses of remaining savings.
- [ ] Confirm contributor identity, anonymous contributions, receipts and mistaken-payment handling.
- [ ] Define failed deposits, reversals, disputes, fraud, death, account closure and platform shutdown.
- [ ] Confirm whether members can have multiple concurrent savings goals.
- [ ] Obtain legal/compliance review of non-withdrawable savings and deductions.

### State administration
- [ ] Define Coordinator permissions and state content responsibilities.
- [ ] Define Auditor access to individual transactions vs aggregate reports.
- [ ] Confirm whether Auditors can reconcile, annotate, export, escalate and close discrepancy cases.
- [ ] Identify who approves financial adjustments, refunds and reversals.
- [ ] Define national Auditor/finance oversight and FCT arrangements.

### Family travel and visas
- [ ] Define traveller information collected from the account owner.
- [ ] Define when visa processing requires individual traveller records/profiles.
- [ ] Define consent, privacy, access and retention for family traveller data.

### Operations and integrations
- [ ] Identify card, discount, WhatsApp and rewards providers.
- [ ] Confirm destination/event/content ownership and moderation.
- [ ] Define customer support and incident escalation.
- [ ] Agree production hosting, backups, monitoring and data-protection responsibilities.

## B. Confirmed client statements

- [x] Coverage: 36 states and FCT.
- [x] Each state has a Coordinator and Auditor.
- [x] Everyone pays to join, including the founder.
- [x] Platform membership costs ₦6,000.
- [x] Direct Platinum membership costs ₦13,000.
- [x] Upgrade from Platform to Platinum costs an additional ₦10,000; the higher total is intentional to encourage direct Platinum registration.
- [x] Every registered member receives a card.
- [x] Zenith Bank is being explored for card provision/customisation; a card company is also being considered because of pricing.
- [x] Jolly Money starts one month after registration and runs for 11 consecutive months.
- [x] Jolly Money amount stated as minimum ₦100 and maximum ₦100,000 per month; a monthly draw determines the ultimate-prize winner. Exact award model remains open.
- [x] Every member receives a unique savings account/virtual-account arrangement; bank technical integration details remain pending.
- [x] Non-members may contribute to a member's savings.
- [x] Both Platform and Platinum members can save and manage their own trips.
- [x] Savings are not withdrawable under the current instruction.
- [x] Transfer to another person causes the original owner to lose 20% of the money.
- [x] Postponing a trip causes the owner to lose 10%; remaining money must be used for travel only.
- [x] Family members do not need platform profiles by default; the account owner supplies the traveller list. Visa processing may require individual records.
- [x] State Auditors manage/monitor accounts, flag discrepancies and generate reports.
- [x] Membership fees go to the company's main account.

## C. Decision log

| ID | Decision | Current status |
|---|---|---|
| DEC-001 | Membership pricing | Confirmed: ₦6k Platform; ₦13k direct Platinum; ₦10k additional upgrade; ₦16k total after upgrade |
| DEC-002 | Renewal cycle | Open |
| DEC-003 | Savings provider/custody | Bank partnership indicated; exact provider product, custody and technical integration details open |
| DEC-004 | Card provider | Open: Zenith Bank under consideration; card company alternative |
| DEC-005 | Jolly Money | Start, duration, amount range and monthly draw confirmed; exact draw/award model open |
| DEC-006 | Transfer loss | 20% loss to original owner confirmed; calculation and accounting open |
| DEC-007 | Postponement loss | 10% loss confirmed; calculation and accounting open; remainder travel-only |
| DEC-008 | Family trip profiles | No profile by default; visa processing may require traveller records |
| DEC-009 | Auditor responsibilities | Manage/monitor accounts, flag discrepancies and generate reports confirmed; exact permissions open |

## D. Change control

For each material change, record date, confirming source/person, previous rule, new rule, affected documents/modules and implementation impact.

## E. Revised public architecture (2027-01-02)
- Confirmed: About Us, Contact Us, Join Our Club (37 choices), Meet Our Club Members (37 choices), Explore Nigeria (37 choices → towns → places). Prospect account access without payment; additional profile information may be filled before or after payment.
- Four savings interests are captured during initial registration, not proof of activation.
- Owner clarified on review: do not show prices; the club discusses terms privately and adds an agreed savings plan to the person’s dashboard. DEC-001 is historical, not a publicly displayed or active price. Confirm staff assignment rules, private plan terms and whether older financial features remain in scope.
- Confirm whether multiple community memberships are allowed, complete town data coverage and publication owner, benefits eligibility and registration/verification requirements.
- See REVISED_COMMUNITY_FRONTEND.md.
