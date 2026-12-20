-- GrowthPilot Phase 2 database schema (Supabase / Postgres)
-- Run this in Supabase: Dashboard -> SQL Editor -> New query -> Run.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text default '',
  source text default 'Website',
  status text not null default 'New'
    check (status in ('New','Contacted','Qualified','Won','Lost')),
  created_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  channel text not null check (channel in ('Google Ads','Meta Ads','Social Organic','Email Marketing')),
  budget numeric not null default 0,
  cpc numeric not null default 0,
  conversion_rate numeric not null default 0,
  sale_value numeric not null default 0,
  close_rate numeric not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_created_idx on public.leads (created_at desc);

-- Row Level Security: the API uses the service-role key server-side only.
-- No public policies are created, so anon/browser access is denied by default.
alter table public.leads enable row level security;
alter table public.campaigns enable row level security;

-- API access: service_role (server-side only) needs table privileges.
grant select, insert, update, delete on public.leads to service_role;
grant select, insert, update, delete on public.campaigns to service_role;
