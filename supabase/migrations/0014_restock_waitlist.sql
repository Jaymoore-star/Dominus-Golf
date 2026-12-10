-- Restock waitlist (/waitlist on the site): lets beta_signups also hold
-- "tell me when it's back" sign-ups for each Tour Pure model.
--
-- Run once in the Supabase SQL Editor, after 0013. Until it has run, the
-- waitlist form says sign-ups are not open yet; the MyCoach and TruImpact
-- forms keep working either way.
--
-- Count demand per model in the SQL Editor:
--   select product, count(*) from public.beta_signups group by product;

alter table public.beta_signups drop constraint if exists beta_signups_product_check;
alter table public.beta_signups add constraint beta_signups_product_check
  check (product in ('mycoach', 'truimpact', 'tour-pure-men', 'tour-pure-women', 'tour-pure-jr'));
