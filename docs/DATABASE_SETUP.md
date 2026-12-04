# Database setup (contributor preview)

SettleFlow is moving from its local JSON store to Supabase PostgreSQL. This
schema is a foundation only: API handlers still need to be migrated and
verified before the hosted app uses it.

## Prepare a Supabase project

1. Create a Supabase project for development (do not use real financial data).
2. In the Supabase SQL Editor, apply
   `supabase/migrations/202612040001_initial_schema.sql`.
3. Copy the project URL and service-role key into a local `.env.local` file
   using `.env.example` as a reference.
4. Keep the service-role key private. It must never be prefixed with
   `NEXT_PUBLIC_`, committed, or placed in browser-side code.
5. Do not switch the deployed app to this database until the API migration,
   account/session handling, ownership checks, and tests are complete.

## Current limitations

- The existing application still reads/writes its local JSON store.
- This migration does not automatically move existing demo data.
- RLS is enabled and currently has no browser-facing policies; the intended
  first integration is server-only access after explicit session and ownership
  verification.
- The schema does not enable escrow funding or imply that a Soroban contract
  has been deployed.
