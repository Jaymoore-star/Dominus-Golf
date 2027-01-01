-- Marks which beta sign-ups Jay has been emailed about (backend/betaAlerts.ts).
-- Everyone already on the list counts as told, so the first run does not re-announce them.
-- The "is null" check makes this safe to run twice only before alerts are live.

alter table public.beta_signups add column if not exists alerted_at timestamptz;

update public.beta_signups set alerted_at = now() where alerted_at is null;
