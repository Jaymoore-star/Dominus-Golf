import { Link } from '@tanstack/react-router';
import { READINGS } from '../../../data/readings';
import { FirstFiveSwings } from './FirstFiveSwings';

const SECTION = 'mt-16 pt-12 border-t border-border';
const H2 = 'font-serif text-2xl sm:text-3xl font-bold text-foreground';
const FIVE = ['Putting', 'Full swing', 'Chipping', 'Weighted system', 'Molded grip training'];

/**
 * The Tour Pure Men page below the champions (Jay, 28 Dec 2026): what it shows, then the
 * five things it trains, each said once. Replaces the TourPureOverview block here, which
 * repeated both; that block still runs on the guide and the Women's and Jr pages.
 */
export function TourPureStory() {
  return (
    <>
      <section className={SECTION}>
        <h2 className={H2}>What Tour Pure shows you.</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {READINGS.map((r) => (
            <div key={r.word} className="min-w-0">
              <img
                src={r.img}
                alt={`Tour Pure on green grass showing ${r.word.toUpperCase()}`}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
              <h3 className="font-serif text-xl font-bold text-foreground mt-4">{r.word}</h3>
              <p className="font-sans text-sm text-muted-foreground mt-1">{r.means}</p>
            </div>
          ))}
        </div>
        <p className="font-sans text-sm text-muted-foreground mt-6">Shown for a right-handed golfer.</p>
        <Link
          to="/tour-pure-readings"
          className="mt-4 inline-block font-sans text-base font-semibold text-foreground underline underline-offset-4 hover:text-accent transition-colors"
        >
          What each one means →
        </Link>
      </section>

      <FirstFiveSwings />

      <section className={SECTION}>
        <h2 className={H2}>Five ways to train.</h2>
        <ol className="grid sm:grid-cols-5 gap-x-6 mt-8">
          {FIVE.map((use, i) => (
            <li key={use} className="border-t border-accent/50 py-4 font-sans text-lg font-semibold text-foreground">
              <span className="text-accent mr-2">{i + 1}</span>
              {use}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
