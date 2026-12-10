# EUDI web relying-party integration plan

## EURO+ role
EURO+ is a web relying party (RP) / verifier. It is not a wallet provider and must not issue itself a PID or claim to be an official identity wallet.

## Target flow
1. The citizen selects a specific action and sees the exact attributes requested, purpose, relying-party identity, retention period and legal basis.
2. EURO+ creates a verifier request using the currently applicable EUDI profile and OpenID4VP.
3. The browser hands off to the user's official EUDI Wallet using a supported same-device or cross-device flow (for example QR where supported).
4. The wallet displays the request and the citizen consents or declines.
5. The verifier validates the presentation, issuer trust, credential status, audience/nonce, proof binding, format and policy constraints.
6. The verifier returns a minimal result to the EUBI policy service. Raw credential material is not retained by default.
7. The citizen can inspect the verification event and its purpose.

## Required before real integration
- Confirm target EUDI Wallet version/profile and current ARF requirements.
- Register the relying party through the applicable national / ecosystem process.
- Obtain and protect verifier certificates, keys and trust configuration.
- Configure a supported verifier endpoint and production issuer/trust lists.
- Implement supported credential formats only where accepted by the selected profile.
- Implement OpenID4VP request and response validation, replay protection, nonce/audience binding, status/revocation checks and error handling.
- Pass applicable conformance and interoperability tests with official wallets.
- Complete DPIA, legal review, accessibility review and security assessment.

## Test strategy
Use official EUDI reference implementation and interoperability test services with synthetic credentials only. Never test with real identity documents in public demo systems. Maintain fixtures for valid, expired, revoked, malformed, wrong-audience and replayed presentations.

## Current state
The repository's current identity adapter is explicitly a demo adapter and does not perform cryptographic EUDI verification. The UI must continue to label the connection as planned / sandbox until the above controls are implemented and tested.
