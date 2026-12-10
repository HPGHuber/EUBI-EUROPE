# EURO+ web rebuild — implementation boundary

## Product scope
EURO+ is the web-only citizen experience for EUDI-compatible credential presentation, EUBI policy exploration, the proposed €42/person/day scenario calculator, WODA:ONCE privacy principles and provider-neutral SEPA payment orchestration.

The web application is not an EUDI Wallet, credential issuer, public authority, bank, payment institution, ECB service or EU programme.

## Web-only EUDI integration
The user's official EUDI Wallet remains under the user's control on a supported device. EURO+ acts as a relying party/verifier. Production integration must use the current EUDI Wallet Architecture and Reference Framework, applicable OpenID4VP profile, trusted verifier registration, trust anchors, credential formats, status checks and conformance requirements. A web-only relying-party flow may need cross-device QR/deep-link presentation or same-device wallet handoff depending on wallet and browser support.

No real credential verification is claimed in this release. The current identity adapter remains demo-only until verifier endpoints, registration, trust material and conformance tests are configured.

## EUBI and €42 model
€42/day is an illustrative policy scenario: €42 × 365 = €15,330 per person/year; monthly average €1,277.50. The calculator is arithmetic only; it is not a forecast, funding plan, statutory entitlement or payment instruction. A real programme requires an enacted legal basis, eligibility rules, funding authority, operational owner, appeals process and independent oversight.

## Payments
The current API/payment adapter is a simulation. No bank credentials or real funds are collected or moved. Production SEPA integration requires an authorised PSP, contractual onboarding, mandate and consent handling, applicable fraud controls, reconciliation, error handling, idempotency, audit and regulatory review. EURO+ must not present itself as the PSP. The Digital Euro is a separate Eurosystem project; no live integration is claimed.

## WODA:ONCE privacy principles
- Separate identity, eligibility, benefit case and payment references.
- Request only purpose-specific attributes.
- Prefer wallet-side selective disclosure and pairwise/purpose-bound identifiers.
- Avoid central storage of raw credentials.
- Define retention/deletion, access logging, encryption, key management and incident response.
- Complete a DPIA and controller/processor analysis before any pilot using personal data.

## EU hosting and deployment
A Vercel deployment in Frankfurt (fra1) is not, by itself, proof of EU data residency or a complete EU-cloud operating model. Before production, select an EU-based hosting and managed database provider, confirm contractual data location and subprocessors, use EU-controlled KMS/secrets, backups, logs and monitoring, and document disaster recovery and exit procedures. Keep the web app stateless where possible; place personal-data processing and databases in the approved EU environment.

## Open-source governance
- License: AGPL-3.0-only.
- Canonical repository for now: https://github.com/HPGHuber/EUBI-EUROPE
- Planned European public-code destination: https://code.europa.eu/, subject to project eligibility and access approval.
- Keep security reporting private as described in SECURITY.md.
- No affiliation with or endorsement by EU institutions is implied.
