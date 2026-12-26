import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { HiddenClue } from '../components/HiddenClue';

/**
 * /tour-pure-readings - "What Tour Pure shows" (approved design, Jay 22 Dec 2026).
 * The homepage hero button ("See how it works") and the link under the four squares
 * come here.
 *
 * Copy rules Jay set while reviewing it:
 *  - Say what went wrong, what the ball does, what Tour Pure SHOWS, and what to
 *    do. Never that Tour Pure "fixes" anything, and nothing about trouble,
 *    compensating, or scores (no claims).
 *  - Tour Pure is swung slowly, in the hands. A square face / on plane shows no word.
 *  - Steep / Flat are about where the BUTT END points: inside the target line is
 *    steep, outside it is flat, at it is on plane (Jay, 25 Dec 2026). Not where
 *    the clubface or clubhead travels.
 *  - Written for a right-handed golfer, with one line for lefties.
 * Photos: Jay's own trainers, composited on his own putting-green photo.
 */
const READINGS = [
  {
    word: 'Open',
    side: 'TOUR side · clubface',
    img: '/images/tour-pure-open-grass__ccb82258.webp',
    wrong: 'At impact the clubface is pointing right of where the club is swinging.',
    see: 'The ball starts right or curves right.',
    shows: 'When the face is open at impact, the word OPEN shows on the TOUR side of the visual aid.',
    todo: 'Swing Tour Pure slowly and stop at impact. Turn your hands until OPEN is gone. That is a square face. Hold it, feel it, and repeat it.',
  },
  {
    word: 'Closed',
    side: 'TOUR side · clubface',
    img: '/images/tour-pure-closed-grass__60169d3c.webp',
    wrong: 'At impact the clubface is pointing left of where the club is swinging.',
    see: 'The ball starts left or curves left.',
    shows: 'When the face is closed at impact, the word CLOSED shows on the TOUR side of the visual aid.',
    todo: 'Swing Tour Pure slowly and stop at impact. Turn your hands until CLOSED is gone. That is a square face. Hold it, feel it, and repeat it.',
  },
  {
    word: 'Steep',
    side: 'PURE side · swing plane',
    img: '/images/tour-pure-steep-grass__c8c2970f.webp',
    wrong: 'The club comes down too upright, chopping down on the ball instead of swinging through it.',
    see: 'The club comes into the ball on a steep angle and digs into the turf.',
    shows: 'When the butt end points inside the target line, toward your feet, the word STEEP shows on the PURE side of the visual aid.',
    todo: 'Swing Tour Pure slowly and point the butt end at the target line. Move it until no word shows. That is on plane. Hold it, feel it, and repeat it.',
  },
  {
    word: 'Flat',
    side: 'PURE side · swing plane',
    img: '/images/tour-pure-flat-grass__8619e1fd.webp',
    wrong: 'The club swings too far around your body, coming in too low and from too far inside.',
    see: 'The club comes into the ball shallow and from the inside, and catches the ball low on the face or off the toe.',
    shows: 'When the butt end points outside the target line, past the ball, the word FLAT shows on the PURE side of the visual aid.',
    todo: 'Swing Tour Pure slowly and point the butt end at the target line. Move it until no word shows. That is on plane. Hold it, feel it, and repeat it.',
  },
];

const LABEL = 'font-sans text-sm font-bold mb-1';
const BODY = 'font-sans text-base leading-relaxed text-muted-foreground mb-4';

export function TourPureReadingsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="bg-[#08090A] px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="max-w-4xl mx-auto">
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-3">Tour Pure readings</p>
            <h1 className="font-serif text-3xl font-bold leading-tight mb-4">What did I just do?</h1>
            <p className="font-sans text-lg leading-relaxed text-foreground/85 max-w-3xl mb-2">
              Most misses come from two things: where the clubface points at impact, and the angle the club travels on.
              Tour Pure shows both in your hands, on every rep. The TOUR side reads the clubface. The PURE side reads the
              swing plane.
            </p>
            <p className="font-sans text-sm text-muted-foreground">
              Written for a right-handed golfer. Left-handed? Flip left and right.
            </p>
          </div>
        </section>

        {READINGS.map((r, i) => (
          <section key={r.word} className={`${i % 2 ? 'bg-[#131417]' : 'bg-background'} border-t border-white/5 px-4 sm:px-6 lg:px-8 py-12`}>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 md:items-center">
              <img
                src={r.img}
                alt={`Tour Pure on the grass showing ${r.word.toUpperCase()} on the ${r.side.split(' ')[0]} side`}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full md:w-[400px] md:shrink-0 aspect-[4/3] object-cover rounded-md"
              />
              <div className="min-w-0">
                <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-1">{r.side}</p>
                <h2 className="font-serif text-3xl font-bold leading-tight mb-5">{r.word}</h2>
                <p className={LABEL}>What went wrong</p>
                <p className={BODY}>{r.wrong}</p>
                <p className={LABEL}>What you see</p>
                <p className={BODY}>{r.see}</p>
                <p className={`${LABEL} text-accent`}>What Tour Pure shows you</p>
                <p className={BODY}>{r.shows}</p>
                <p className={`${LABEL} text-accent`}>What to do</p>
                <p className={`${BODY} mb-0`}>{r.todo}</p>
              </div>
            </div>
          </section>
        ))}

        <section className="bg-background border-t border-white/5 px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <HiddenClue />
          </div>
        </section>

        <section className="bg-[#08090A] px-4 py-16 text-center">
          <h2 className="font-serif text-3xl font-bold leading-tight mb-3">Stop guessing what happened.</h2>
          <p className="font-sans text-base text-muted-foreground mb-6">See your face and your plane on every rep.</p>
          <Link
            to="/shop/$category"
            params={{ category: 'training-system' }}
            className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-sans text-base font-semibold hover:opacity-90"
          >
            Shop Tour Pure
          </Link>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
