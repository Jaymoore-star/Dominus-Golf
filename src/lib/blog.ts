/**
 * Live blog reads and the editor's writes, against Supabase `blog_posts`
 * (supabase/migrations/0012_blog.sql). Types and pure helpers are in
 * src/data/blog.ts, which the build can import without this client.
 */
import { supabase } from './supabase';
import type { BlogPost } from '../data/blog';

const COLUMNS =
  'id,slug,title,excerpt,category,cover_image,body,published,published_at,updated_at';
const IMAGE_BUCKET = 'blog-images';

/** Published posts, newest first. null when the read failed (keep the snapshot). */
export async function fetchPublishedPosts(): Promise<BlogPost[] | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select(COLUMNS)
    .eq('published', true)
    .order('published_at', { ascending: false });
  if (error) return null;
  return data as BlogPost[];
}

/**
 * One published post. `undefined` = it doesn't exist (or isn't published),
 * null = the read failed. An editor also gets their drafts, via RLS, which is
 * what makes the editor's "Preview" link work.
 */
export async function fetchPostBySlug(slug: string): Promise<BlogPost | undefined | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select(COLUMNS)
    .eq('slug', slug)
    .maybeSingle();
  if (error) return null;
  return (data as BlogPost | null) ?? undefined;
}

/**
 * Whether the signed-in user may write posts. 'unavailable' means the
 * migration has not been run yet, so the editor can say so instead of
 * pretending the user lacks access.
 */
export async function checkBlogEditor(): Promise<boolean | 'unavailable'> {
  const { data, error } = await supabase.rpc('is_blog_editor');
  if (error) return 'unavailable';
  return data === true;
}

/** Every post, drafts included. Editors only (RLS). */
export async function fetchAllPostsForEditor(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select(COLUMNS)
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return data as BlogPost[];
}

export type BlogPostInput = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_image: string | null;
  body: string;
  published: boolean;
};

/** Create (no id) or update a post. Returns the saved row. */
export async function savePost(input: BlogPostInput, id?: string): Promise<BlogPost> {
  const query = id
    ? supabase.from('blog_posts').update(input).eq('id', id)
    : supabase.from('blog_posts').insert(input);
  const { data, error } = await query.select(COLUMNS).single();
  if (error) {
    // 23505 = unique violation; the only unique column is slug.
    if (error.code === '23505') {
      throw new Error('Another post already uses this web address. Change the address and save again.');
    }
    throw error;
  }
  return data as BlogPost;
}

export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) throw error;
}

/** Uploads an image and returns its public URL. */
export async function uploadBlogImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > 8 * 1024 * 1024) throw new Error('Images must be under 8 MB.');
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}
