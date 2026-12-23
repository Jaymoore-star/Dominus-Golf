import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { YouTubeCta } from '../components/YouTubeCta';
import { products } from '../data/products';

/**
 * Tour Pure vs Orange Whip (Jay, 12 Dec 2026).
 *
 * Targets the comparison searches a shopper makes when weighing the best-known
 * weighted trainer against ours. Rules for this page, because it names
 * another company's product:
 *
 * - Every Tour Pure fact comes from the catalogue (prices from products.ts,
 *   specs from the product entries) or the guide.
 * - Orange Whip is described only by its widely published design - a flexible
 *   shaft with a weighted orange ball on the end, built for tempo and rhythm.
 *   No Orange Whip price, weight or length is stated: they vary by model and
 *   change, so the page sends readers to the maker for current figures.
 * - No "better than" claim. The page says what each is built for, including
 *   where Orange Whip is the better fit.
 * - Orange Whip is a trademark of its owner; the disclaimer at the bottom
 *   stays.
 */

const men = products.find((p) => p.id === 'tour-pure-men');
const tourPurePrice = men ? `$${men.price.toFixed(2)}` : 'See the shop';

const ROWS: { label: string; tourPure: string; orangeWhip: string }[] = [
  {
    label: 'What it is',
    tourPure: 'A short, weighted golf training system with feedback markings printed on its visual aid.',
    orangeWhip: 'A swing trainer with a flexible shaft and a weighted orange ball on the end.',
  },
  {
    label: 'Main job',
    tourPure: '5-in-1 training that also teaches swing path, swing plane and clubface position, one position at a time.',
    orangeWhip: 'Builds tempo, rhythm and balance through continuous, flowing swings.',
  },
  {
    label: 'How it gives feedback',
    tourPure:
      'Visual and physical. The TOUR side of the visual aid reads the clubface (square, open, closed); the PURE side reads the plane (on plane, steep, flat).',
    orangeWhip: 'Feel. The flexible shaft loads and unloads, so a rushed or jerky swing is felt immediately.',
  },
  {
    label: 'Clubface feedback',
    tourPure: 'Yes - the TOUR markings show square, open or closed.',
    orangeWhip: 'Not its focus.',
  },
  {
    label: 'Swing speed',
    tourPure: 'Slow and controlled: 50-75% of full speed, building positions.',
    orangeWhip: 'Designed for full, continuous swings.',
  },
  {
    label: '5-in-1 uses',
    tourPure: '5-in-1: putting, full swing, chipping, weighted system and molded grip training.',
    orangeWhip: 'Full-swing focused, with separate models for other uses.',
  },
  {
    label: 'Size',
    tourPure: "Men's 18 in, 3.8 lbs. Women's 16 in, 2.9 lbs. Junior 12 in, 1.8 lbs.",
    orangeWhip: 'Several lengths and models. Check the maker for current specs.',
  },
  {
    label: 'Training program',
    tourPure: 'Free 90-day Ultimate Guide to Master the Game (PDF) with every system.',
    orangeWhip: 'Check the maker for what is included.',
  },
  {
    label: 'Add-on',
    tourPure: 'Laser Path Trainer screws into the grip and traces your path on the mat.',
    orangeWhip: '-',
  },
  {
    label: 'Price',
    tourPure: `${tourPurePrice} (men's)`,
    orangeWhip: 'Varies by model. Check the maker for current prices.',
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Is Tour Pure a swing trainer like the Orange Whip?',
    a: 'No. Tour Pure is a golf training system: you use it to build and check positions - path, plane and clubface - at controlled speed, with the answer printed on the visual aid. The Orange Whip is a tempo trainer you swing continuously. They train different things.',
  },
  {
    q: 'Which is better for fixing an over-the-top swing?',
    a: 'Tour Pure, because it shows you the plane. The PURE side of the visual aid reads on plane, steep or flat, so you can see the steep move that causes over-the-top and rehearse the delivery position that replaces it. See the Tour Pure guide for the drill.',
  },
  {
    q: 'Which is better for tempo?',
    a: 'If tempo and rhythm are all you want to work on, the Orange Whip is built for exactly that. Tour Pure also slows a quick transition - its weight resists a rushed downswing - but its main job is positions.',
  },
  {
    q: 'Can I use both?',
    a: 'Yes. They do not overlap much: Tour Pure to build and check the positions, a tempo trainer to blend them into a flowing full swing.',
  },
  {
    q: 'Can I swing Tour Pure at full speed?',
    a: 'No. Use 50-75% of your full speed, and read the safety disclaimer before your first session.',
  },
];

export function TourPureVsOrangeWhipPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pb-10">
        <section className="bg-muted py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
              Comparison
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
              Tour Pure vs Orange Whip
            </h1>
            <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
              Both are weighted training aids, but they are built for different jobs. The Orange Whip trains
              tempo and rhythm. Tour Pure is a 5-in-1 golf training system that also teaches path, plane and
              clubface position. Here is how they compare, and which fits what you are working on.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Side by side</h2>
          <div className="overflow-x-auto border border-border">
            <table className="w-full text-left font-sans text-sm">
              <thead className="bg-card">
                <tr>
                  <th scope="col" className="p-4 w-1/5"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="p-4 font-serif text-lg text-accent">Tour Pure</th>
                  <th scope="col" className="p-4 font-serif text-lg text-foreground">Orange Whip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-4 font-semibold text-foreground align-top">{row.label}</th>
                    <td className="p-4 text-foreground/90 align-top leading-relaxed">{row.tourPure}</td>
                    <td className="p-4 text-muted-foreground align-top leading-relaxed">{row.orangeWhip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 py-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Which should you choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-accent/30 bg-accent/5 p-8">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Choose Tour Pure if…</h3>
              <ul className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                <li>• You want to see whether your swing is on plane, steep or flat.</li>
                <li>• Your clubface is the problem - slices, hooks, or not knowing if it is square.</li>
                <li>• You are fighting an over-the-top move.</li>
                <li>• You want one 5-in-1 system: putting, full swing, chipping, weighted system and molded grip training.</li>
                <li>• You want a structured plan: the 90-day guide comes free.</li>
              </ul>
            </div>
            <div className="border border-border bg-card p-8">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Choose a tempo trainer if…</h3>
              <ul className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                <li>• Your positions are sound and tempo is the only thing you want to work on.</li>
                <li>• You want a trainer built for continuous, full-length swings.</li>
                <li>• You mainly want a pre-round warm-up tool.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Questions</h2>
          <div className="divide-y divide-border border-y border-border">
            {FAQ.map((item) => (
              <div key={item.q} className="py-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{item.q}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed mt-8">
            Learn the method in the{' '}
            <Link to="/tour-pure-guide" className="text-accent hover:underline">
              Tour Pure guide
            </Link>
            , and read the{' '}
            <Link to="/safety-disclaimer" className="text-accent hover:underline">
              safety disclaimer
            </Link>{' '}
            before your first session.
          </p>
        </section>

        <YouTubeCta
          title="See Tour Pure in action"
          body="Watch the path, plane and clubface checks performed on the Dominus Golf YouTube channel."
        />

        <section className="max-w-4xl mx-auto px-4 text-center">
          <Link
            to="/shop/$category"
            params={{ category: 'training-system' }}
            className="inline-block font-sans font-semibold text-xs tracking-widest uppercase px-10 py-4 bg-accent text-white hover:bg-accent/90 transition-colors duration-200"
          >
            Shop Tour Pure Golf Training Systems
          </Link>
          <p className="font-sans text-xs text-muted-foreground leading-relaxed mt-12 max-w-2xl mx-auto">
            Orange Whip is a trademark of its owner. Dominus Golf is not affiliated with, sponsored by or endorsed
            by the maker of the Orange Whip. The Orange Whip descriptions here are of its publicly described design;
            check the maker's website for current models, specifications and prices.
          </p>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
