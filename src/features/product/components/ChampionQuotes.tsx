import { CHAMPIONS } from '../../../data/champions';

/** Short club champion statements, above the customer reviews (Jay, 24 Dec 2026). */
export function ChampionQuotes() {
  return (
    <section aria-labelledby="champion-quotes-heading" className="mt-20 pt-12 border-t border-border">
      <h2 id="champion-quotes-heading" className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
        Where champions train.
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {CHAMPIONS.map((c) => (
          <div key={c.name} className="bg-card border border-border rounded-lg p-6 min-w-0">
            <p className="font-serif italic font-bold text-lg leading-snug text-accent mb-4">{c.headline}</p>
            <p className="font-sans text-base font-semibold text-foreground">{c.name}</p>
            <p className="font-sans text-sm text-muted-foreground">{c.credential}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
