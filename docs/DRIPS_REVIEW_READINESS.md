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
- [ ] Confirm each task is independently useful, reasonably scoped for a Wave sprint, and not merely a cosmetic/low-value task.
- [ ] Check issue dependencies and make blockers explicit before adding any issue to a Wave.

## Contributor onboarding

- [x] CONTRIBUTING includes local setup instructions.
- [x] Pull request expectations and safe security-report handling are documented.
- [x] Bug report and feature request templates are available in `.github/ISSUE_TEMPLATE/`.
- [x] CI workflow ran from a clean checkout on the current PR head and completed successfully (npm ci, lint, build).
- [x] Latest recorded CI run passed all steps (npm ci, lint, build); see [GitHub Actions run #12](https://github.com/Ademiitura/Settle-Flow/actions/runs/47376920315).
- [ ] Maintainer should still run local setup/checks and confirm the hosted demo behavior.

## Honest technical status

- [x] Temporary JSON persistence on hosted Vercel is documented.
- [x] Supabase schema is identified as a proposal, not runtime-integrated.
- [x] Escrow funding and payout are not represented as active functionality.
- [ ] Review remaining API handlers and dashboard copy for unsupported security or chain-activity claims.
- [ ] Do not represent static audit as a penetration test, runtime verification, or formal security audit.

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
