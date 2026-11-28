# EU Cloud Deployment Blueprint

## Target topology
- EU/EEA region selected by the project operator after residency, subprocessor, transfer, and contractual review.
- Public ingress: Caddy reverse proxy with automatic TLS.
- Web: Next.js container.
- API: Fastify container, private network only.
- Data: PostgreSQL with encrypted block storage, private endpoint, automated encrypted backups and tested restore.
- Queue/cache: Redis private endpoint; no public port.
- Secrets: cloud KMS/secret manager; never store production secrets in Git.
- Observability: metrics, structured redacted logs, traces and alerting with EU retention controls.

## Provider-neutral deployment
This repository intentionally does not create cloud resources. The operator must choose an EU/EEA provider and region, sign the required DPA, configure a project account, DNS, KMS, backups and network policies. No credentials are embedded in this repository.

## Release sequence
1. Provision isolated staging and production projects.
2. Configure DNS and TLS.
3. Provision managed PostgreSQL and Redis in the selected EU/EEA region.
4. Set secrets in the provider secret manager.
5. Build immutable OCI images in CI; scan dependencies and images.
6. Deploy staging; run smoke, migration, backup/restore and security tests.
7. Obtain privacy, legal, PSP and security approvals.
8. Promote the same image digest to production with rollback enabled.

## Required environment variables
See `infra/.env.production.example`. Use separate credentials per environment. Never set demo adapters to production mode.
