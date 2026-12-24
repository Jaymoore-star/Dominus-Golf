import { useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { BetaSignup, type BetaProduct } from '../components/BetaSignup';

/**
 * /waitlist - "tell me when Tour Pure is back" sign-ups, one list per model.
 *
 * Emails go to Supabase `beta_signups` with product = tour-pure-men / -women /
 * -jr (migration 0014), so the counts per model show how many of each to
 * order. `?model=women` or `?model=jr` shows THAT waitlist only, with no trace of
 * the other model (Jay, 24 Dec 2026); the cards and product pages link here that
 * way. Plain /waitlist (footer, FAQ) has no model to go on, so it asks.
 *
 * Copy states only what the catalogue already says: no restock date, no price
 * promise, no performance claim.
 */

type Model = { id: BetaProduct; label: string; short: string; name: string; when: string };

// Men's is left off while it is in stock (Jay, 10 Dec 2026) - it has a Buy
// button instead. Put this line back when it sells out:
//   { id: 'tour-pure-men', label: "Men's", short: 'men', name: "Tour Pure Men's", when: '...' },
const MODELS: Model[] = [
  { id: 'tour-pure-women', label: "Women's", short: 'women', name: "Tour Pure Women's", when: 'Q1 2027' },
  { id: 'tour-pure-jr', label: 'Junior', short: 'jr', name: 'Tour Pure Jr', when: 'Q2 2027' },
];

export function WaitlistPage() {
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const wanted = new URLSearchParams(search).get('model');
  // Set when the link named a model: the page is then about that one only.
  const only = MODELS.find((m) => m.short === wanted);
  const [picked, setPicked] = useState<Model>(MODELS[0]);
  const model = only ?? picked;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="band-dark bg-muted py-20 sm:py-28 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-5">
            {only ? `${only.name} waitlist` : 'Tour Pure waitlist'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-[1.08] mb-6">
            Be first when yours is ready.
          </h1>
          <p className="font-sans text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            {only
              ? `${only.name} is coming ${only.when}. Leave your email.`
              : "Women's is coming Q1 2027. Jr is coming Q2 2027. Pick your model and leave your email."}{' '}
            You'll hear from us the moment it's ready to ship, before anyone else.
          </p>

          {!only && (
          <fieldset className="mb-6">
            <legend className="font-sans text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
              Which model?
            </legend>
            <div className="flex flex-wrap gap-3">
              {MODELS.map((m) => {
                const active = m.id === model.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPicked(m)}
                    className={`min-h-[48px] px-6 font-sans text-sm font-semibold tracking-wider uppercase border transition-colors ${
                      active
                        ? 'border-accent bg-accent/15 text-accent'
                        : 'border-border text-foreground hover:border-accent/60'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          )}

          <div className="max-w-xl">
            {/* key: a new form per model, so joining one list leaves the others open */}
            <BetaSignup
              key={model.id}
              product={model.id}
              buttonLabel="Join the waitlist"
              successMessage={`You're on the ${model.label} Tour Pure waitlist. We'll email you as soon as it's ready.`}
            />
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-10">What you're waiting for</h2>
        <div className="grid gap-px bg-border border border-border sm:grid-cols-3">
          <div className="bg-card p-8 min-w-0">
            <div className="w-10 h-px bg-accent mb-5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-3">See what's wrong</h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              The visual aid reads Open or Closed and Steep or Flat on every rep, so you know what to
              fix instead of guessing.
            </p>
          </div>
          <div className="bg-card p-8 min-w-0">
            <div className="w-10 h-px bg-accent mb-5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-3">A plan with every Tour Pure</h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              Every Tour Pure comes with the Ultimate Guide to Master the Game, a 90-day training program, as a
              free download.
            </p>
          </div>
          <div className="bg-card p-8 min-w-0">
            <div className="w-10 h-px bg-accent mb-5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-3">30 minutes a day</h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              Train at home or on the range. No bucket of balls needed. Slow, controlled reps until the right
              swing becomes your swing.
            </p>
          </div>
        </div>

        <section className="mt-16 sm:mt-20 border border-accent/30 bg-card p-8 sm:p-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3">A proven design</h2>
          <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-2xl">
            Invented by Jay Moore in 2010 to fix his own game, the Tour Pure design has already sold nationally
            at DICK'S Sporting Goods and Golf Galaxy. Now it's back, sold direct by the family that built it.
          </p>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
