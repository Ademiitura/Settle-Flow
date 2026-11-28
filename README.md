SettleFlow

Work delivered. Payments secured. Trust verified.

SettleFlow is a milestone-based escrow platform designed to protect clients and service providers working across borders. It allows clients to fund agreements securely, providers to submit deliverables, and payments to be released according to agreed conditions.

Live Demo

Website: https://settleflow-psi.vercel.app

How It Works

1. Create an Agreement – A client creates an agreement with a provider, defining the amount and milestones.
2. Fund Escrow – The client deposits funds into the escrow workflow.
3. Submit Work – The provider submits the agreed deliverables.
4. Review & Approve – The client reviews the submission and approves it or raises a dispute.
5. Settlement – Funds are released or handled according to the agreed dispute-resolution process.

Tech Stack

- Frontend: Next.js
- Backend: Next.js Route Handlers
- Blockchain: Stellar
- Smart Contracts: Soroban
- Network: Stellar Testnet

Application API

The MVP uses Next.js Route Handlers:

Endpoint| Function
"POST /api/auth"| Demo client/provider authentication
"GET /api/contracts"| List agreements
"POST /api/contracts"| Create agreements
"POST /api/escrow"| Fund agreement escrow
"POST /api/milestones/[id]"| Approve, request revisions or dispute milestones
"GET /api/settings"| Retrieve preferences
"PUT /api/settings"| Update preferences
"GET /api/notifications"| Retrieve notifications
"PATCH /api/notifications"| Dismiss notifications

Stellar Testnet Deployment

- Network: Stellar Testnet
- Soroban Contract ID: "CAC4TCT3WUUTOW7Q2WTEWJRWC4CAQ3F62PUMBTKEN7ADGSCNZXDWHKPW"
- Native XLM SAC: "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC"

Local Development

Clone the repository:

git clone Ademiitura/web3Nova-buildathon
cd settleflow-frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Open "http://localhost:3000" (http://localhost:3000).

Current MVP Limitations

The current application uses a local JSON file (".data/settleflow.json") for application-state persistence. This directory is gitignored.

The MVP uses demo authentication. Production deployment would require persistent database infrastructure, secure authentication, wallet security, comprehensive transaction verification, audit logging and additional security controls.

Project

Built for Build Beyond Borders, a Web3Nova × Stellar hackathon focused on building practical solutions using the Stellar ecosystem.

