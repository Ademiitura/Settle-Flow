# SettleFlow

**Work delivered. Milestones clear. Settlement planned.**

SettleFlow is a milestone-based escrow platform concept designed to help clients and service providers coordinate cross-border work. Agreements define milestones, deliverables, and conditions for settlement.

> **Project status:** This repository contains an MVP/demo being prepared for Drips review. **Drips has not approved or accepted the repository.** The Soroban escrow contract has not been deployed, and escrow funding is disabled. The demo UI and workflow should not be interpreted as production-ready financial infrastructure.

## Drips Review Preparation

This repository is being organized for submission and review. The GitHub issues titled `[Candidate]` are proposed, scoped contributor tasks intended for consideration if the project is approved. They are not official Drips Wave labels and do not indicate acceptance, funding, or production readiness.

The current preparation focuses on clear project documentation, contributor onboarding, honest demo limitations, a reviewable starter schema, and issue scopes with acceptance criteria. Approval status will be updated only after an official decision. See the [Drips repository review readiness checklist](docs/DRIPS_REVIEW_READINESS.md) for maintainer preparation.

## Live Demo

Website: [settleflow-psi.vercel.app](https://settleflow-psi.vercel.app)

## How the Workflow Is Designed

1. **Create an agreement** — A client defines the provider, amount, and milestones.
2. **Fund escrow** — Intended to occur through the escrow workflow once the contract is deployed and configured.
3. **Submit work** — The provider submits deliverables for a milestone.
4. **Review** — The client can approve, request revisions, or raise a dispute in the MVP workflow.
5. **Settlement** — The intended contract flow releases funds according to agreement conditions. This is not enabled in the current demo.

## Tech Stack

- Frontend: Next.js
- Backend: Next.js Route Handlers
- Blockchain ecosystem: Stellar
- Smart contracts: Soroban (Rust)
- Network used for wallet/balance demo: Stellar Testnet

## Application API

The MVP exposes the following Next.js Route Handler endpoints:

| Endpoint | Function |
| --- | --- |
| `POST /api/auth` | Demo client/provider authentication |
| `GET /api/contracts` | List agreements |
| `POST /api/contracts` | Create agreements |
| `POST /api/escrow` | Escrow funding workflow (disabled while contract is undeployed) |
| `POST /api/milestones/[id]` | Approve, request revisions, or dispute milestones |
| `GET /api/auth/session` | Retrieve current session account |\n| `POST /api/auth/logout` | Revoke current session and clear cookie |\n| `GET /api/auth/session` | Retrieve current session account |\n| `POST /api/auth/logout` | Revoke current session and clear cookie |\n| `GET /api/settings` | Retrieve preferences |
| `PUT /api/settings` | Update phone and preferences (account email is read-only) |\n| `PUT /api/settings` | Update phone and preferences (account email is read-only) |\n| `GET /api/notifications` | Retrieve notifications |
| `PATCH /api/notifications` | Dismiss notifications |

## Stellar Testnet Notes

- Network: Stellar Testnet
- Soroban escrow contract: **Not yet deployed**
- Native XLM SAC: `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`

The app can connect to Freighter on Stellar Testnet and read a native XLM balance from Horizon. No Soroban escrow transaction is submitted by the current demo.

## Local Development

### Prerequisites

- Git
- Node.js and npm
- Freighter browser wallet (optional, for the wallet demo)

### Setup

Clone this repository:

```sh
git clone https://github.com/Ademiitura/Settle-Flow.git
cd Settle-Flow
```

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Current MVP Limitations

- Application state uses a local JSON file (`.data/settleflow.json`), which is gitignored.
- Demo accounts are stored locally with salted password hashes; this is **not production authentication**.
- On Vercel, this file is stored in `/tmp`, which is temporary and instance-local; it is not durable storage.
- A persistent database and established authentication provider are needed for production.
- The Soroban escrow contract has not been deployed; escrow funding is disabled and no Soroban transaction is submitted.
- Production use would require wallet authentication, transaction verification, authorization controls, audit logging, security review, and additional safeguards.

## Contributing

Contributions, bug reports, and thoughtful feature proposals are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Use the repository's issue templates to report bugs or suggest features. The [open issues](https://github.com/Ademiitura/Settle-Flow/issues) contain proposed contribution scopes; they are part of Drips review preparation and are not a guarantee of approval or funding.

## Project Background

Built for **Build Beyond Borders**, a Web3Nova × Stellar hackathon focused on practical solutions in the Stellar ecosystem. The project retains its hackathon attribution and history.

## License

This project is licensed under the [MIT License](LICENSE).
