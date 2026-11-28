# Digital Euro / PSP integration

## Boundary
EUBI integrates with a regulated payment service provider. It does not call the ECB's internal settlement platform, hold central-bank accounts, mint digital euros or create an unofficial digital euro token.

## Adapter contract
A production adapter must implement PSP authentication, beneficiary onboarding, payment initiation, signed webhook validation, replay defence, idempotency, retries, reconciliation, returns/refunds and audit evidence.

## Pilot mode
EUBI participation requires separate approval and a contracted PSP relationship. An ECB pilot using commercial bank money is not issuance of central-bank money. Do not label beta funds as Digital Euro central-bank liabilities.

## Payment state machine
`DRAFT -> AUTHORIZED -> SUBMITTED -> ACCEPTED -> SETTLED`
Alternative terminal states: `REJECTED`, `RETURNED`, `CANCELLED`, `FAILED`.
Never mark `SETTLED` from a client-side callback.

## Funding controls
- Budget reservation before submission.
- Two-person approval for batch release.
- Per-beneficiary and per-batch limits.
- Immutable audit trail with restricted access.
- Reconciliation against PSP settlement reports.
