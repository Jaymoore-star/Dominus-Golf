/**
 * Blog post types and pure helpers.
 *
 * Posts are written on the site at /account/blog and stored in Supabase
 * (`blog_posts`, supabase/migrations/0012_blog.sql). Pages read them live, so a
 * published post appears straight away.
 *
 * The build also snapshots published posts into blogPosts.generated.ts
 * (scripts/fetch-blog-posts.mjs, same pattern as the review ratings), so each
 * post is prerendered with its real HTML and listed in sitemap.xml - the copy a
 * crawler that runs no JavaScript reads. A post published since the last deploy
 * is served the SPA shell until the next one (worker/index.ts, /blog/).
 *
 * No Supabase import here: vite.config.ts and pageSeo.ts import this file at
 * build time, where the browser client cannot be created.
 */
import { BLOG_POSTS } from './blogPosts.generated';

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_image: string | null;
  /** Markdown, rendered by components/blog/Markdown.tsx. */
  body: string;
  published: boolean;
  published_at: string | null;
  updated_at: string;
};

/** Published posts as of the last build, newest first. */
export const snapshotPosts: BlogPost[] = [...BLOG_POSTS].sort((a, b) =>
  (b.published_at ?? '').localeCompare(a.published_at ?? ''),
);

export function snapshotPostBySlug(slug: string): BlogPost | undefined {
  return snapshotPosts.find((post) => post.slug === slug);
}

/** "Dec 9, 2026", fixed to UTC so the prerendered HTML and the browser agree. */
export function formatPostDate(iso: string | null | undefined): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** About 220 words a minute, never less than 1. */
export function readMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** "How to Fix a Slice!" -> "how-to-fix-a-slice". Matches the slug check in the migration. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)
    .replace(/-+$/, '');
}
