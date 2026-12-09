import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ImagePlus, Loader2, Plus, Trash2 } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { CartDrawer } from '../../components/cart/CartDrawer';
import { Markdown } from '../../components/blog/Markdown';
import { useAuth } from '../../hooks/useAuth';
import { stashPostLoginRedirect } from '../../hooks/useRequireAuth';
import {
  checkBlogEditor,
  deletePost,
  fetchAllPostsForEditor,
  savePost,
  uploadBlogImage,
  type BlogPostInput,
} from '../../lib/blog';
import { formatPostDate, readMinutes, slugify, type BlogPost } from '../../data/blog';
import { errorMessage } from '../../lib/errors';

/**
 * /account/blog - where the team writes and publishes blog posts.
 *
 * Only accounts listed in Supabase `blog_editors` get past the check; RLS
 * enforces the same rule on every write, so this page's check is for the UI,
 * not for security. Under /account/, so robots.txt already disallows it and the
 * worker serves it the SPA shell.
 */

const inputClass =
  'w-full bg-background border border-border px-4 py-3 font-sans text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent';
const labelClass = 'block font-sans text-xs font-semibold uppercase tracking-widest text-foreground mb-2';
const primaryButton =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold text-xs tracking-widest uppercase px-6 py-3 min-h-[44px] bg-accent text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-50';
const secondaryButton =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold text-xs tracking-widest uppercase px-6 py-3 min-h-[44px] border border-border text-foreground hover:border-foreground transition-colors disabled:opacity-50';

const EMPTY: BlogPostInput = {
  slug: '',
  title: '',
  excerpt: '',
  category: '',
  cover_image: null,
  body: '',
  published: false,
};

export function AccountBlogPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [access, setAccess] = useState<'checking' | 'yes' | 'no' | 'unavailable'>('checking');

  useEffect(() => {
    if (isLoading || isAuthenticated) return;
    stashPostLoginRedirect();
    navigate({ to: '/login' });
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (!isAuthenticated) return;
    checkBlogEditor().then((ok) => setAccess(ok === 'unavailable' ? 'unavailable' : ok ? 'yes' : 'no'));
  }, [isAuthenticated]);

  const ready = !isLoading && isAuthenticated && access !== 'checking';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-2">
          Blog
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-10">Write a post</h1>

        {!ready ? (
          <div className="flex justify-center py-24" aria-label="Loading">
            <Loader2 className="w-6 h-6 text-accent animate-spin" />
          </div>
        ) : access === 'unavailable' ? (
          <Notice>
            The blog isn't set up yet. Run <code>supabase/migrations/0012_blog.sql</code> in the Supabase SQL
            Editor, then add your email to <code>blog_editors</code>.
          </Notice>
        ) : access === 'no' ? (
          <Notice>
            Your account ({user?.email}) isn't set up to write posts. Ask the site owner to add this email as
            a blog editor.
          </Notice>
        ) : (
          <Editor />
        )}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="font-sans text-sm text-muted-foreground leading-relaxed border border-border p-8">{children}</p>
  );
}

