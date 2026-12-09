import { Fragment, type ReactNode } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { NotFoundPage } from './NotFoundPage';
import { blogPostBySlug, formatPostDate, type BlogBlock } from '../data/blog';
import { products } from '../data/products';
import { href } from '../lib/routerLinks';

/**
 * Renders the two inline forms blog.ts allows: [text](/path) and **bold**.
 * Links go through the router <Link>, since a plain <a href="/..."> reloads the app.
 */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)]*)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[1]) {
      out.push(
        <Link key={key++} to={href(match[2])} className="text-accent hover:underline">
          {match[1]}
        </Link>,
      );
    } else {
      out.push(
        <strong key={key++} className="font-semibold text-foreground">
          {match[3]}
        </strong>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const body = 'font-sans text-base text-muted-foreground leading-relaxed';

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={block.id} className="font-serif text-2xl sm:text-3xl font-bold text-foreground mt-14 mb-5">
          {block.text}
        </h2>
      );
    case 'h3':
      return <h3 className="font-serif text-xl font-bold text-foreground mt-8 mb-3">{block.text}</h3>;
    case 'p':
      return <p className={`${body} mb-5`}>{inline(block.text)}</p>;
    case 'ul':
      return (
        <ul className={`${body} list-disc pl-6 space-y-2 mb-6`}>
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className={`${body} list-decimal pl-6 space-y-3 mb-6`}>
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ol>
      );
    case 'note':
      return (
        <p className="font-sans text-sm text-muted-foreground leading-relaxed bg-accent/10 border border-accent/20 p-6 mb-6">
          {inline(block.text)}
        </p>
      );
    case 'drill':
      return (
        <section className="border border-border bg-card p-6 sm:p-8 mb-6">
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">{block.title}</h3>
          <p className="font-sans text-sm text-muted-foreground mb-4">
            <span className="font-semibold text-accent">Fixes:</span> {block.fixes}
          </p>
          {block.intro && <p className={`${body} mb-4`}>{inline(block.intro)}</p>}
          <ol className={`${body} list-decimal pl-6 space-y-2 mb-5`}>
            {block.steps.map((step) => (
              <li key={step}>{inline(step)}</li>
            ))}
          </ol>
          <dl className="grid gap-3 font-sans text-sm text-muted-foreground leading-relaxed">
            <div>
              <dt className="inline font-semibold text-foreground">Reps: </dt>
              <dd className="inline">{block.reps}</dd>
            </div>
            {block.feel && (
              <div>
                <dt className="inline font-semibold text-foreground">You should feel: </dt>
                <dd className="inline">{block.feel}</dd>
              </div>
            )}
            {block.mistake && (
              <div>
                <dt className="inline font-semibold text-foreground">Common mistake: </dt>
                <dd className="inline">{inline(block.mistake)}</dd>
              </div>
            )}
          </dl>
        </section>
      );
    case 'table':
      return (
        <div className="overflow-x-auto border border-border mb-6">
          <table className="w-full font-sans text-sm text-left">
            <thead className="bg-muted">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3 text-muted-foreground align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function BlogPostPage() {
  const { slug } = useParams({ from: '/blog/$slug' });
  const post = blogPostBySlug(slug);
  if (!post) return <NotFoundPage />;

  const related = (post.products ?? [])
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <article>
        <header className="band-dark bg-muted py-16 sm:py-20 border-b border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="font-sans text-xs text-muted-foreground mb-6">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/blog" className="hover:text-foreground">Blog</Link>
            </nav>
            <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
              {post.category}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
              {post.title}
            </h1>
            <p className="font-sans text-sm text-muted-foreground">
              {post.reviewedBy && (
                <>
                  Reviewed by{' '}
                  <Link to={href(post.reviewedBy.path)} className="text-accent hover:underline">
                    {post.reviewedBy.name}
                  </Link>
                  , {post.reviewedBy.credential} ·{' '}
                </>
              )}
              {post.updated ? 'Updated ' : ''}
              <time dateTime={post.updated ?? post.published}>
                {formatPostDate(post.updated ?? post.published)}
              </time>{' '}
              · {post.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          {post.answer && (
            <p className="font-sans text-lg text-foreground leading-relaxed border-l-2 border-accent pl-6 mb-10">
              {post.answer}
            </p>
          )}

          {post.body.map((block, i) => (
            <Fragment key={i}>
              <Block block={block} />
            </Fragment>
          ))}

          {related.length > 0 && (
            <section aria-labelledby="train-with-it" className="mt-16 border-t border-border pt-10">
              <h2 id="train-with-it" className="font-serif text-2xl font-bold text-foreground mb-6">
                Train with it
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((p) => (
                  <li key={p.id} className="min-w-0">
                    <Link
                      to="/product/$id"
                      params={{ id: p.id }}
                      className="flex sm:block items-center border border-border hover:border-accent/40 transition-colors"
                    >
                      {/* White tile, as on every product photo (CLAUDE.md). A
                          small square beside the name on phones, full width above. */}
                      <div className="bg-white aspect-square w-24 sm:w-auto shrink-0 flex items-center justify-center p-2 sm:p-4">
                        <img src={p.image} alt={p.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="p-4 min-w-0">
                        <p className="font-sans text-sm font-semibold text-foreground truncate">{p.name}</p>
                        <p className="font-sans text-sm text-muted-foreground">${p.price.toFixed(2)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="font-sans text-sm text-muted-foreground mt-12">
            <Link to="/blog" className="text-accent hover:underline">
              ← All articles
            </Link>
          </p>
        </div>
      </article>

      <Footer />
      <CartDrawer />
    </div>
  );
}
