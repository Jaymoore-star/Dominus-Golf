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
            Golf is taught backwards.
          </h1>
          <div className="w-20 h-1 bg-accent mx-auto" />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        {/* Founder story and the SKLZ question: Jay's wording, 13 Dec 2026.
            Keep the SKLZ history verbatim; it was written with the trademark in mind.
            The Tour Pure sentence follows the "golf training system" rule. */}
        <section className="mb-20 border-l-2 border-accent pl-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">Our Story</h2>
          <p className="font-sans text-lg leading-relaxed text-foreground/80">
            Dominus Golf was founded by Jay Moore, the inventor of the weighted swing-path trainer design that was licensed to Pro Performance Sports, LLC (SKLZ) in 2012 and sold as the SKLZ Power Position Swing Trainer. The Tour Pure is Dominus Golf's own 5-in-1 golf training system (putting, full swing, chipping, weighted system and molded grip training), built on that original idea. It adds a longer, weighted design, sizing for men, women and juniors, and the Laser Path Trainer. Every Tour Pure includes our 90-day training guide.
          </p>
        </section>

        {/* Wording approved by Jay, 23 Dec 2026. The problem is how golf is taught,
            never other training aids. */}
        <div className="space-y-6 font-sans text-lg leading-relaxed text-foreground/80">
          <p>
            Beginners get told to go work on their swing. Nobody tells them to putt. Nobody tells them to chip. So they guess. More lessons, more videos, another bucket.
          </p>
          <p>
            We go the other way. Since 2011 we've trained golfers from the green back to the tee. Tour Pure shows your plane, path and clubface, so you can see what you're doing.
          </p>
          <p className="font-serif text-2xl font-bold text-foreground">See it. Feel it. Repeat it.</p>
        </div>

        {/* FAQ. Plain, always-rendered markup so crawlers read it (CLAUDE.md:
            no conditionally mounted content). */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-8">Questions</h2>
          <div className="border-t border-border py-6">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Is the Tour Pure the same as the SKLZ Power Position?</h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed">
              No. Both come from the same inventor's swing-trainer design, but they are separate products with different specifications. The Tour Pure is made and sold by Dominus Golf. SKLZ is a trademark of its owner, and Dominus Golf is not affiliated with or endorsed by SKLZ.
            </p>
          </div>
        </section>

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
