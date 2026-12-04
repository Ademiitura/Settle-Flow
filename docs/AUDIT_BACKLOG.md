# SettleFlow MVP Audit Backlog

This is a prioritized **proposal** based on a static source review. Items are proposals tracked by GitHub issues where noted. Implementation and verification are still in progress. The review did not include runtime tests, deployment validation, an external security audit, or a full threat model.

## P0 — Before handling real users or funds

### Add server-side authentication and authorization to API routes
**Concern:** The reviewed API route handlers did not appear to consistently enforce authenticated identity and resource ownership. Routes that list or modify agreements/settings could expose or mutate state outside the intended user scope.

**Proposed work:**
- Establish a server-validated session mechanism; do not rely on client-side role flags.
- Enforce user identity and agreement ownership on every read/write route.
- Validate permissions for milestone approvals, revision requests, disputes, and settings changes.
- Add negative tests for unauthenticated and cross-user access attempts.

**Acceptance criteria:** Each sensitive endpoint rejects requests without a valid session and rejects attempts to access or mutate another user's resources. Automated tests cover both permitted and forbidden cases.

### Define the production data and authentication architecture

**Tracking:** [Issue #3](https://github.com/Ademiitura/Settle-Flow/issues/3) reviews the starter Supabase schema; [Issue #5](https://github.com/Ademiitura/Settle-Flow/issues/5) covers Supabase Auth; [Issue #6](https://github.com/Ademiitura/Settle-Flow/issues/6) covers API migration. A starter SQL schema is on the security branch, not yet wired into runtime APIs.
**Concern:** The MVP persists state in a local JSON file. Hosted /tmp persistence is temporary and instance-local, so it is not durable or appropriate for multi-instance production use.

**Proposed work:** Select a persistent database and a mature authentication solution; document migrations, backups, data retention, and environment configuration before implementing production mode.

**Acceptance criteria:** Production deployment uses durable storage, secrets are managed outside source code, and persistence/authentication behavior is documented and tested.

## P1 — Demo transparency and validation

### Clearly mark simulated/demo dashboard content

**Tracking:** [Issue #8](https://github.com/Ademiitura/Settle-Flow/issues/8) scopes the sample-data transparency update.
**Concern:** Some dashboard screens include hardcoded sample records, balances, transaction references, contract details, or status copy. These may be mistaken for live chain activity.

**Proposed work:** Label sample data as demo content and distinguish wallet balance reads from contract execution. Keep the not-deployed contract status visible in relevant views.

**Acceptance criteria:** The UI does not imply a Soroban escrow transaction or settlement occurred unless verified from the deployed contract/network.

### Add JavaScript API tests

**Tracking:** [Issue #4](https://github.com/Ademiitura/Settle-Flow/issues/4) defines the authorization test work.
**Concern:** The package scripts reviewed did not expose a JavaScript test command.

**Proposed work:** Add test tooling and route-level tests covering validation, state behavior, error responses, and authorization after the auth model is defined.

**Acceptance criteria:** A documented test command exists and covers the primary route behaviors, including failure cases.

### Add CI checks

**Tracking:** [Issue #7](https://github.com/Ademiitura/Settle-Flow/issues/7) asks contributors to verify the initial CI workflow.
**Proposed work:** Add a GitHub Actions workflow for appropriate lint/build checks and Rust/Soroban contract tests, using documented versions and safe configuration.

**Acceptance criteria:** CI runs on pull requests and pushes; failures block approval by project policy. No credentials are stored in workflow files.

## P2 — Contributor readiness

### Improve contributor onboarding and repository guidance
README clone instructions and contributor-facing materials have been updated in the current documentation branch. Review the docs as a project owner before merging.

### Decide on a repository license
**Concern:** A license has not been selected in the reviewed repository.

**Proposed work:** Owner chooses a license after considering ownership and any hackathon/team agreements. Do not add a license automatically.

## Review boundaries

- This backlog reflects a static code review, not a penetration test or formal audit.
- No finding should be treated as confirmed exploitability without further validation.
- Keep the original Web3Nova × Stellar hackathon attribution and project history.
- Avoid enabling escrow funding or claiming production readiness until contract deployment, authorization, and verification controls are reviewed.
