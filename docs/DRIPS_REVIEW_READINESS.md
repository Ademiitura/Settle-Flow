# Drips Wave Repository Review Readiness

## Status

SettleFlow is preparing a repository application for Drips Wave review. **Approval is pending and must not be implied.** This checklist is for maintainer preparation; it is not an official Drips rubric.

## Repository clarity

- [x] README describes the project's purpose and identifies the MVP/demo status.
- [x] README states that the Soroban escrow contract is not deployed and funding is disabled.
- [x] README preserves the Web3Nova × Stellar hackathon attribution.
- [x] README points contributors to setup and contribution guidance.
- [x] CONTRIBUTING describes the current review status without implying approval.
- [x] MIT License added after maintainer approval; confirm project/team ownership and licensing rights are in order.

## Candidate issue quality

- [x] Candidate issues are separate from official Drips Wave labels.
- [x] Each candidate issue has a goal, scope, acceptance criteria, and boundaries.
- [ ] Maintainer should validate estimates/complexity only in the Drips interface after repository approval and issue selection.
- [ ] Check issue dependencies and make blockers explicit before adding any issue to a Wave.

## Contributor onboarding

- [x] CONTRIBUTING includes local setup instructions.
- [x] Pull request expectations and safe security-report handling are documented.
- [x] Bug report and feature request templates are available in `.github/ISSUE_TEMPLATE/`.
- [x] CI run #27 passed (npm ci, lint, build) on PR head `9ab716eff11fc33abae06b94008a1de87ea98f54`: [GitHub Actions run #27](https://github.com/Ademiitura/Settle-Flow/actions/runs/47488881935).
- [ ] Maintainer should still run local setup/checks and confirm the hosted demo behavior.

## Initial API review findings

The route handlers on this review branch were read. This is a source review only—not a penetration test or formal security audit.

- `POST /api/auth`: registration hashes passwords with scrypt and issues a random token in an HttpOnly cookie; only a hash of the session token is stored. The route does not show rate limiting or login-abuse controls. Session persistence inherits the temporary JSON store.
- `GET/POST /api/contracts`: GET limits returned agreements to the signed-in client/provider account IDs. POST is client-role-only, but stores the provider email without linking a provider account (`providerAccountId` remains null) for new agreements; legacy demo records are intentionally not auto-assigned by display name because that would permit account impersonation; trusted migration/account mapping is still needed for demo record access.
- `POST /api/milestones/[id]`: action is restricted to the authenticated client who owns the agreement; approval correctly returns 503 while on-chain release is unavailable. Revision/dispute actions are recorded in the local store. State-transition rules and counterparty notification behavior need tests.
- `GET/PUT /api/settings` and `GET/PATCH /api/notifications`: handlers authenticate and scope data to the current account. Settings email is loaded from the signed-in account response and read-only; test negative cross-account cases.
- `POST /api/escrow`: returns 503 and does not submit a transaction, consistent with the undeployed contract status.
- `src/lib/store.js`: JSON file writes use temp-file-and-rename, but storage is temporary/instance-local on Vercel and concurrent read-modify-write operations are not coordinated. It must not be presented as durable or production-safe.
- `POST /api/auth/logout` exists and revokes the current token from the JSON store; revocation durability still depends on temporary storage.

## Honest technical status

- [x] Temporary JSON persistence on hosted Vercel is documented.
- [x] Supabase schema is identified as a proposal, not runtime-integrated.
- [x] Escrow funding and payout are not represented as active functionality.
- [x] Root metadata no longer advertises secure milestone payments; a site-wide demo/sample-data warning is displayed.
- [ ] Per-record dashboard labels and hardcoded claims still need cleanup; candidate issue #8 now calls out sample profile names, balances, simulated activity, and transaction identifiers.
- [ ] Follow through on API findings with automated authorization and state-transition tests (candidate issue #4) and authentication/storage architecture work (candidate issues #5 and #6).
- [ ] Do not represent static source review as a penetration test, runtime verification, or formal security audit.

## Submission sequence

1. Maintainer confirms the repository and issue scopes are ready.
2. Apply to the relevant Drips Wave Program through the official Drips Wave maintainer dashboard.
3. Wait for the program organizers' decision; update this repository's status only after an official decision.
4. If approved, select candidate issues in the Drips maintainer dashboard, set complexity there, and follow the official application/assignment workflow.
5. Do not apply official Wave labels manually before approval.

## Current candidate issue set

- [Candidate #3 — Review and test starter Supabase schema](https://github.com/Ademiitura/Settle-Flow/issues/3)
- [Candidate #4 — API authorization tests](https://github.com/Ademiitura/Settle-Flow/issues/4)
- [Candidate #5 — Authentication architecture](https://github.com/Ademiitura/Settle-Flow/issues/5)
- [Candidate #6 — Durable API storage](https://github.com/Ademiitura/Settle-Flow/issues/6)
- [Candidate #7 — CI verification](https://github.com/Ademiitura/Settle-Flow/issues/7)
- [Candidate #8 — Sample-data transparency](https://github.com/Ademiitura/Settle-Flow/issues/8)

## Sources

- [Drips Wave — Participating in a Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/)
- [Drips Wave — Maintainer FAQ](https://docs.drips.network/wave/maintainers/faq/)
