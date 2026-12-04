# Contributing to SettleFlow

Thanks for your interest in contributing! This project began as a Web3Nova × Stellar Build Beyond Borders hackathon project. Please keep that project history and attribution intact.

## Before You Start

- Read the README, including the demo status and limitations.
- Search existing issues and pull requests to avoid duplicate work.
- For significant changes, open an issue first to discuss scope.
- Do not assume the demo is production-ready or that escrow transactions are enabled.

## Ways to Contribute

- Report reproducible bugs using the bug report template.
- Suggest scoped improvements using the feature request template.
- Improve documentation, accessibility, tests, or developer experience.
- Help identify security and authorization risks responsibly.

## Development

```sh
git clone https://github.com/Ademiitura/Settle-Flow.git
cd Settle-Flow
npm install
npm run dev
```

Run the checks available in the repository before submitting. If a check cannot be run, mention that clearly in the pull request. Do not claim tests passed unless you actually ran them.

## Pull Requests

- Keep changes focused and avoid unrelated rewrites.
- Explain the problem, the approach, and any user-visible impact.
- Include screenshots for meaningful UI changes when helpful.
- Add or update tests when appropriate.
- Document configuration changes and any new environment variables.
- Never commit secrets, private keys, wallet seed phrases, or real user data.
- Do not change the Soroban contract's behavior or enable funding without a separately reviewed proposal.

## Respectful Collaboration

Be considerate and constructive. Critique ideas and code, not people. Accept feedback in good faith, and help keep discussions welcoming to contributors with different experience levels.

## Security Reports

Please do not publish exploitable vulnerabilities, credentials, or sensitive transaction details in a public issue. Contact the project owner privately through a verified channel to coordinate responsible disclosure. Avoid testing against real funds or production accounts.
