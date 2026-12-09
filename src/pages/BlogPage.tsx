import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { sortedBlogPosts, formatPostDate } from '../data/blog';

/**
 * /blog - the article index. Every post is a plain <Link> in the server-rendered
 * HTML (no filter state, no "load more"), so a crawler reaches each one from
 * here without running JavaScript.
 */
export function BlogPage() {
  const [featured, ...rest] = sortedBlogPosts;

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
          <article className="border border-border bg-card p-8 sm:p-12 hover:border-accent/40 transition-colors">
            <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-4">
              Latest · {featured.category}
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
            <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6 max-w-2xl">
              {featured.excerpt}
            </p>
            <p className="font-sans text-sm text-muted-foreground mb-8">
              <time dateTime={featured.published}>{formatPostDate(featured.published)}</time> ·{' '}
              {featured.readMinutes} min read
            </p>
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="inline-block font-sans font-semibold text-xs tracking-widest uppercase px-10 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200"
            >
              Read the article
            </Link>
          </article>
        ) : (
          <p className="font-sans text-base text-muted-foreground">New articles are on the way.</p>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="more-articles" className="mt-16">
            <h2
              id="more-articles"
              className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8"
            >
              More articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
              {rest.map((post) => (
                <article key={post.slug} className="bg-background p-8 flex flex-col">
                  <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-3">
                    {post.category}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-foreground leading-snug mb-3">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="hover:text-accent transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <p className="font-sans text-xs text-muted-foreground mt-5">
                    <time dateTime={post.published}>{formatPostDate(post.published)}</time> ·{' '}
                    {post.readMinutes} min read
                  </p>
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
