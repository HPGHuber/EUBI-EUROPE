# Repository governance

## Current state
- Canonical source: GitHub repository `HPGHuber/EUBI-EUROPE`.
- Proposed destination: code.europa.eu, subject to eligibility and access approval.
- License: AGPL-3.0-only.
- Development status: early-stage, sandbox-only.

## Branch policy
- `main`: protected stable branch.
- `feature/*`: feature work.
- `fix/*`: bug fixes.
- All changes through pull/merge requests.
- CI must pass before merge.
- Releases are tagged with semantic versions and include source archive and changelog.

## Decision rights
Benefit policy, legal interpretation, funding, payment authorization and public-sector adoption must be approved by competent authorities and accountable operators. A repository maintainer cannot create statutory entitlement or authorize public expenditure by merging code.

## Platform neutrality
GitHub and GitLab are both supported as Git remotes. Avoid platform-specific assumptions in source code. CI jobs should remain reproducible and artifacts should be portable.
