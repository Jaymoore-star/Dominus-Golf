import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { snapshotPosts, formatPostDate, readMinutes, type BlogPost } from '../data/blog';
import { fetchPublishedPosts } from '../lib/blog';

/**
 * /blog - the article index.
 *
 * First paint (and the prerendered HTML) comes from the build snapshot, so a
 * crawler gets every post as a plain link. The live list then replaces it, so a
 * post published since the last deploy appears without waiting for one.
 */
export function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(snapshotPosts);

  useEffect(() => {
    let cancelled = false;
    fetchPublishedPosts().then((live) => {
      if (!cancelled && live) setPosts(live);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="band-dark bg-muted py-20 sm:py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
            The Dominus Journal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6 max-w-3xl">
            Golf Swing Drills and Practice Guides
          </h1>
          <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-2xl">
            Drills, swing path basics and practice plans from the Dominus Golf team. Short reads you can take straight to your next session.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {featured ? (
          <article className="border border-border bg-card overflow-hidden hover:border-accent/40 transition-colors md:flex">
            {featured.cover_image && (
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="block md:w-1/2 shrink-0 bg-muted"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={featured.cover_image} alt="" className="w-full h-64 md:h-full object-cover" />
              </Link>
            )}
            <div className="p-8 sm:p-12 min-w-0">
              <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-4">
                Latest{featured.category ? ` · ${featured.category}` : ''}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-5">
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  className="hover:text-accent transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>
              {featured.excerpt && (
                <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6">{featured.excerpt}</p>
              )}
              <p className="font-sans text-sm text-muted-foreground mb-8">
                <time dateTime={featured.published_at ?? undefined}>{formatPostDate(featured.published_at)}</time> ·{' '}
                {readMinutes(featured.body)} min read
              </p>
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="inline-block font-sans font-semibold text-xs tracking-widest uppercase px-10 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200"
              >
                Read the article
              </Link>
            </div>
          </article>
        ) : (
          <p className="font-sans text-base text-muted-foreground border border-border p-10 text-center">
            New articles are on the way.
          </p>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="more-articles" className="mt-16">
            <h2 id="more-articles" className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
              More articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
              {rest.map((post) => (
                <article key={post.id} className="bg-background flex flex-col">
                  {post.cover_image && (
                    <Link to="/blog/$slug" params={{ slug: post.slug }} tabIndex={-1} aria-hidden="true">
                      <img src={post.cover_image} alt="" loading="lazy" className="w-full h-48 object-cover" />
                    </Link>
                  )}
                  <div className="p-8 flex flex-col flex-1">
                    {post.category && (
                      <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-3">
                        {post.category}
                      </p>
                    )}
                    <h3 className="font-serif text-xl font-bold text-foreground leading-snug mb-3">
                      <Link
                        to="/blog/$slug"
                        params={{ slug: post.slug }}
                        className="hover:text-accent transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                    <p className="font-sans text-xs text-muted-foreground mt-5">
                      <time dateTime={post.published_at ?? undefined}>{formatPostDate(post.published_at)}</time> ·{' '}
                      {readMinutes(post.body)} min read
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Training guides</h2>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Looking for how to use your gear? Start with the{' '}
            <Link to="/tour-pure-guide" className="text-accent hover:underline">
              Tour Pure training guide
            </Link>
            , the{' '}
            <Link to="/feel-right-band-guide" className="text-accent hover:underline">
              Feel Right Band guide
            </Link>{' '}
            or{' '}
            <Link to="/beginners" className="text-accent hover:underline">
              golf training for beginners
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
