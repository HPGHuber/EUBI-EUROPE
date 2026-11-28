# Privacy, security and compliance baseline

This is an engineering baseline, not legal advice or a completed compliance assessment.

## GDPR principles
- Identify controller(s), processor(s), joint controllers and legal bases before live processing.
- Complete a DPIA before high-risk processing and pilot launch.
- Purpose limitation, data minimisation, accuracy, storage limitation and accountability.
- Data subject rights and complaint routes where applicable.
- Records of processing and processor agreements.
- Data residency and international transfer assessment.
- Retention/deletion schedule for each data category.

## Data minimisation
- Keep PID and raw wallet presentations out of the benefit database.
- Store only minimum verified claims and provenance needed for a specific legal purpose.
- Separate identity mapping from case and payment records.
- Use pseudonymous references between services.
- Publish aggregate data only after disclosure-risk review.

## Security
- Threat modelling (STRIDE/LINDDUN).
- Secure SDLC, dependency scanning, SAST, secret scanning and SBOM.
- TLS 1.2+ (prefer TLS 1.3), encryption at rest, managed KMS/HSM.
- RBAC/ABAC, least privilege, MFA for administrators.
- Maker-checker approval for payment batches.
- Idempotency, replay defence, signed webhooks.
- Rate limits, abuse monitoring and incident response.
- Immutable audit events with PII redaction.
- Independent penetration test before production.

## Accessibility and inclusion
Provide assisted and offline application channels. A smartphone, a particular commercial wallet, or a single digital identity provider must not become the only route to a legally available benefit.
