import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="bg-black text-white py-20 px-4 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
            About Dominus Golf
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
            I built it. <br className="sm:hidden" />
            Then I went to work.
          </h1>
          <div className="w-20 h-1 bg-accent mx-auto" />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        {/* Jay's own story, approved 31 Dec 2026. Keep it this short and add no personal
            details. No SKLZ here; that question stays on /faq. */}
        <section className="mb-20 space-y-6 font-sans text-xl leading-relaxed text-foreground">
          <p>I made it to help my own swing. The more I worked, the more I believed.</p>
          <p>Then I started winning.</p>
          <p>A tour pro saw it and told me to put it on the market.</p>
          <p>Now it&rsquo;s your turn. Go to work.</p>
          <p className="text-base text-muted-foreground">Jay Moore, Founder</p>
        </section>

        {/* Wording approved by Jay, 23 Dec 2026. The problem is how golf is taught,
            never other training aids. */}
        <div className="space-y-6 font-sans text-lg leading-relaxed text-foreground/80">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">Golf is taught backwards.</h2>
          <p>
            Beginners get told to go work on their swing. Nobody tells them to putt. Nobody tells them to chip. So they guess. More lessons, more videos, another bucket.
          </p>
          <p>
            We go the other way. Since 2011 we've trained golfers from the green back to the tee. Tour Pure shows your plane, path and clubface, so you can see what you're doing.
          </p>
          <p className="font-serif text-2xl font-bold text-foreground">See it. Feel it. Repeat it.</p>
        </div>

        {/* Final Statement */}
        <div className="mt-16 p-8 sm:p-12 bg-accent/5 border border-accent/20 text-center rounded-sm">
          <p className="font-sans text-base text-muted-foreground mb-4">Veteran-owned. Florence, Arizona.</p>
          <p className="font-serif text-2xl font-bold">Refuse to Lose! Dominate.</p>
          <div className="mt-10">
            <Link
              to="/shop/$category"
              params={{ category: 'training-system' }}
              className="inline-block px-12 py-5 bg-white text-black font-bold tracking-widest uppercase hover:bg-gray-100 transition-colors shadow-2xl"
            >
              Start Training
            </Link>
          </div>
        </div>
      </div>

      <Footer />
      <CartDrawer />
    </div>
  );
}