function Editor() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [editing, setEditing] = useState<BlogPost | 'new' | null>(null);

  const load = () => {
    setLoadError('');
    fetchAllPostsForEditor()
      .then(setPosts)
      .catch((err) => setLoadError(errorMessage(err)));
  };
  useEffect(load, []);

  if (editing) {
    return (
      <PostForm
        post={editing === 'new' ? null : editing}
        onDone={() => {
          setEditing(null);
          load();
        }}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="font-sans text-sm text-muted-foreground">
          Published posts appear on{' '}
          <Link to="/blog" className="text-accent hover:underline">
            the blog
          </Link>{' '}
          straight away.
        </p>
        <button type="button" className={primaryButton} onClick={() => setEditing('new')}>
          <Plus size={16} aria-hidden="true" /> New post
        </button>
      </div>

      {loadError && <p className="font-sans text-sm text-red-400 mb-4">{loadError}</p>}

      {!posts ? (
        <div className="flex justify-center py-16" aria-label="Loading posts">
          <Loader2 className="w-6 h-6 text-accent animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <Notice>No posts yet. Click "New post" to write your first one.</Notice>
      ) : (
        <ul className="divide-y divide-border border border-border">
          {posts.map((post) => (
            <li key={post.id} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 p-5">
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg font-bold text-foreground truncate">{post.title}</p>
                <p className="font-sans text-xs text-muted-foreground mt-1">
                  <span
                    className={
                      post.published ? 'text-accent font-semibold uppercase tracking-widest' : 'uppercase tracking-widest'
                    }
                  >
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                  {post.published_at && ` · ${formatPostDate(post.published_at)}`} · edited{' '}
                  {formatPostDate(post.updated_at)}
                </p>
              </div>
              <div className="flex gap-3 shrink-0">
                <Link to="/blog/$slug" params={{ slug: post.slug }} className={secondaryButton}>
                  {post.published ? 'View' : 'Preview'}
                </Link>
                <button type="button" className={primaryButton} onClick={() => setEditing(post)}>
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PostForm({ post, onDone }: { post: BlogPost | null; onDone: () => void }) {
  const [form, setForm] = useState<BlogPostInput>(
    post
      ? {
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          cover_image: post.cover_image,
          body: post.body,
          published: post.published,
        }
      : EMPTY,
  );
  const [saved, setSaved] = useState<BlogPost | null>(post);
  // The address follows the title until someone edits it, or the post has ever
  // been published (changing a live address breaks links to it).
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [busy, setBusy] = useState<string>('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const set = <K extends keyof BlogPostInput>(key: K, value: BlogPostInput[K]) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'title' && !slugTouched) next.slug = slugify(String(value));
      return next;
    });
    setNotice('');
    setError('');
  };

  const save = async (published: boolean) => {
    setError('');
    setNotice('');
    const slug = slugify(form.slug || form.title);
    if (!form.title.trim()) return setError('Add a title first.');
    if (!slug) return setError('Add a web address for the post.');
    if (published && !form.body.trim()) return setError('Write the post before publishing it.');
    setBusy(published ? 'publish' : 'save');
    try {
      const row = await savePost({ ...form, slug, title: form.title.trim(), published }, saved?.id);
      setSaved(row);
      setForm((prev) => ({ ...prev, slug: row.slug, published: row.published }));
      setSlugTouched(true);
      setNotice(
        row.published
          ? post?.published || saved?.published
            ? 'Changes saved. The live post is updated.'
            : 'Published. The post is now on the blog.'
          : 'Draft saved. Only editors can see it.',
      );
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy('');
    }
  };

  const remove = async () => {
    if (!saved) return onDone();
    if (!window.confirm(`Delete "${saved.title}"? This can't be undone.`)) return;
    setBusy('delete');
    try {
      await deletePost(saved.id);
      onDone();
    } catch (err) {
      setError(errorMessage(err));
      setBusy('');
    }
  };

  const upload = async (file: File | undefined, onUploaded: (url: string) => void) => {
    if (!file) return;
    setBusy('upload');
    setError('');
    try {
      onUploaded(await uploadBlogImage(file));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy('');
    }
  };

  const insertImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    upload(file, (url) => {
      const el = bodyRef.current;
      const at = el ? el.selectionStart : form.body.length;
      const snippet = `\n\n![Describe the photo](${url})\n\n`;
      set('body', form.body.slice(0, at) + snippet + form.body.slice(at));
    });
  };

  const live = saved?.published ?? false;
  const everPublished = Boolean(saved?.published_at);

  return (
    <div className="space-y-8">
      <button type="button" onClick={onDone} className="font-sans text-sm text-accent hover:underline">
        ← All posts
      </button>

      <div>
        <label htmlFor="post-title" className={labelClass}>Title</label>
        <input
          id="post-title"
          className={`${inputClass} font-serif text-xl sm:text-xl`}
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="How to Fix Your Slice in Three Sessions"
          maxLength={160}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="post-category" className={labelClass}>Topic (optional)</label>
          <input
            id="post-category"
            className={inputClass}
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            placeholder="Swing Path"
            maxLength={60}
          />
        </div>
        <div>
          <label htmlFor="post-slug" className={labelClass}>Web address</label>
          <div className="flex items-stretch min-w-0">
            <span className="hidden sm:flex items-center px-3 border border-r-0 border-border font-sans text-sm text-muted-foreground bg-muted shrink-0">
              /blog/
            </span>
            <input
              id="post-slug"
              className={`${inputClass} min-w-0`}
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'));
              }}
              onBlur={() => set('slug', slugify(form.slug))}
              placeholder="how-to-fix-your-slice"
              maxLength={100}
            />
          </div>
          {everPublished && (
            <p className="font-sans text-xs text-muted-foreground mt-2">
              This post has been published. Changing the address breaks links people have already shared.
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="post-excerpt" className={labelClass}>Summary</label>
        <textarea
          id="post-excerpt"
          className={`${inputClass} min-h-[88px]`}
          value={form.excerpt}
          onChange={(e) => set('excerpt', e.target.value)}
          placeholder="One or two sentences. Shown on the blog page and under the title in Google."
          maxLength={300}
        />
        <p className="font-sans text-xs text-muted-foreground mt-1">{form.excerpt.length}/300 · aim for under 155</p>
      </div>

      <div>
        <span className={labelClass}>Cover photo (optional)</span>
        {form.cover_image ? (
          <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
            <img src={form.cover_image} alt="Cover" className="w-full sm:w-72 h-44 object-cover border border-border" />
            <button type="button" className={secondaryButton} onClick={() => set('cover_image', null)}>
              Remove photo
            </button>
          </div>
        ) : (
          <label className={`${secondaryButton} cursor-pointer`}>
            <ImagePlus size={16} aria-hidden="true" />
            {busy === 'upload' ? 'Uploading…' : 'Upload cover photo'}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                upload(file, (url) => set('cover_image', url));
              }}
            />
          </label>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-2">
          <div role="tablist" aria-label="Post body" className="flex">
            {(['write', 'preview'] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`font-sans text-xs font-semibold uppercase tracking-widest px-5 py-3 min-h-[44px] border ${
                  tab === t ? 'border-accent text-accent' : 'border-border text-muted-foreground'
                }`}
              >
                {t === 'write' ? 'Write' : 'Preview'}
              </button>
            ))}
          </div>
          {tab === 'write' && (
            <label className={`${secondaryButton} cursor-pointer`}>
              <ImagePlus size={16} aria-hidden="true" />
              {busy === 'upload' ? 'Uploading…' : 'Add photo to post'}
              <input type="file" accept="image/*" className="sr-only" onChange={insertImage} />
            </label>
          )}
        </div>

        {tab === 'write' ? (
          <>
            <label htmlFor="post-body" className="sr-only">Post</label>
            <textarea
              id="post-body"
              ref={bodyRef}
              className={`${inputClass} min-h-[420px] leading-relaxed`}
              value={form.body}
              onChange={(e) => set('body', e.target.value)}
              placeholder={'Start writing…\n\n## A section heading\n\nA paragraph. Leave a blank line between paragraphs.\n\n- A bullet point\n- Another one'}
            />
            <details className="mt-3 font-sans text-xs text-muted-foreground">
              <summary className="cursor-pointer">Formatting help</summary>
              <ul className="mt-3 space-y-1 leading-relaxed">
                <li><code>## Heading</code> or <code>### Smaller heading</code> on its own line</li>
                <li><code>**bold**</code> and <code>*italic*</code></li>
                <li><code>- item</code> for bullets, <code>1. item</code> for numbered steps</li>
                <li><code>[link text](/product/tour-pure-men)</code> for a link (any page on the site, or a full https:// address)</li>
                <li><code>&gt; text</code> for a pull quote</li>
                <li>Blank line between paragraphs. "Add photo to post" inserts a photo where your cursor is; change "Describe the photo" to a short description.</li>
              </ul>
            </details>
          </>
        ) : (
          <div className="border border-border p-6 sm:p-10 min-h-[420px]">
            {form.body.trim() ? (
              <Markdown source={form.body} />
            ) : (
              <p className="font-sans text-sm text-muted-foreground">Nothing to preview yet.</p>
            )}
          </div>
        )}
        <p className="font-sans text-xs text-muted-foreground mt-2">About {readMinutes(form.body)} min read</p>
      </div>

      {error && <p className="font-sans text-sm text-red-400" role="alert">{error}</p>}
      {notice && <p className="font-sans text-sm text-accent" role="status">{notice}</p>}

      <div className="flex flex-wrap gap-3 border-t border-border pt-6">
        {live ? (
          <>
            <button type="button" className={primaryButton} disabled={Boolean(busy)} onClick={() => save(true)}>
              {busy === 'publish' ? 'Saving…' : 'Save changes'}
            </button>
            <button type="button" className={secondaryButton} disabled={Boolean(busy)} onClick={() => save(false)}>
              Unpublish
            </button>
          </>
        ) : (
          <>
            <button type="button" className={primaryButton} disabled={Boolean(busy)} onClick={() => save(true)}>
              {busy === 'publish' ? 'Publishing…' : 'Publish'}
            </button>
            <button type="button" className={secondaryButton} disabled={Boolean(busy)} onClick={() => save(false)}>
              {busy === 'save' ? 'Saving…' : 'Save draft'}
            </button>
          </>
        )}
        {saved && (
          <Link to="/blog/$slug" params={{ slug: saved.slug }} className={secondaryButton}>
            {live ? 'View post' : 'Preview post'}
          </Link>
        )}
        <button
          type="button"
          className={`${secondaryButton} sm:ml-auto`}
          disabled={Boolean(busy)}
          onClick={remove}
        >
          <Trash2 size={16} aria-hidden="true" /> {saved ? 'Delete' : 'Discard'}
        </button>
      </div>
    </div>
  );
}
