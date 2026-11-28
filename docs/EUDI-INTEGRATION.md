# EUDI Wallet integration contract

## Intended flow
1. Relying party creates a short-lived presentation request.
2. User reviews verifier identity, purpose and requested attributes in their wallet.
3. Wallet returns a presentation through the applicable OpenID4VP profile.
4. Verifier validates cryptographic proof, issuer trust, audience, nonce, state, expiry and status/revocation requirements.
5. Attribute policy releases only the minimum result to the benefit service.
6. Application stores a pseudonymous reference and verification event—not the raw presentation.

## Protocol and format selection
Use the applicable EUDI implementing acts and national wallet profile. OpenID4VP and OpenID4VCI are key ecosystem protocols. Credential formats may include W3C VC and ISO/IEC 18013-5/-7 mdoc modes as profiled by the relevant acts. Do not assume one format or profile for every national wallet.

## Production checklist
- Relying-party registration with competent national authority.
- Trust anchors and trusted issuer metadata from official trust infrastructure.
- Dynamic client registration only as permitted by the selected profile.
- PKCE/state/nonce and secure redirect URI handling.
- Replay prevention and presentation request expiry.
- Pairwise/pseudonymous subject identifiers where supported.
- Attribute minimisation and purpose limitation.
- Security review of wallet response parsing and cryptographic libraries.

The code in `apps/api/src/adapters/identity.ts` is a demo-only stub, not an EUDI verifier.
