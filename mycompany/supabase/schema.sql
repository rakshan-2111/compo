-- Supabase Free Tier Schema for Gravitax Innovations Quote & Contact Submissions
-- Run this SQL inside your Supabase SQL Editor if enabling database persistence.

create table if not exists public.quote_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  company text,
  project_type text not null,
  budget_inr text not null,
  timeline text not null,
  details text not null,
  reference_url text
);

alter table public.quote_submissions enable row level security;

-- Only service_role (Next.js API route) inserts and reads submissions by default.
create policy "Service role full access"
  on public.quote_submissions
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
