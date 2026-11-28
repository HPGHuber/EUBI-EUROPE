# Architecture and trust boundaries

## Bounded contexts
1. **Identity**: wallet presentation request, issuer/trust validation, nonce/state, audience and expiry validation. Stores only a pseudonymous subject reference and minimum claims required for a purpose.
2. **Eligibility**: versioned country-specific rules. Competent public authority owns and signs policy releases. Engine is explainable and returns reasons, evidence references and appeal route.
3. **Benefits**: case, decision, notice, review and payment authorization lifecycle.
4. **Treasury**: budget reservation, funding source, maker-checker approval and reconciliation.
5. **Payments**: payment intent, PSP routing, idempotency, status webhooks and reconciliation.
6. **Transparency**: aggregate counts and public budget totals with disclosure controls.

## Core invariants
- Identity proof is not benefit eligibility.
- Eligibility decision is not a payment authorization.
- Payment authorization is not settlement.
- Digital euro is not a token issued by EUBI.
- EUBI cannot access Eurosystem settlement directly.
- A PSP adapter must be contracted and technically approved.
- No production payment without funding reservation and two-person approval.
- No raw wallet presentation, PID, bank credentials or transaction details in public reporting.

## Digital euro adapter states
- `mock`: local-only simulation; `moneyMoved=false`.
- `psp-pilot`: only a PSP-authorized beta integration under written participation and technical agreement.
- `digital-euro-production`: only after applicable law, Eurosystem issuance decision, scheme onboarding and PSP authorization.

The ECB beta pilot must not be described as actual central-bank-money issuance.

## Deployment topology
- Next.js citizen app: EU-region capable hosting.
- API and worker: EU-region container platform.
- PostgreSQL and queue: same EU region, encrypted and backed up.
- KMS/HSM: managed key custody.
- Observability: EU-region telemetry with PII redaction.
- Separate local, dev, staging, pilot and production environments.
