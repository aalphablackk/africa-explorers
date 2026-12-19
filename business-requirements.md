# Business Requirements and Scope

## 1. Business context

Africa Explorers combines tourism discovery and state-based communities with paid membership, member cards and benefits, savings for personal/family travel, rewards and organised tours across Nigeria's 36 states and the FCT.

## 2. Membership pricing — client-confirmed

| Membership path | Fee |
|---|---:|
| Platform membership | ₦6,000 |
| Direct Platinum membership | ₦13,000 |
| Upgrade from Platform to Platinum | ₦10,000 additional |
| Total after joining Platform then upgrading | ₦16,000 |

The client confirmed that the higher total for upgrading is intentional and is meant to encourage direct Platinum registration. Renewal frequency and expiry rules remain open.

## 3. Business requirements

- BR-01: Everyone pays the applicable fee to join, including the founder.
- BR-02: Platform membership includes registration, a member card and WhatsApp updates.
- BR-03: Every registered member receives a card, whether Platform or Platinum.
- BR-04: Platinum members receive the additional benefits listed in [Membership and Benefits](membership-and-benefits.md).
- BR-05: Membership fees go directly to the company's main account.
- BR-06: Each state and the FCT has a Coordinator and Auditor.
- BR-07: State Auditors manage/monitor account records, flag discrepancies and generate reports; individual membership-payment approval is not assigned to them by the client.
- BR-08: Every member receives a unique savings account/virtual-account arrangement.
- BR-09: Non-members may contribute to a member's savings.
- BR-10: Both Platform and Platinum members can save towards and manage their own trips.
- BR-11: Savings are not withdrawable under the current client instruction and are intended for travel.
- BR-12: Transferring an account to another person causes the original owner to lose 20% of the money; exact calculation and accounting remain open.
- BR-13: Postponing a trip causes the owner to lose 10% of the money; the remaining balance must remain for travel only.
- BR-14: The account owner manages family travel and supplies the traveller list. Family members do not need profiles unless visa processing requires them.
- BR-15: The client has an existing bank-partnership discussion for virtual accounts; API documentation and sandbox details are pending.
- BR-16: Organised platform tours were described as Platinum-only in the earlier client brief; confirm whether this applies to every organised tour.

## 4. Scope domains

1. Public website and tourism content.
2. Registration, membership and card fulfilment.
3. Membership fees, payment verification and reconciliation.
4. State communities and role-based administration.
5. Virtual accounts, savings goals and contributions.
6. Savings transfers, postponements and travel restrictions.
7. Platinum benefits, Jolly Money and rewards.
8. Discount-card and merchant-network integration.
9. Family trip records and visa-related traveller details.
10. Tours, bookings and trip operations.
11. Notifications, audit, reporting and support.

## 5. Out of scope until explicitly agreed

- Building or operating a bank, wallet, payment switch or card-issuing service.
- Direct custody of member funds by the application.
- Issuing payment/debit cards without a licensed provider.
- Guaranteeing access to 10,000 discount outlets without a verified provider agreement.
- Automated Jolly Money draws/payouts without approved rules and funding.
- Automated WhatsApp messaging without provider, consent and moderation arrangements.
- Native mobile applications unless separately scoped.
- Third-party integrations not named, documented and commercially approved.

## 6. Commercial and delivery dependencies

A reliable estimate requires approved journeys, financial rules, provider APIs, data ownership, security/compliance obligations, support expectations and acceptance criteria. Scope changes should be handled through written change requests.
