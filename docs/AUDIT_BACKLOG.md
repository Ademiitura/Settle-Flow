# SettleFlow MVP Audit Backlog

This is a prioritized **proposal** based on a static source review. Items are proposals tracked by GitHub issues where noted. Implementation and verification are still in progress. The review did not include runtime tests, deployment validation, an external security audit, or a full threat model.

## P0 — Before handling real users or funds

### Complete server-side authentication and authorization
**Concern:** PR #9 introduced an initial session helper and cookie-based auth, but sensitive agreement, milestone, settings, and notification routes still do not consistently enforce identity and resource ownership. The session remains JSON-store-backed and is not durable on Vercel.

**Proposed work:**
- Gate sensitive route handlers using a server-validated session.
- Enforce per-account/resource ownership for reads and writes, including milestone actions.
- Validate input and same-origin requests on state-changing endpoints.
- Add negative tests for unauthenticated and cross-account access.

**Acceptance criteria:** Sensitive routes reject requests without a valid session and reject cross-account resource access; automated tests cover allowed and denied behavior.

### Reconcile and migrate the database/auth architecture
**Tracking:** [Issue #3](https://github.com/Ademiitura/Settle-Flow/issues/3) reviews the schema; [Issue #5](https://github.com/Ademiitura/Settle-Flow/issues/5) scopes auth UI integration; [Issue #6](https://github.com/Ademiitura/Settle-Flow/issues/6) covers API migration.
**Concern:** The JSON store is temporary and instance-local in hosted Vercel. PR #9 had two incompatible schema proposals (Supabase Auth identities versus app-managed accounts); this branch removes the conflicting proposal and documents one canonical schema direction, but no runtime database integration has been implemented.

**Acceptance criteria:** Durable storage, reviewed schema, server-only secret handling, verified authentication/session behavior, and tested ownership controls are in place before production deployment.

## P1 — Demo transparency and validation

### Clearly mark simulated/demo dashboard content
**Tracking:** [Issue #8](https://github.com/Ademiitura/Settle-Flow/issues/8) scopes sample-data transparency.
**Concern:** Dashboard screens include hardcoded sample records, balances, transaction references, and status copy that may be mistaken for live chain activity.

**Acceptance criteria:** UI distinguishes sample data from live wallet balance reads and verified contract execution.

### Add JavaScript API tests
**Tracking:** [Issue #4](https://github.com/Ademiitura/Settle-Flow/issues/4).
Add test tooling and route tests for validation, state behavior, response codes, and authorization. No JavaScript test command was present in the reviewed package scripts.

### Verify CI checks
**Tracking:** [Issue #7](https://github.com/Ademiitura/Settle-Flow/issues/7).
Verify lint/build workflow, version pinning, PR triggers, and failure behavior. CI has not been run/verified in this audit.

## P2 — Contributor readiness

### Improve contributor onboarding
Keep contributor guidance clear about the demo state, missing persistence integration, and un-deployed escrow.

### Confirm repository licensing rights
MIT License is present following maintainer approval. Confirm project/team ownership and licensing rights, including any hackathon agreements, before treating the licensing decision as final.

## Review boundaries

- This is a static source review, not a penetration test or formal audit.
- No exploitability claims are made without validation.
- Preserve Web3Nova × Stellar hackathon attribution.
- Do not enable escrow funding or claim production readiness until contract deployment, authorization, and verification controls are reviewed.
