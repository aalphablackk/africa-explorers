# Savings and Financial Workflows

**Status:** Updated with the latest client clarifications. This is a high-risk financial domain. The provider, legal and accounting model and detailed transaction rules must be approved before real-money implementation.

## 1. Client-confirmed direction

- Every registered member receives a unique account/virtual account arrangement for savings. The client has said a bank partner is expected to help provide virtual accounts.
- Both Platform and Platinum members can save towards and manage their own trips.
- A person who is not an Africa Explorers member may contribute to a member's savings.
- Savings are for travel/adventures and are not withdrawable under the client's current instruction.
- If a savings account is transferred to another person, the original owner loses 20% of the money.
- If a trip is postponed, the owner loses 10% of the money.
- After postponement, the remaining money must continue to be used for travel only.
- The account owner manages family travel arrangements and supplies the list of people travelling. Family members do not need their own platform profiles unless the trip requires visa processing.
- Membership fees are paid directly to the company's main account.
- State Auditors manage/monitor the accounts, flag discrepancies and generate reports.

## 2. Important distinction: membership payments vs savings

The platform must treat these as separate financial flows:
1. Platform membership fees.
2. Direct Platinum membership fees.
3. Platform-to-Platinum upgrade fees.
4. Member savings contributions, including contributions from non-members.
5. Savings-account transfers and the 20% loss/deduction.
6. Trip postponements and the 10% loss/deduction.
7. Tour payments.
8. Jolly Money/reward credits or payouts.
9. Refunds, reversals and payment adjustments (policies still to be defined).

Membership fees go to the company's main account. Do not assume savings funds are held in that same account. The bank/provider and legal custody arrangement must define where savings funds are held and how they are reconciled.

## 3. Virtual account and contribution workflow

The client has already indicated a bank partnership and that the bank said it could help open virtual accounts. Do not ask the client again whether a bank partner exists.

The following technical details are still needed from the bank/provider when integration work is scheduled:
- API documentation and sandbox access.
- Account creation and member-to-account mapping process.
- Deposit notification/webhook specification and signature verification.
- Transaction status, settlement and reconciliation reports.
- Fees, limits, reversals, service levels and support escalation.
- Data protection and contractual requirements.

Proposed contribution flow:
1. A payer enters or selects the member's unique account number.
2. The platform shows safe recipient confirmation details.
3. The payer makes a contribution through the approved bank/provider channel.
4. The platform receives and verifies the provider's transaction notification.
5. The transaction is reconciled and recorded in the member's savings ledger.
6. The member and, where appropriate, the contributor receive a receipt/notification.

**Open:** whether contributors must provide identity/contact details, whether anonymous contributions are allowed, and how mistaken deposits or disputes are handled.

## 4. Transfer to another person — 20% loss

**Client-confirmed rule:** when an account is transferred to another person, the original owner loses 20% of the money.

The client has not yet specified:
- Whether 20% is calculated on the full available balance or another amount.
- Whether the recipient receives the remaining 80%.
- Who receives or retains the 20% deduction.
- Whether the recipient must be a registered member.
- Whether a transfer can be cancelled or reversed.
- Whether the transfer applies to the entire account or a selected amount.

Do not implement a guessed calculation. Before confirmation, the interface must not show a definitive net transfer amount or promise who receives the deduction.

## 5. Trip postponement — 10% loss

**Client-confirmed rule:** when the account owner postpones a trip, the owner loses 10% of the money. The remaining balance must remain restricted to travel purposes.

Still to define:
- The amount on which the 10% is calculated.
- Whether postponement can happen more than once.
- Any deadline or minimum notice period.
- What qualifies as an eligible travel expense.
- How the deduction is accounted for and who receives it.
- What happens if the trip is cancelled rather than postponed.

The system should retain a clear history of the original trip, postponement request, deduction and remaining travel-restricted balance.

## 6. Family travel

- The member who owns the savings account manages the family trip.
- Family members do not need platform profiles by default.
- The account owner supplies the traveller list.
- Individual traveller details/profiles may be required when a trip involves visa processing.

Still to define: what traveller information is collected, who can see it, how consent is obtained, and when visa-related profiles are created and retained.

## 7. Proposed financial ledger and safeguards

Subject to the bank/provider model, use an auditable transaction journal rather than a mutable balance as the only record. Each entry should capture:
- Unique transaction ID and idempotency key.
- Member savings account and contributor/payer reference where available.
- Transaction type, status, amount and currency.
- Provider reference and source/destination account references.
- Created, settled and reconciled timestamps.
- Initiating actor/system and reason.
- Related trip, transfer or postponement.
- Linked reversal or correction entry rather than destructive editing.

Safeguards:
- Verify provider notifications and prevent duplicate processing.
- Reconcile provider records with the internal ledger.
- Keep membership fees, savings, tour payments and rewards separate.
- Enforce server-side role permissions and log sensitive actions.
- Never store card PAN, CVV, PIN or banking credentials.
- Obtain qualified legal/compliance advice on non-withdrawable savings, fund custody and deductions before accepting live funds.

## 8. Critical decisions still required

1. Confirm the legal entity/provider that holds savings funds and the exact virtual-account product.
2. Confirm the 20% transfer calculation, net recipient credit and beneficiary of the deduction.
3. Confirm the 10% postponement calculation and beneficiary of the deduction.
4. Define cancellations, refunds, failed deposits, reversals, disputes, mistaken payments, fraud, death, account closure and platform shutdown.
5. Define contributor identity and receipt rules.
6. Define the exact travel-only restriction and permitted uses of remaining savings.
7. Define Auditor actions and separation of duties.
