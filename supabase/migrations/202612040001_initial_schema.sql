-- SettleFlow persistent database foundation (Supabase PostgreSQL).
-- Apply this migration before enabling database-backed API routes.
-- Keep the service-role key server-only; never expose it to browser code.

create extension if not exists pgcrypto;

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 120),
  email text not null unique check (email = lower(trim(email))),
  role text not null check (role in ('client', 'provider')),
  password_salt text not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  token_hash char(64) not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_account_id_idx on public.sessions(account_id);
create index if not exists sessions_expires_at_idx on public.sessions(expires_at);

create table if not exists public.agreements (
  id text primary key,
  title text not null check (length(trim(title)) between 1 and 200),
  category text not null default 'Other',
  client_account_id uuid not null references public.accounts(id),
  provider_account_id uuid references public.accounts(id),
  provider_email text not null,
  amount numeric(20, 2) not null check (amount > 0),
  status text not null default 'Draft'
    check (status in ('Draft', 'Pending', 'Active Escrow', 'In Review', 'Completed', 'Disputed', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists agreements_client_account_idx on public.agreements(client_account_id);
create index if not exists agreements_provider_account_idx on public.agreements(provider_account_id);

create table if not exists public.milestones (
  id text primary key,
  agreement_id text not null references public.agreements(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 200),
  amount numeric(20, 2) not null check (amount > 0),
  status text not null default 'Draft'
    check (status in ('Draft', 'Locked', 'In Review', 'Settled', 'Revision Requested', 'In Dispute')),
  feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists milestones_agreement_id_idx on public.milestones(agreement_id);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  category text not null default 'info',
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_account_created_idx on public.notifications(account_id, created_at desc);

create table if not exists public.user_settings (
  account_id uuid primary key references public.accounts(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id text primary key,
  agreement_id text not null references public.agreements(id) on delete cascade,
  milestone_id text references public.milestones(id) on delete set null,
  transaction_type text not null check (transaction_type in ('payout', 'funding', 'refund')),
  amount numeric(20, 2) not null check (amount > 0),
  status text not null default 'simulated'
    check (status in ('simulated', 'pending', 'confirmed', 'failed')),
  network text,
  transaction_hash text,
  created_at timestamptz not null default now()
);

-- RLS is enabled as a safety baseline. The API server uses the service-role
-- credential only after verifying sessions and ownership. Do not expose that
-- credential in client components. Add reviewed user-scoped policies before
-- any direct browser access is introduced.
alter table public.accounts enable row level security;
alter table public.sessions enable row level security;
alter table public.agreements enable row level security;
alter table public.milestones enable row level security;
alter table public.notifications enable row level security;
alter table public.user_settings enable row level security;
alter table public.transactions enable row level security;
