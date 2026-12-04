# Database setup (contributor preview)

SettleFlow is considering Supabase PostgreSQL as durable storage. The migration is a schema proposal only: runtime API handlers still read/write the local JSON store, so the hosted application is not database-backed.

## Schema review

1. Create a disposable Supabase project for development; do not use real financial data.
2. Review `supabase/migrations/202612040001_initial_schema.sql` against a fresh project.
3. The schema currently follows the app-managed account/session model used by the demo auth route. Do not apply the removed Supabase Auth `profiles` proposal alongside it; these models are incompatible without a planned migration.
4. Keep any service-role key private. Never prefix it with `NEXT_PUBLIC_`, commit it, or place it in browser-side code.
5. Do not switch the deployed app to this database until API migration, session persistence, per-resource ownership checks, validation, and automated tests are complete.

## Current limitations

- The app still reads/writes `.data/settleflow.json`; it does not use Supabase.
- This schema does not migrate existing demo data.
- RLS is enabled as a baseline. Server-side authorization must still be implemented and verified.
- App-managed accounts and sessions stored in JSON are ephemeral on Vercel and are not durable or multi-instance safe.
- This proposal does not enable escrow funding or claim Soroban contract deployment.
