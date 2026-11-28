# GitLab and code.europa.eu publication plan

## Target
Preferred long-term public development home: https://code.europa.eu/
Current verified public source repository: https://github.com/HPGHuber/EUBI-EUROPE

code.europa.eu is the European Commission's GitLab-based open-source collaboration platform, managed by the EC Open Source Programme Office. It is not an automatically available personal GitLab namespace. External visitors must register/sign in with EU Login; group/project membership and write permissions are separately subject to platform governance and approval.

## Migration model
Until the project has an approved destination namespace and maintainers have access:
- GitHub remains the current canonical source of truth.
- Keep this GitLab CI configuration and publiccode.yml ready in the source.
- Do not announce a code.europa.eu project URL before the project is actually created there.
- Do not push source code or personal information to an EU Commission-hosted project without confirming the namespace, visibility, terms and access model.

After approval:
1. Create a public project under an approved namespace on code.europa.eu.
2. Transfer the full Git history, tags, issues and release metadata as agreed.
3. Set protected default branch and require merge requests and CI.
4. Configure GitLab CI, dependency scanning, secret detection and artifact retention.
5. Set GitHub as a read-only mirror or archive after validating the new canonical project.
6. Publish a migration notice with the canonical repository and contribution workflow.

## First-access checklist
- [ ] Sign in at https://code.europa.eu/users/sign_in using EU Login.
- [ ] Complete external user registration.
- [ ] Explore the platform and read its Terms of Use, Privacy Statement and contribution guidance.
- [ ] Request project/group creation or access from the EC OSPO/platform support if the account cannot create a project.
- [ ] Confirm whether an independent non-EU-institution project such as EUBI Europe is eligible for hosting and under which governance conditions.
- [ ] Confirm approved namespace, project visibility, license policy and maintainer roles.

## Important
The existence of a public GitLab service does not imply that any external user can create a top-level namespace or project. An account login alone does not grant write access. No affiliation with the European Commission or EU institutions is implied by using the platform.
