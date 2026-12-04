# Supabase database starter

This directory contains a **schema proposal only**. The current Next.js app still uses a local JSON file; these SQL files are not connected to runtime routes and must not be treated as production-ready.

## Canonical schema direction

The current demo's sign-in/register route implements app-managed accounts and password hashes. To avoid presenting two incompatible identity models, the schema in `migrations/202612040001_initial_schema.sql` is the canonical proposal for review: it models `accounts` and server sessions alongside agreements, milestones, notifications, settings, and transaction records.

The earlier `001_initial_schema.sql` proposal based on Supabase Auth's `auth.users` identity model has been removed from this branch. Adopting Supabase Auth instead would require a deliberate coordinated migration of the auth UI and route handlers, not mixing the two schemas.

## Review and limitations

Review the canonical migration in a disposable Supabase project before applying it anywhere shared. Confirm table constraints, RLS posture, service-role handling, password/session design, and API-level authorization. RLS being enabled without browser-facing policies is not a substitute for server authorization.

- No runtime API handler is connected to Supabase yet.
- Existing JSON demo records are not migrated.
- JSON-backed account/session storage is still temporary and instance-local on Vercel.
- The proposal does not enable escrow funding or imply that a Soroban contract is deployed.
- Never expose a service-role key to client code or commit secrets.
