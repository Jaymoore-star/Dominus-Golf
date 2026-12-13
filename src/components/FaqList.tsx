import { Link } from '@tanstack/react-router';
import type { Faq } from '../data/faqs';

/*
 * Native <details>: a closed answer stays in the HTML (the browser only hides
 * it), so crawlers read every answer - CLAUDE.md, "content a crawler must read
 * cannot be conditionally mounted". No JS state needed.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-border">
      {items.map((f) => (
        <details key={f.id} id={f.id} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
              {f.question}
            </h3>
            <span
              aria-hidden="true"
              className="shrink-0 w-6 h-6 flex items-center justify-center border border-border text-muted-foreground transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="pb-6 pr-10">
            <p className="font-sans text-base text-muted-foreground leading-relaxed">{f.answer}</p>
            {f.link && (
              'productId' in f.link ? (
                <Link
                  to="/product/$id"
                  params={{ id: f.link.productId }}
                  className="mt-3 inline-block font-sans text-sm font-semibold text-accent hover:underline"
                >
                  {f.link.label} →
                </Link>
              ) : (
                <Link
                  to={f.link.to}
                  className="mt-3 inline-block font-sans text-sm font-semibold text-accent hover:underline"
                >
                  {f.link.label} →
                </Link>
              )
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
