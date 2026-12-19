# Roles and Permissions

**Status:** Updated with confirmed State Auditor responsibilities. The permission matrix remains a draft until approved by the client.

## 1. Known operating structure

Each of Nigeria's 36 states and the FCT is expected to have:
- A State Coordinator.
- A State Auditor.

The client has clarified that State Auditors manage/monitor the accounts, flag discrepancies and generate reports. They are not described as approvers of each individual membership payment.

## 2. Roles and current understanding

| Role | Responsibility | Status |
|---|---|---|
| Public visitor | Browse public tourism content and destinations | Expected |
| Platform member | Manage own membership, savings and personal trips | Confirmed direction |
| Platinum member | Platform member plus Platinum benefits | Confirmed direction |
| Non-member contributor | Contribute to a member's savings account | Confirmed direction; identity rules open |
| State Coordinator | Manage assigned state community and local activities | Role confirmed; exact permissions open |
| State Auditor | Manage/monitor account records, flag discrepancies and generate reports | Responsibilities confirmed; exact actions/access open |
| National administrator | Oversee national platform and state assignments | Proposed; confirm |
| Finance/operations administrator | Manage company-level finance operations and reconciliations | Proposed; confirm |
| Tour manager | Manage tour capacity, bookings and trip operations | Proposed; confirm |
| Support/content editor | Handle support cases and tourism content | Proposed; confirm |

## 3. State Auditor capabilities to design

The system should support the confirmed Auditor work through an auditable interface. Candidate capabilities include:
- View permitted state-level financial/account records.
- Search and filter transactions.
- Flag a discrepancy with a reason and supporting note.
- Generate and export approved reports.
- Track the status and resolution of audit flags.
- View transaction history without silently rewriting financial records.

These are proposed system capabilities to support the client's stated responsibilities. The client must confirm whether Auditors can reconcile records, annotate/close cases, export personal-level data, or escalate issues to a national finance role.

## 4. Permission principles

- Scope state-level users to their assigned state/FCT unless explicitly authorised otherwise.
- Members may access only their own private profile, savings and trip information.
- Contributors do not automatically gain access to the recipient's private account history merely by contributing.
- Auditors need suitable monitoring and discrepancy-reporting access; financial corrections should be recorded as traceable adjustment/reversal transactions.
- State Coordinators should not automatically receive access to private savings balances.
- National administrators should use individual accounts and strong authentication.
- Record sensitive actions in an audit log and apply least privilege.

## 5. Decisions required

- What exactly can the State Coordinator create, edit, approve or manage?
- Can Coordinators see any financial information?
- Can Auditors view individual transactions or only aggregate reports?
- Can Auditors reconcile, annotate, export, escalate and close discrepancy cases?
- Who approves financial adjustments, refunds and reversals?
- Who reconciles membership fees paid to the company's main account?
- Who handles bank/provider savings reconciliation?
- Is there a national Auditor or finance lead?
- Who can suspend members or change membership tiers?
- Does FCT have the same Coordinator/Auditor structure?
- Can a state have more than one Coordinator or Auditor?

## 6. Access-control implementation

Enforce permissions on the server for every protected operation. Hiding a frontend button is not authorisation. Test both allowed and denied actions for every role and state boundary.
