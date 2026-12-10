-- Beta tester sign-ups for products that are not out yet
-- (/mycoach and /truimpact on the site).
--
-- Run once in the Supabase SQL Editor. Until it has run, the sign-up form on
-- those pages says sign-ups are not open yet instead of failing silently.
--
-- Anyone can add their email; nobody can read the list from the browser.
-- Read it in the Supabase dashboard: Table Editor -> beta_signups.

create table if not exists public.beta_signups (
  id         uuid        primary key default gen_random_uuid(),
  product    text        not null check (product in ('mycoach', 'truimpact')),
  email      text        not null check (email = lower(email) and char_length(email) between 3 and 254),
  created_at timestamptz not null default now(),
  unique (product, email)
);

alter table public.beta_signups enable row level security;

-- Insert only. There is deliberately no select, update or delete policy, so the
-- list cannot be read or changed with the public key.
drop policy if exists "beta_signups_public_insert" on public.beta_signups;
create policy "beta_signups_public_insert"
  on public.beta_signups for insert
  to anon, authenticated
  with check (true);
