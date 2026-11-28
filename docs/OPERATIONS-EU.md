# Operations

- Run separate development, staging and production environments.
- Use immutable image digests and signed release artifacts.
- Keep production database and Redis on private networking.
- Encrypt data at rest and in transit; manage keys via KMS.
- Redact request bodies, wallet presentations, access tokens and identifiers from logs.
- Define SLOs, alert thresholds, on-call ownership and incident severity matrix before pilot.
- Backups: encrypted, geographically appropriate, retention-approved, restore-tested.
- Migrations: forward-only where possible; take backup before destructive schema changes.
- Rollback: redeploy prior immutable image; database rollback plan documented per migration.
- Retention and deletion jobs must be tested against legal holds and audit requirements.
