# SettleFlow Soroban Escrow

A milestone escrow contract for Stellar Testnet. It is separate from the Next.js application and uses the native XLM Stellar Asset Contract (SAC), not a custom token.

## Native XLM and initialization

The Testnet native XLM SAC address is pinned in `src/lib.rs`:

`CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`

It was derived with the official Stellar CLI command:

```text
stellar contract id asset --network testnet --asset native
```

The contract initializes through Soroban's `__constructor(admin)`, which runs atomically as part of deployment. The administrator must authorize that constructor invocation. There is no public post-deployment initializer, so a third party cannot win a first-caller race or reinitialize the contract. The constructor accepts only the admin address; it does not accept a token address. It stores the pinned native XLM SAC address, which can be checked with the read-only `native_xlm_sac` function. The admin has no withdrawal or privileged payout operation.

## Escrow lifecycle

1. The authenticated client calls `create_escrow` with the provider, total amount in integer stroops, and one to ten milestone allocations. Allocations must be positive and sum exactly to the total.
2. The registered client calls `fund_escrow`. The contract uses the SAC `TokenClient` to transfer the exact agreed amount from the client to the escrow contract. The escrow is marked funded only after the transfer succeeds.
3. The registered client calls `approve_milestone`. The contract transfers that milestone's fixed allocation to the registered provider, then records the release. A milestone cannot be released twice.

One XLM is 10,000,000 stroops. There is no floating-point amount handling. Escrows and milestones are in persistent storage; accesses renew their entry TTL. Creation, funding, approval, and release events are published on-chain.

Read-only entry points expose escrow and milestone details, total and funded amounts, released and remaining amounts, and status.

## Local checks

From this directory:

```powershell
cargo fmt --check
cargo test --locked
stellar contract build --optimize=false
```

The tests use Soroban's actual Stellar Asset Contract test deployment and assert token balances. The test SAC is a generated issued-asset SAC, not native XLM: local test utilities cannot impersonate the Testnet native SAC. The harness substitutes that generated SAC address after exercising the constructor. This verifies real SAC transfer and escrow accounting behavior, but does not claim that a Testnet XLM transfer has occurred. The deployed Wasm remains pinned to Testnet native XLM.

## Not included

Disputes, refunds, timeouts, arbitration, and recovery are not implemented. There is no unrestricted withdrawal function. They require a separate threat model and protocol design before implementation. This first version has no upgrade or admin recovery mechanism; deployed contract code is immutable unless a separate upgrade architecture is added.

## Testnet deployment

The contract has not been deployed. Before deployment:

1. Install a supported Rust toolchain, the `wasm32v1-none` target, and Stellar CLI. On Windows, also configure a compatible native linker for `cargo test`.
2. Run the formatting check, all tests, and `stellar contract build --optimize=false`; inspect the generated Wasm.
3. Configure the intended admin identity securely in Stellar CLI. Do not put secret keys in source, shell history, or this contract.
4. Confirm the network's native SAC ID before deployment:

   ```powershell
   stellar contract id asset --network testnet --asset native
   ```

   It must match `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`. The native SAC already exists on Testnet; do not deploy another one.
5. Deploy and initialize atomically. Use the same Testnet account as deployment source and constructor admin:

   ```powershell
   $adminAddress = stellar keys address settleflow-admin
   stellar contract deploy `
     --wasm target/wasm32v1-none/release/settleflow_escrow.wasm `
     --source-account settleflow-admin `
     --network testnet `
     --alias settleflow_escrow `
     -- `
     --admin $adminAddress
   ```

   The deployer must authorize the `__constructor`; there is no separate `initialize` call.
6. Verify the deployed configuration with a read-only invocation:

   ```powershell
   stellar contract invoke `
     --id settleflow_escrow `
     --source-account settleflow-admin `
     --network testnet `
     -- `
     native_xlm_sac
   ```

   Confirm it returns the expected address. Then test a small real Testnet funding and milestone release, and independently verify balances and transaction hashes through Stellar RPC/Horizon. The local SAC tests do not establish that native XLM moved on Testnet.
