# EUBI EUROPE / EURO+

Open European public digital infrastructure for identity-aware, privacy-preserving benefit models.

EURO+ is the web-only citizen experience for the EUBI EUROPE project. It brings together EUDI-compatible identity presentation (as a relying party, not a wallet), a transparent EUBI policy model and €42/day scenario calculator, WODA:ONCE privacy and interoperability architecture, and provider-neutral SEPA payment orchestration interfaces.

> Sandbox boundary: This project does not create legal entitlements, issue money, hold customer funds, provide payment services, or connect to live Eurosystem Digital Euro infrastructure. €42/day is an illustrative policy scenario only.

## Repository map
- apps/web — EURO+ web application
- apps/api — API and policy orchestration (simulation-only adapters)
- openapi/ — versioned API contract
- infra/ — local and EU-cloud deployment templates
- docs/ — architecture, EUDI, PSP, privacy, operations and release gates

## Local development
Requirements: Node.js 22+, pnpm 9+, Docker.

    pnpm install
    docker compose -f infra/docker-compose.yml up -d
    pnpm dev

## EUDI
EURO+ is a web relying party/verifier. The official EUDI Wallet remains user-controlled on the user's device. See docs/EUDI-WEB-RELYING-PARTY.md.

## Privacy and production gates
Before a public pilot: DPIA, legal basis, controller/processor allocation, accessibility review, penetration test, incident response, data retention schedule, PSP contract, EU-hosting assurance and regulatory review are mandatory.

## Hosting
A Frankfurt Vercel region is not by itself a complete EU-cloud guarantee. The production design requires an EU-based hosting and database provider, verified data-location terms, EU-controlled key management, backup, logging and monitoring.

## License
AGPL-3.0-only. See LICENSE.
