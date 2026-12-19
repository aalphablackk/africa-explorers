# Proposed System Architecture

**Status:** Initial proposal; subject to discovery, provider selection and security/compliance review.

## 1. Proposed stack

- Frontend: React + TypeScript + Tailwind CSS.
- Backend: Python + Django REST Framework.
- Database: PostgreSQL.
- Media: Cloudinary (proposed).
- Hosting: to be selected based on production workload, data protection, cost and operational requirements.
- Payments, virtual accounts, cards, discount network, WhatsApp and rewards: external providers to be identified.

## 2. Logical components

1. Public website and tourism content.
2. Authentication and identity.
3. Membership and upgrade lifecycle.
4. Member cards and card-provider integration.
5. State/community administration.
6. Member profiles and family traveller records.
7. Membership payment orchestration and reconciliation.
8. Savings accounts and transaction ledger.
9. Third-party contributions.
10. Trip goals, postponements and transfers.
11. Platinum benefits, Jolly Money and reward schedules.
12. Discount-card/provider integration.
13. Tours and bookings.
14. Notifications and communication preferences.
15. Reporting, audit and operational administration.

## 3. High-level request flow

Browser/mobile web client -> HTTPS API -> Django application services -> PostgreSQL.

External payment, bank-account and card providers communicate through authenticated API calls and signed webhooks. Media files are stored with a media provider; the database stores metadata and secure references.

## 4. Architecture principles

- Keep business rules in backend services, not only in the browser.
- Use database transactions for financial state changes.
- Use idempotency for payment and provider callbacks.
- Maintain auditable financial events and traceable adjustments.
- Enforce role and state boundaries server-side.
- Separate membership fees, savings, tour payments and rewards.
- Support contributions by non-members without exposing the recipient's private account history.
- Keep family traveller records separate from member accounts; create detailed traveller records only when required, such as for visa processing.
- Use background jobs for scheduled benefits, Jolly Money draws/payouts, notifications and catalogue operations where appropriate.
- Store secrets in deployment secret management, never in Git.
- Add structured logs, error monitoring, backups and recovery procedures.
- Minimise personal data and define retention/access rules.

## 5. Initial domain model candidates

- User
- MemberProfile
- FamilyTraveller / TripParticipant
- StateCommunity
- StateRoleAssignment
- MembershipPlan
- Membership
- MembershipPayment
- MemberCard / CardProviderReference
- BenefitEntitlement
- JollyMoneySchedule / Draw / RewardPayout
- SavingsAccount
- SavingsGoal
- Contribution
- FinancialTransaction / LedgerEntry
- SavingsTransfer
- Trip / TripPostponement
- Tour
- TourBooking
- TourPayment
- NotificationPreference
- AuditEvent
- ProviderWebhookEvent
- DiscrepancyFlag / AuditReport

This is a conceptual list, not a final database schema. Entity boundaries and relationships depend on client answers and provider capabilities.

## 6. External integration boundaries

Do not assume the platform itself issues bank accounts or debit cards. Identify providers for:
- Membership payment collection.
- Virtual account numbers and deposits.
- Card issuance and processing.
- Discount merchant network.
- WhatsApp communication.
- Email/SMS delivery.
- Jolly Money funding and payout.
- Catalogue/reward fulfilment.

The bank partnership for virtual accounts has already been indicated by the client. The next requirement is provider technical documentation, sandbox access, fees, settlement timing, webhook security, support, data processing and contractual requirements—not re-confirming whether a bank partner exists.

## 7. Financial integrity and access

- Keep membership fees separate from member savings; membership fees are paid to the company's main account.
- Do not assume savings funds are held in the company's membership-fee account.
- Record the 20% transfer loss and 10% postponement loss as explicit, auditable ledger events once their calculation and accounting are approved.
- Enforce travel-only restrictions on the remaining balance after postponement.
- Provide State Auditors with approved account monitoring, discrepancy flagging and reporting capabilities.
- Do not allow silent edits to financial entries; use linked adjustments/reversals.
- Obtain qualified legal/compliance review of savings custody, non-withdrawability and deductions before live money handling.

## 8. Deployment and environments

Plan separate development, staging and production environments. Use PostgreSQL migrations, automated tests, protected secrets, HTTPS, database backups, restore drills and controlled releases. Final hosting choices require cost and commercial-use review.
