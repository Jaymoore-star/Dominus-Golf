import { useEffect, useState } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { Markdown } from '../components/blog/Markdown';
import { NotFoundPage } from './NotFoundPage';
import { snapshotPostBySlug, formatPostDate, readMinutes, type BlogPost } from '../data/blog';
import { fetchPostBySlug } from '../lib/blog';

/**
 * /blog/$slug. Renders the build snapshot first (that is the prerendered
 * HTML), then the live row, so edits show without a deploy. A post published
 * since the last deploy is not in the snapshot: the worker serves the SPA shell
 * for /blog/* and this page loads it live.
 */
export function BlogPostPage() {
  const { slug } = useParams({ from: '/blog/$slug' });
  const snapshot = snapshotPostBySlug(slug);
  const [post, setPost] = useState<BlogPost | undefined>(snapshot);
  const [status, setStatus] = useState<'loading' | 'done'>(snapshot ? 'done' : 'loading');

  useEffect(() => {
    let cancelled = false;
    setPost(snapshotPostBySlug(slug));
    fetchPostBySlug(slug).then((live) => {
      if (cancelled) return;
      // null = the read failed: keep whatever the snapshot had.
      if (live !== null) setPost(live);
      setStatus('done');
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!post && status === 'done') return <NotFoundPage />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {!post ? (
        <div className="flex justify-center py-40" aria-label="Loading article">
          <Loader2 className="w-6 h-6 text-accent animate-spin" />
        </div>
      ) : (
        <article>
          <header className="band-dark bg-muted py-16 sm:py-20 border-b border-border">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <nav aria-label="Breadcrumb" className="font-sans text-xs text-muted-foreground mb-6">
                <Link to="/" className="hover:text-foreground">Home</Link>
                <span aria-hidden="true"> / </span>
                <Link to="/blog" className="hover:text-foreground">Blog</Link>
              </nav>
              {!post.published && (
                <p className="inline-block font-sans text-xs font-semibold uppercase tracking-widest bg-accent text-accent-foreground px-3 py-1 mb-5">
                  Draft preview: only editors can see this
                </p>
              )}
              {post.category && (
                <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
                  {post.category}
                </p>
              )}
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
                {post.title}
              </h1>
              <p className="font-sans text-sm text-muted-foreground">
                {post.published_at && (
                  <>
                    <time dateTime={post.published_at}>{formatPostDate(post.published_at)}</time> ·{' '}
                  </>
                )}
                {readMinutes(post.body)} min read
              </p>
            </div>
          </header>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            {post.cover_image && (
              <img src={post.cover_image} alt="" className="w-full h-auto border border-border mb-10" />
            )}
            {post.excerpt && (
              <p className="font-sans text-lg text-foreground leading-relaxed border-l-2 border-accent pl-6 mb-10">
                {post.excerpt}
              </p>
            )}

            <Markdown source={post.body} />

            <section className="mt-16 border-t border-border pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Train with Tour Pure</h2>
                <p className="font-sans text-sm text-muted-foreground">
                  See your swing path on every rep, at home or on the range.
                </p>
              </div>
              <Link
                to="/shop/$category"
                params={{ category: 'training-system' }}
                className="inline-block text-center font-sans font-semibold text-xs tracking-widest uppercase px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200 shrink-0"
              >
                Shop training systems
              </Link>
            </section>

            <p className="font-sans text-sm text-muted-foreground mt-12">
              <Link to="/blog" className="text-accent hover:underline">
                ← All articles
              </Link>
            </p>
          </div>
        </article>
      )}

      <Footer />
      <CartDrawer />
    </div>
  );
}
