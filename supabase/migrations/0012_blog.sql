-- Blog posts, written from /account/blog on the site.
--
-- Run this once against the Dominus Golf Supabase project:
--   Dashboard → SQL Editor → New query → paste → Run.
--
-- Then add each person allowed to write posts (the email they sign in with):
--   insert into public.blog_editors (email) values ('name@example.com');
--
-- Until this has been run, /blog shows "New articles are on the way" and the
-- editor explains that the blog is not set up yet: nothing throws.

-- ── Who may write ─────────────────────────────────────────────────────────────
-- By sign-in email rather than user id, so an editor can be added before they
-- have an account. Not readable from the client; is_blog_editor() answers for
-- the current user only.
create table if not exists public.blog_editors (
  email      text        primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

alter table public.blog_editors enable row level security;
-- No policies: the table is invisible to anon and authenticated roles.

create or replace function public.is_blog_editor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.blog_editors
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

grant execute on function public.is_blog_editor() to anon, authenticated;

-- ── Posts ─────────────────────────────────────────────────────────────────────
create table if not exists public.blog_posts (
  id           uuid        primary key default gen_random_uuid(),
  slug         text        not null unique
                           check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  title        text        not null check (char_length(title) between 1 and 160),
  -- Card text on /blog and the meta description in Google.
  excerpt      text        not null default '' check (char_length(excerpt) <= 300),
  category     text        not null default '' check (char_length(category) <= 60),
  cover_image  text,
  -- Markdown: ## headings, - lists, **bold**, [links](/path), ![images](url).
  body         text        not null default '' check (char_length(body) <= 100000),
  published    boolean     not null default false,
  -- Set the first time a post is published; kept if it is later unpublished
  -- and republished, so its date does not jump.
  published_at timestamptz,
  author_id    uuid        references auth.users (id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists blog_posts_published_idx
  on public.blog_posts (published, published_at desc);

create or replace function public.blog_posts_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch
  before insert or update on public.blog_posts
  for each row execute function public.blog_posts_touch();

alter table public.blog_posts enable row level security;

-- Anyone, signed in or not (and the build), reads published posts.
drop policy if exists "blog_posts_public_read" on public.blog_posts;
create policy "blog_posts_public_read"
  on public.blog_posts for select
  using (published or public.is_blog_editor());

drop policy if exists "blog_posts_editor_insert" on public.blog_posts;
create policy "blog_posts_editor_insert"
  on public.blog_posts for insert to authenticated
  with check (public.is_blog_editor());

drop policy if exists "blog_posts_editor_update" on public.blog_posts;
create policy "blog_posts_editor_update"
  on public.blog_posts for update to authenticated
  using (public.is_blog_editor())
  with check (public.is_blog_editor());

drop policy if exists "blog_posts_editor_delete" on public.blog_posts;
create policy "blog_posts_editor_delete"
  on public.blog_posts for delete to authenticated
  using (public.is_blog_editor());

-- ── Images ────────────────────────────────────────────────────────────────────
-- Public bucket: post images are shown to everyone. Only editors upload.
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do update set public = true;

drop policy if exists "blog_images_public_read" on storage.objects;
create policy "blog_images_public_read"
  on storage.objects for select
  using (bucket_id = 'blog-images');

drop policy if exists "blog_images_editor_insert" on storage.objects;
create policy "blog_images_editor_insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'blog-images' and public.is_blog_editor());

drop policy if exists "blog_images_editor_delete" on storage.objects;
create policy "blog_images_editor_delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'blog-images' and public.is_blog_editor());
