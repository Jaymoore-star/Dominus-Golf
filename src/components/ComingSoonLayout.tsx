import type { ReactNode } from 'react';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { CartDrawer } from './cart/CartDrawer';
import { BetaSignup, type BetaProduct } from './BetaSignup';

/**
 * Shared shell for coming-soon / beta pages (/mycoach, /truimpact).
 * No entrance animation above the fold: the prerenderer would bake
 * `opacity:0` into the server HTML (see CLAUDE.md).
 */

export interface ComingSoonFeature {
  title: string;
  body: string;
}

export function ComingSoonLayout({
  product,
  eyebrow,
  title,
  lede,
  signupHeading,
  signupBody,
  buttonLabel,
  featuresHeading,
  features,
  signupNote,
  children,
}: {
  product: BetaProduct;
  eyebrow: string;
  title: string;
  lede: string;
  signupHeading: string;
  signupBody: string;
  buttonLabel: string;
  featuresHeading: string;
  features: ComingSoonFeature[];
  /** A line under the first sign-up form, e.g. a way in for people who already have access. */
  signupNote?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="band-dark bg-muted py-20 sm:py-28 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-5">
            {eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold text-foreground leading-[1.05] mb-6 max-w-4xl">
            {title}
          </h1>
          <p className="font-sans text-lg text-muted-foreground leading-relaxed max-w-2xl mb-10">{lede}</p>
          <div className="max-w-xl">
            <BetaSignup product={product} buttonLabel={buttonLabel} />
          </div>
          {signupNote}
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-10">{featuresHeading}</h2>
        <div className="grid gap-px bg-border border border-border sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="bg-card p-8 min-w-0 sm:last:odd:col-span-2">
              <div className="w-10 h-px bg-accent mb-5" aria-hidden="true" />
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{f.title}</h3>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>

        {children}

        <section className="mt-16 sm:mt-20 border border-accent/30 bg-card p-8 sm:p-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3">{signupHeading}</h2>
          <p className="font-sans text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl">{signupBody}</p>
          <div className="max-w-xl">
            <BetaSignup product={product} buttonLabel={buttonLabel} />
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
