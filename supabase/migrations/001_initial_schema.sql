-- SettleFlow starter schema for Supabase PostgreSQL.
-- Apply only after project-owner review. Auth identities are managed by Supabase Auth.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 120),
  role text not null check (role in ('client', 'provider')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agreements (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users(id) on delete restrict,
  provider_id uuid references auth.users(id) on delete restrict,
  title text not null check (char_length(trim(title)) between 1 and 200),
  category text not null default 'General',
  currency text not null default 'XLM' check (currency in ('XLM', 'USDC')),
  amount numeric(20, 7) not null check (amount > 0),
  status text not null default 'draft' check (status in ('draft','proposed','active','completed','cancelled','disputed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  agreement_id uuid not null references public.agreements(id) on delete cascade,
  sequence integer not null check (sequence > 0),
  title text not null check (char_length(trim(title)) between 1 and 200),
  description text not null default '',
  amount numeric(20, 7) not null check (amount > 0),
  status text not null default 'draft' check (status in ('draft','submitted','revision_requested','approved','disputed','settled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (agreement_id, sequence)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null default 'info',
  title text not null check (char_length(trim(title)) between 1 and 200),
  body text not null default '',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb check (jsonb_typeof(settings) = 'object'),
  updated_at timestamptz not null default now()
);

create table if not exists public.chain_transactions (
  id uuid primary key default gen_random_uuid(),
  agreement_id uuid not null references public.agreements(id) on delete restrict,
  milestone_id uuid references public.milestones(id) on delete restrict,
  network text not null check (network in ('stellar-testnet','stellar-mainnet')),
  transaction_hash text not null unique,
  transaction_type text not null check (transaction_type in ('funding','release','refund')),
  status text not null check (status in ('submitted','confirmed','failed')),
  created_at timestamptz not null default now()
);

create index if not exists agreements_client_created_idx on public.agreements(client_id, created_at desc);
create index if not exists agreements_provider_created_idx on public.agreements(provider_id, created_at desc);
create index if not exists milestones_agreement_sequence_idx on public.milestones(agreement_id, sequence);
create index if not exists notifications_user_created_idx on public.notifications(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.agreements enable row level security;
alter table public.milestones enable row level security;
alter table public.notifications enable row level security;
alter table public.user_settings enable row level security;
alter table public.chain_transactions enable row level security;

-- Policies intentionally grant authenticated users only their own profile/settings
-- and agreements in which they are a party. Server-side service-role access must
-- still enforce authorization in the API; service role bypasses RLS.
create policy "profiles_select_self" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "profiles_insert_self" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles_update_self" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "agreements_select_party" on public.agreements for select to authenticated using (client_id = (select auth.uid()) or provider_id = (select auth.uid()));
create policy "agreements_insert_client" on public.agreements for insert to authenticated with check (client_id = (select auth.uid()));
create policy "agreements_update_client" on public.agreements for update to authenticated using (client_id = (select auth.uid())) with check (client_id = (select auth.uid()));

create policy "milestones_select_party" on public.milestones for select to authenticated using (
  exists (select 1 from public.agreements a where a.id = agreement_id and (a.client_id = (select auth.uid()) or a.provider_id = (select auth.uid())))
);
create policy "milestones_insert_client" on public.milestones for insert to authenticated with check (
  exists (select 1 from public.agreements a where a.id = agreement_id and a.client_id = (select auth.uid()))
);
create policy "milestones_update_party" on public.milestones for update to authenticated using (
  exists (select 1 from public.agreements a where a.id = agreement_id and (a.client_id = (select auth.uid()) or a.provider_id = (select auth.uid())))
) with check (
  exists (select 1 from public.agreements a where a.id = agreement_id and (a.client_id = (select auth.uid()) or a.provider_id = (select auth.uid())))
);

create policy "notifications_self" on public.notifications for select to authenticated using (user_id = (select auth.uid()));
create policy "notifications_update_self" on public.notifications for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "settings_self_select" on public.user_settings for select to authenticated using (user_id = (select auth.uid()));
create policy "settings_self_insert" on public.user_settings for insert to authenticated with check (user_id = (select auth.uid()));
create policy "settings_self_update" on public.user_settings for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "transactions_select_agreement_party" on public.chain_transactions for select to authenticated using (
  exists (select 1 from public.agreements a where a.id = agreement_id and (a.client_id = (select auth.uid()) or a.provider_id = (select auth.uid())))
);

-- Inserts/updates to chain_transactions are deliberately not granted by client policies:
-- only a server verifier should record confirmed chain transactions.
