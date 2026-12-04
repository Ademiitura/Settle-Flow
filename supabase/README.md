# Supabase database starter

This folder contains an **initial schema proposal** for the contribution-ready MVP. It is not yet wired into the Next.js API and should not be treated as a production database migration until reviewed and tested against a fresh Supabase project.

## Planned data model

- Supabase Auth owns identities/password and auth sessions.
- `profiles` stores app display name and client/provider role.
- `agreements` and `milestones` hold agreement workflow data.
- `notifications` and `user_settings` are scoped to one auth user.
- `chain_transactions` records verified chain transaction identifiers only; no simulated transaction should be recorded as confirmed.

## Apply / review

Review `migrations/001_initial_schema.sql` in a disposable Supabase project first. Confirm policies, triggers, and the API authorization model before applying to any shared or production environment. The API will use server-only credentials only; never expose a service-role key in client bundles.

This migration is a foundation for issues and contributor work. It does not migrate existing JSON demo data, establish Supabase Auth in the UI, or enable escrow funding.
