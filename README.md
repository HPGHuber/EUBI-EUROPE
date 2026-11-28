# EUBI EUROPE

**European Universal Basic Income — open infrastructure for transparent, privacy-preserving benefit delivery.**

> Status: pre-release / sandbox only. This repository does not issue money, create a legal entitlement, hold customer funds, or connect to the Eurosystem's Digital Euro infrastructure.

## Project goals
- EUDI Wallet-compatible identity and attribute verification using consent-based, minimal disclosure.
- Pluggable eligibility and benefit rules with auditable versions.
- PSP-neutral payment orchestration; sandbox adapters first.
- A citizen mini-app with accessible web and assisted-service pathways.
- EU-hosted deployment, privacy by design, open APIs and independent assurance.

## Current implementation boundary
The MVP uses a **demo identity adapter**, **Germany demo eligibility policy**, and **mock payment rail**. A payment intent is a workflow record only; it does not move money. Any amount shown in the demo is illustrative and is not a statutory claim.

The ECB's digital euro project is separate from EUBI. EUBI will integrate only through an authorized PSP and officially documented interfaces if/when available. EUBI is not an ECB account provider, issuer, or payment service provider.

## European collaboration

The project is prepared for GitLab CI and publication metadata compatible with the European public-code ecosystem. The intended long-term destination is [code.europa.eu](https://code.europa.eu/), subject to EU Login registration, hosting eligibility and project/group access approval. Until an approved project exists there, this GitHub repository remains the canonical source of truth. See [the GitLab migration plan](docs/GITLAB-CODE-EUROPA-EU.md).

## Repository map
- `apps/web` — citizen-facing mini-app
- `apps/api` — API and policy orchestration
- `openapi/` — versioned API contract
- `infra/` — local and EU-cloud deployment templates
- `docs/` — architecture, EUDI, PSP, privacy, operations and release gates

## Local development
Requirements: Node.js 22+, pnpm 9+, Docker.

```bash
pnpm install
docker compose -f infra/docker-compose.yml up -d
pnpm dev
```

Copy `apps/api/.env.example` to `apps/api/.env`. Use only synthetic test data.

## Security and legal posture
No production personal data, live bank credentials, or real payments in the sandbox. Before a public pilot: DPIA, controller/processor allocation, legal basis, accessibility review, penetration test, incident response, data retention schedule, PSP contract and regulatory review are mandatory.

## License
AGPL-3.0-only. See [LICENSE](LICENSE).

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Security issues must be reported privately as described in [SECURITY.md](SECURITY.md).
