import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';

/**
 * /competing - "Dial in your miss". Opened by the Competing card on the homepage;
 * Jay wants it on its own page, not on the homepage (24 Dec 2026).
 *
 * For players who already understand ball flight, so no explaining curve. Never
 * call Tour Pure a "bar". The white logo shows direction only, not where on the
 * face the ball is struck.
 */
const FOUR_READS = [
  { title: 'Swing path', body: 'Where the club is traveling through impact.' },
  { title: 'Swing plane', body: 'The angle it travels on: on plane, steep or flat.' },
  { title: 'Clubface', body: 'Where the face is pointing at impact: square, open or closed.' },
  { title: 'Ball direction', body: 'The face against the white logo shows which way the ball starts.' },
];

export function CompetingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="bg-background py-16 sm:py-20">
          <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
            <p className="font-sans text-sm font-semibold tracking-wide text-accent mb-3">Competing</p>
            <h1 className="font-serif text-3xl font-bold leading-tight">Dial in your miss.</h1>
            <p className="font-sans text-lg text-foreground mt-3 max-w-2xl">
              You already have a swing. What matters now is what the clubface is doing at impact.
            </p>
            <p className="font-sans text-base text-muted-foreground mt-3 max-w-2xl">
              Picture Tour Pure as your clubface and the white logo as the ball. Swing slowly, stop at impact and
              look down.
            </p>
            <h2 className="font-serif text-2xl font-bold mt-10 text-accent">Four things to read. One training system.</h2>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
              {FOUR_READS.map((d) => (
                <li key={d.title} className="border-t border-accent/50 pt-4">
                  <p className="font-sans text-lg font-semibold text-foreground mb-1">{d.title}</p>
                  <p className="font-sans text-base text-muted-foreground">{d.body}</p>
                </li>
              ))}
            </ul>
            <p className="font-sans text-lg text-foreground mt-8 max-w-2xl">
              Put the four together and a miss stops being a mystery.
            </p>
            <div className="mt-10 border-l-2 border-accent pl-5 max-w-2xl">
              <h2 className="font-serif text-xl font-bold">Fighting the shanks?</h2>
              <p className="font-sans text-base text-muted-foreground mt-2">
                A shank comes off the hosel, not the face. The club has usually moved out, away from you, on the way down.
                Check your path and plane first, then your clubface.
              </p>
            </div>
            <Link to="/product/$id" params={{ id: 'tour-pure-men' }} className="mt-10 inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-sans text-base font-semibold hover:opacity-90 transition-opacity">
              Shop Tour Pure
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
