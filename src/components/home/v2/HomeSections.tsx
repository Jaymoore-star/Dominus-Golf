import { READINGS } from '../../../data/readings';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { CHAMPIONS } from '../../../data/champions';
import { products } from '../../../data/products';
import { responsiveImage } from '../../../lib/responsiveImage';
import { href } from '../../../lib/routerLinks';
import { openEmailSignup } from '../../../lib/emailList';

/*
 * Homepage, rebuilt from the approved design (Jay, 22 Dec 2026 - the
 * "Dominus Golf homepage rework" canvas). Rules that came out of the review:
 *
 *  - Headings are one calm size everywhere (text-3xl, sentence case, no
 *    all-caps) - Jay asked twice for nothing that "yells".
 *  - Every section puts its heading ABOVE its picture, the way the live site
 *    always has.
 *  - A button on every second section, not every section.
 *  - Big picture sections share one height (~the hero) so the page reads evenly.
 *  - No prices on the homepage; they live on product pages.
 *  - No claims: copy says what Tour Pure shows, never a promised result.
 *  - No photos with another company's brand name in them (the two tee photos
 *    here are copies with the neck label / watermark removed).
 *
 * Everything is static (no Framer Motion): the prerenderer bakes
 * `initial={{ opacity: 0 }}` in as invisible text, and most of this is near
 * the fold.
 *  - Content starts at the left edge on every screen size, never in a centred
 *    column (Jay, 24 Dec 2026). The navbar and footer follow the same edge.
 */

const GOLD = 'text-accent';
const H2 = 'font-serif text-3xl font-bold leading-tight';
// Not uppercase: product names keep their own spelling (TruImpact, never TRUIMPACT).
const EYEBROW = 'font-sans text-sm font-semibold tracking-wide text-accent mb-3';
const BUTTON =
  'inline-flex items-center rounded-[var(--btn-radius)] bg-primary text-primary-foreground px-6 py-3 font-sans text-base font-semibold hover:opacity-90 transition-opacity';
const BAND = 'w-full h-[420px] sm:h-[520px] object-cover block';

function findProduct(id: string) {
  return products.find((p) => p.id === id);
}

/* ─── 1. Hero ─────────────────────────────────────────────────────────── */
// The line must not knock the range: that is where Tour Pure is used (Jay, 26 Dec 2026,
// on "Hours on the range. Same miss on the course."). It sells the feeling, not the product.
// Approved by Jay 26 Dec 2026. Dominus Golf is the answer, but the line never says so.
export function HeroRange() {
  // Copy of the range photo with the creases in Tour Pure's white wrap smoothed out.
  const photo = '/images/tour-pure-on-range-clean__79d980ed.webp';
  return (
    <section className="relative bg-black">
      <img
        src={photo}
        {...responsiveImage(photo, '100vw')}
        alt="Tour Pure lying on the range grass beside a ball and a basket of balls"
        fetchPriority="high"
        decoding="async"
        className="w-full h-[480px] sm:h-[600px] lg:h-[680px] object-cover"
        style={{ objectPosition: 'center 60%' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.6) 38%, rgba(0,0,0,0) 70%)' }}
      />
      <div className="absolute inset-x-0 bottom-0 max-w-[1920px] px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <p className="font-sans text-base font-semibold text-white mb-3">Tour Pure golf training system</p>
        <p className="font-serif font-bold leading-none text-white text-[12vw] sm:text-8xl lg:text-9xl">
          Refuse to Lose!
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/product/$id" params={{ id: 'tour-pure-men' }} className={BUTTON}>
            Shop Tour Pure
          </Link>
          <Link to="/tour-pure-readings" className="font-sans text-base font-semibold text-white underline underline-offset-4">
            See how it works
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── 1b. Trust line ──────────────────────────────────────────────────── */
// Wording approved by Jay 23 Dec 2026. The guarantee covers Tour Pure only (see
// ShippingPolicyPage). No SKLZ mention on the homepage (Jay: "very tacky").
export function TrustLine() {
  return (
    <section aria-label="Why golfers can trust Dominus Golf" className="bg-[#131417]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 py-6">
        <p className="font-sans text-base text-foreground">
          30-day money-back guarantee on Tour Pure. Veteran-owned.{' '}
          <Link to="/about" className="font-semibold underline underline-offset-4">
            Our story
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ─── 2. See it - the four readings ───────────────────────────────────── */
// Jay's chosen photos (24 Dec 2026), the same four as /tour-pure-readings.

export function SeeItReadings() {
  return (
    <section className="bg-white text-neutral-900 py-16 sm:py-20">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        <h2 className={H2}>See it.</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {READINGS.map((r) => (
            <div key={r.word} className="min-w-0">
              <img src={r.img} alt={`Tour Pure on green grass showing ${r.word.toUpperCase()}`} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
              <p className="font-serif text-xl font-bold mt-4">{r.word}</p>
              <p className="font-sans text-sm text-neutral-600 mt-1">{r.means}</p>
            </div>
          ))}
        </div>
        <p className="font-sans text-sm text-neutral-600 mt-6">Shown for a right-handed golfer.</p>
        <p className="mt-4">
          <Link to="/tour-pure-readings" className="font-sans text-base font-bold underline underline-offset-4 text-neutral-900">
            What each one means &rarr;
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ─── 3. Shop Tour Pure ───────────────────────────────────────────────── */
const SHOP_IDS: { id: string; note?: string; freeGuide?: boolean }[] = [
  { id: 'tour-pure-men', freeGuide: true },
  { id: 'tour-pure-pro-path-bundle-men', note: 'Tour Pure + Laser Path Trainer', freeGuide: true },
  // Not a restock: neither has gone on sale yet (Jay, 23 Dec 2026). Drop the note when it does.
  { id: 'tour-pure-women', note: 'Coming Q1 2027' },
  { id: 'tour-pure-jr', note: 'Coming Q2 2027' },
];

function stockNote(id: string, fallback?: string) {
  const p = findProduct(id);
  if (!p) return '';
  if (fallback) return fallback;
  if (p.inStock === false) return 'Join the waitlist';
  if (p.preorder) return 'Pre-order';
  return 'Available now';
}

// Golfers like training inside, and the page never said they could (Jay, 29 Dec 2026).
// The space rule is the one in the FAQ and the safety page: keep the three the same.
export function TrainAtHome() {
  // Jay's scene (31 Dec 2026): water bottle, towel, Tour Pure, a blurred TV. The Tour Pure is
  // cut from his own photo of 22 Dec; the room around it is a 3D render.
  const photo = '/images/tour-pure-living-room.webp';
  return (
    <section className="bg-[#131417]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-8">
        <h2 className={H2}>Train at home.</h2>
        <p className="font-sans text-lg text-foreground mt-3 max-w-2xl">
          All you need is a clear 4 x 4 foot space with nothing overhead.
        </p>
      </div>
      <img
        src={photo}
        {...responsiveImage(photo, '100vw')}
        alt="Tour Pure Men on an exercise mat at home, with a water bottle, a towel and golf on the TV behind it"
        loading="lazy"
        decoding="async"
        className="block w-full aspect-[4/3] sm:aspect-auto sm:h-[680px] object-cover"
        style={{ objectPosition: '88% 60%' }}
      />
    </section>
  );
}

export function ShopTourPure() {
  return (
    <section id="training" className="bg-background py-14 sm:py-16">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        {/* Jay, 28 Dec 2026: the "five in one" label and the numbered list came off; the five
            uses live on the product page. */}
        <h2 className={H2}>
          One system.
          <br />
          Your whole game.
        </h2>
        {/* The page's only H1 (positioning line; docs/SEO.md §3f). */}
        <h1 className="font-sans text-base text-muted-foreground mt-3">
          Tour Pure: the golf training system that teaches path, plane and clubface position.
        </h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {SHOP_IDS.map(({ id, note, freeGuide }) => {
            const p = findProduct(id);
            if (!p) return null;
            return (
              <Link key={id} to="/product/$id" params={{ id }} className="group min-w-0">
                <div className="bg-white aspect-square overflow-hidden">
                  <img
                    src={p.image}
                    {...responsiveImage(p.image, '(min-width: 1024px) 25vw, 50vw')}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
                  />
                </div>
                <p className="font-sans text-base font-semibold text-foreground mt-3 truncate">{p.name}</p>
                <p className="font-sans text-sm text-muted-foreground">{stockNote(id, note)}</p>
                {freeGuide && <p className="font-sans text-sm text-foreground">Free 90-day guide included</p>}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── 3b. Which golfer are you? ─────────────────────────────────────── */
// One line per golfer, wording approved by Jay 23 Dec 2026.
// Names and arrows only, no descriptions (Jay, 25 Dec 2026).
const STARTS = [
  { who: 'New to golf', to: '/beginners' },
  { who: 'Short on time', to: '/tour-pure-guide' },
  { who: 'Tired of guessing', to: '/tour-pure-readings' },
  { who: 'Competing', to: '/competing' },
  { who: 'Women', to: '/waitlist?model=women' },
  { who: 'Parents', to: '/waitlist?model=jr' },
  { who: 'Instructors', to: '/affiliates' },
  { who: 'Affiliate marketers', to: '/affiliates' },
];

export function WhereStarting() {
  return (
    <section className="bg-[#131417] py-16 sm:py-20">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        <h2 className={H2}>Which golfer are you?</h2>
        {/* One line for all the cards, not a button on each (Jay, 25 Dec 2026). */}
        <p className="font-sans text-lg text-foreground mt-3">Click on your card.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 mt-8">
          {STARTS.map((s) => (
            <a key={s.who} href={s.to} className="group flex items-center justify-between gap-2 sm:gap-4 bg-[#131417] hover:bg-[#1C1D21] transition-colors px-4 py-5 sm:p-6 min-w-0">
              <span className={`min-w-0 font-serif text-lg sm:text-xl font-bold leading-tight ${GOLD}`}>{s.who}</span>
              <span aria-hidden="true" className={`shrink-0 text-2xl transition-transform group-hover:translate-x-1 ${GOLD}`}>&rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 4. Coming soon ──────────────────────────────────────────────────── */
// Stands in for ShortGameBand and TruImpactBand until TruImpact is revealed (no date set). It names
// TruImpact (Jay, 26 Dec 2026) but does not show it, and /truimpact is still hidden. The
// button opens the ordinary email list sign-up. The picture runs edge to edge: the tall
// poster on phones, a wide cut of the same photo from 768px.
export function ComingSoonBand() {
  const tall = '/images/coming-soon-sand.webp';
  const wide = '/images/coming-soon-sand-wide.webp';
  return (
    <section className="bg-[#0E0F11]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h2 className={H2}>TruImpact Is Coming.</h2>
        <button type="button" onClick={openEmailSignup} className={`${BUTTON} mt-6`}>
          Join the list
        </button>
      </div>
      <picture>
        <source media="(min-width: 768px)" srcSet={responsiveImage(wide, '100vw').srcSet ?? wide} sizes="100vw" width={1920} height={894} />
        <img
          src={tall}
          {...responsiveImage(tall, '100vw')}
          alt="Poster: Coming soon. A wedge and its long shadow about to reach a golf ball in the sand"
          loading="lazy"
          decoding="async"
          width={1080}
          height={1350}
          className="w-full h-auto block"
        />
      </picture>
    </section>
  );
}

/* ─── 4. TruImpact ────────────────────────────────────────────────────── */
// The order tells the method (Jay, 24 Dec 2026): TaughtBackwards, then the Short
// Game Trainer (where a golfer starts, on the green), then the TruImpact series
// (how the golfer builds from there, wedge to driver). Keep them in that order.
export function TruImpactBand() {
  return (
    <section className="bg-[#08090A]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Large on purpose, to match the Short Game Trainer above (Jay, 24 Dec 2026). */}
        <p className={`font-serif text-4xl sm:text-5xl font-bold leading-tight ${GOLD}`}>TruImpact</p>
        <p className="font-sans text-xl sm:text-2xl font-semibold text-foreground mt-2 mb-6">
          Patent pending · Coming soon
        </p>
        <h2 className={H2}>Next, build from wedge to driver.</h2>
        <p className="font-sans text-lg text-foreground mt-3">One trainer for each group of clubs.</p>
      </div>
      <img
        src="/images/truimpact-lineup__6ee1ccce.webp"
        alt="Four TruImpact trainers on club shafts: PW, mid irons, long irons and driver"
        loading="lazy"
        decoding="async"
        className="w-full h-auto sm:h-[520px] object-contain bg-[#1A1A1A] block"
      />
    </section>
  );
}

/* ─── 5. Short game trainer ───────────────────────────────────────────── */
export function ShortGameBand() {
  return (
    <section className="bg-[#0E0F11]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-16 pb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div className="min-w-0">
          {/* The product name is the headline, larger than the other H2s on purpose:
              as a small line it was "buried" (Jay, 24 Dec 2026). */}
          <h2 className={`font-serif text-4xl sm:text-5xl font-bold leading-tight ${GOLD}`}>
            TruImpact Short Game Trainer
          </h2>
          <p className="font-sans text-base font-semibold text-muted-foreground mt-2">Coming soon</p>
          <p className="font-serif text-2xl font-bold leading-tight text-foreground mt-6">
            Start here: putting and chipping.
          </p>
          <p className="font-sans text-lg text-foreground mt-3 max-w-2xl">
            Clips on your own putter or wedge. Shows if you are aimed left, right or on target.
          </p>
        </div>
        <Link to={href('/truimpact')} className={`${BUTTON} self-start sm:self-auto`}>
          Get Notified
        </Link>
      </div>
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        <h3 className={`font-serif text-2xl font-bold ${GOLD}`}>Putting</h3>
        <p className="font-sans text-lg text-foreground mt-3 mb-6 max-w-2xl">
          Line up the logo. Swing along the line.
        </p>
      </div>
      <img
        src="/images/truimpact-short-game-left-on-right__1125c1a0.webp"
        {...responsiveImage('/images/truimpact-short-game-left-on-right__1125c1a0.webp', '100vw')}
        alt="Three photos of the short game trainer on a putter: the logo line aimed left of the pin, on the pin, and right of the pin"
        loading="lazy"
        decoding="async"
        className="w-full h-auto sm:h-[520px] object-contain bg-[#0E0F11] block"
      />
      {/* The trainer is for putting AND chipping, so show both (Jay, 22 Dec 2026).
          The line is from Jay's how-to tag. */}
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-10 pb-16 grid md:grid-cols-5 gap-6 md:gap-10 items-center">
        <div className="min-w-0 md:col-span-2">
          <h3 className={`font-serif text-2xl font-bold ${GOLD}`}>Chipping</h3>
          <p className="font-sans text-lg text-foreground mt-3">Let the logo pass the ball through impact.</p>
        </div>
        <img
          src="/images/truimpact-short-game-chipping__fe45e659.webp"
          {...responsiveImage('/images/truimpact-short-game-chipping__fe45e659.webp', '(min-width: 768px) 60vw, 100vw')}
          alt="Looking down a wedge in the grass, with the short game trainer on the shaft and its logo line beside it"
          loading="lazy"
          decoding="async"
          width={900}
          height={636}
          className="w-full h-auto block md:col-span-3"
        />
      </div>
    </section>
  );
}

/* ─── 6. Golf is taught backwards ─────────────────────────────────────── */
// The same four steps as BeginnerSteps.tsx, names only: the homepage stays quiet and
// /beginners explains each one (Jay, 25 Dec 2026).
const GREEN_TO_TEE = ['Putt', 'Chip', 'Build the swing', 'Full swing'];

export function TaughtBackwards() {
  const photo = '/images/tour-pure-putting-green__2d8e79cf.webp';
  return (
    <section className="bg-[#08090A]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <h2 className={H2}>Golf is taught backwards.</h2>
        <p className="font-sans text-lg text-foreground mt-3 max-w-2xl">Start on the green. Work back to the tee.</p>
        <ol className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4 mt-8">
          {GREEN_TO_TEE.map((d, i) => (
            <li key={d} className="border-t border-accent/50 pt-4">
              <p className="font-sans text-lg font-semibold text-foreground">
                <span className={GOLD}>{i + 1}</span> {d}
              </p>
            </li>
          ))}
        </ol>
        <Link to="/beginners" className={`${BUTTON} mt-8`}>
          Learn each step
        </Link>
      </div>
      <img
        src={photo}
        {...responsiveImage(photo, '100vw')}
        alt="Tour Pure lying on a putting green below the pin"
        loading="lazy"
        decoding="async"
        className={BAND}
        style={{ objectPosition: 'center 88%' }}
      />
    </section>
  );
}

/* ─── 7. See it. Feel it. Repeat it. ──────────────────────────────────── */
// Captions are Jay's own wording (1 Jan 2027).
const SEE_FEEL_REPEAT = [
  { title: 'See it.', text: 'Identify the position through Tour Pure\u2019s visual feedback.' },
  { title: 'Feel it.', text: 'Rehearse the corrected position through controlled, weighted movements.' },
  { title: 'Repeat it.', text: 'Reinforce the movement through structured training.' },
];

export function SeeFeelRepeat() {
  const poster = '/images/swing-sequence-poster.webp';
  const ref = useRef<HTMLVideoElement>(null);
  const words = useRef<HTMLDivElement>(null);
  // 'shown' is what gets prerendered, so the words are there without JavaScript.
  // Only a browser that has not reached them yet hides them, then rolls them in
  // one after another (Jay, 1 Jan 2027).
  const [roll, setRoll] = useState<'shown' | 'waiting' | 'rolling'>('shown');

  useEffect(() => {
    const el = words.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    setRoll('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRoll('rolling');
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Same playback rules as home/new/HomeVideo.tsx: silent loop, nothing loads
  // until it is on screen, phones get the small encode, reduced motion keeps
  // the poster frame. The src is set here (not in the markup) so the
  // prerendered page never downloads the clip up front.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.src = window.matchMedia('(min-width: 768px)').matches
      ? '/videos/swing-sequence-v3.mp4'
      : '/videos/swing-sequence-v3-480.mp4';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[#050505]">
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Golfer's swing sequence, from address through the finish"
        /* Desktop: the whole clip (head included) sits on the left of the black
           band, with the words just to its right. Phones: golfer centred, anchored to
           the top so the head is never cut off, words underneath. */
        className={`${BAND} object-top sm:object-contain sm:object-left`}
      />
      {/* The clip's background is a soft dark grey, not pure black: fade its right
          edge into the band so there is no visible seam (desktop only; on phones
          the clip fills the width). 924px = 520px tall at 16:9. */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-y-0 w-[240px] pointer-events-none"
        style={{ left: 'calc(min(100%, 924px) - 240px)', background: 'linear-gradient(to right, rgba(5,5,5,0), #050505)' }}
      />
      {/* Under the clip on phones, where there is no room beside the golfer for the
          captions; on the black to his right from sm up. */}
      <div
        ref={words}
        style={{ textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}
        className="flex flex-col gap-6 px-4 py-8 sm:absolute sm:inset-y-0 sm:left-[57%] lg:left-[66%] sm:right-0 sm:justify-center sm:px-6 sm:py-0"
      >
        {SEE_FEEL_REPEAT.map((step, i) => (
          <div
            key={step.title}
            className={`max-w-md ${roll === 'rolling' ? 'transition duration-700 ease-out' : ''} ${
              roll === 'waiting' ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'
            }`}
            style={roll === 'rolling' ? { transitionDelay: `${i * 600}ms` } : undefined}
          >
            <p className={`${H2} ${i === 2 ? GOLD : 'text-white'}`}>{step.title}</p>
            <p className="mt-1 font-sans text-base sm:text-lg leading-snug text-white/85">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── 8. Where champions train ────────────────────────────────────────── */
/* Quotes are the players' own words exactly as on the live site (do not edit;
   see the header of home/new/ChampionsSection.tsx). Name first, so it is clear
   whose statement it is; the full statement sits in a <details>, which keeps
   the text in the prerendered HTML for crawlers. */
export function ChampionsCompact() {
  return (
    <section id="champions" aria-labelledby="champions-heading" className="bg-[#0E0F11] py-10 sm:py-12">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        {/* Bigger than the other headings on purpose (Jay, 1 Jan 2027). */}
        <h2 id="champions-heading" className="font-serif text-[2.75rem] sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-8">
          Where <span className={GOLD}>champions train.</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 bg-card border border-white/10 rounded-lg">
          {CHAMPIONS.map((c, i) => (
            <figure key={c.name} className={`m-0 p-5 flex flex-col ${i < 2 ? 'lg:border-r border-b lg:border-b-0 border-white/10' : ''}`}>
              <figcaption className="flex items-start gap-4 pb-3 mb-3 border-b border-white/10">
                <span aria-hidden="true" className="w-11 h-11 rounded-full border border-accent/60 flex items-center justify-center font-serif font-bold text-accent shrink-0">
                  {c.initials}
                </span>
                <span className="min-w-0">
                  <span className="block font-sans font-bold text-foreground">{c.name}</span>
                  <span className={`block font-sans text-sm font-semibold ${GOLD}`}>{c.credential}</span>
                  <span className="block font-sans text-sm text-muted-foreground">{c.detail}</span>
                </span>
              </figcaption>
              <p className={`font-serif italic font-bold text-base leading-snug mb-3 ${GOLD}`}>{c.headline}</p>
              <details className="font-sans text-sm text-muted-foreground">
                <summary className="cursor-pointer text-foreground font-semibold">Read his statement</summary>
                <blockquote className="mt-2 leading-relaxed">
                  <p>&ldquo;{c.quote}&rdquo;</p>
                </blockquote>
              </details>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className={`font-serif text-xl font-bold ${GOLD}`}>Are you next?</p>
          <Link to="/shop/$category" params={{ category: 'training-system' }} className={BUTTON}>
            Shop Tour Pure
          </Link>
        </div>
        <aside aria-label="In memory of Ruben Escobedo" className="mt-8 bg-card border border-white/10 rounded-lg px-5 py-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 font-sans text-sm text-muted-foreground">
          <span className="text-[11px] tracking-[0.24em] font-bold uppercase text-accent">In Memory</span>
          <span className="font-serif font-bold text-base text-foreground">Ruben Escobedo</span>
          <span className={`font-semibold ${GOLD}`}>2x Club Champion · Glen Eagle Senior Men&rsquo;s Division</span>
          <span>Ruben helped us build Tour Pure. His work is part of every Tour Pure we make, and we remember him with gratitude.</span>
        </aside>
      </div>
    </section>
  );
}

/* ─── 9. MyCoach / MyCaddie ──────────────────────────────────────────── */
// No tiers and no coach-by-coach list on the site (Jay, 24 Dec 2026).
export function MyCoachBand() {
  return (
    <section className="bg-[#131417]">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <p className={EYEBROW}>MyCoach / MyCaddie · Beta</p>
        <h2 className={H2}>We&rsquo;re excited to bring you the future of golf.</h2>
        <p className="font-sans text-lg text-foreground mt-3 mb-6">Your coach for practice. Your caddie on the course.</p>
        <Link to="/mycoach" className="inline-flex items-center rounded-full bg-accent text-neutral-900 px-6 py-3 font-sans text-base font-bold hover:opacity-90 transition-opacity">
          Join the Beta
        </Link>
      </div>
      {/* The app's own welcome photo (hero-course.jpg in the Mycoach-Mycaddie repo),
          top cropped so the fairway and green lead, not the sky (Jay, 23 Dec 2026).
          The words are the app's welcome screen, kept in the sky above the course. */}
      <div className="relative">
        <img
          src="/images/mycoach-course-fairway__889ffa2f.webp"
          {...responsiveImage('/images/mycoach-course-fairway__889ffa2f.webp', '100vw')}
          alt="Golf course with a green, bunkers, fairway and water: the MyCoach / MyCaddie app welcome screen"
          width={1365}
          height={638}
          loading="lazy"
          decoding="async"
          className="w-full h-[380px] sm:h-auto object-cover block"
          style={{ objectPosition: '62% center' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.66) 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0.08) 58%, rgba(0,0,0,0) 100%)' }}
        />
        <div className="absolute inset-x-0 top-0 px-4 pt-6 sm:pt-[2.6vw] text-center">
          <p className="font-serif font-semibold uppercase tracking-[0.2em] text-[#FFD22E] text-[11px] sm:text-[1.3vw]">
            Dominus Golf &middot; Elite Academy
          </p>
          <p className="font-serif font-bold leading-tight text-white text-[34px] sm:text-[5.2vw]">
            MyCoach / <span className="text-[#FFD22E]">MyCaddie</span>
          </p>
          <p className="font-serif text-white text-sm sm:text-[1.7vw] leading-snug">
            Your AI coach and on-course caddie, in one app.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── 10. Wear it ─────────────────────────────────────────────────────── */
const TEES = [
  { id: 'dominus-tee-wordmark-white', label: "Men's Tees, White", img: '/images/tee-mens-wordmark-white-clean__e5fa4764.webp' },
  { id: 'dominus-tee-black-performance', label: "Men's Tees, Black", img: '/images/tee-mens-black-icon__81788279.webp' },
  { id: 'dominus-womens-tee-black-icon', label: "Women's Tees, Black", img: '/images/tee-womens-black-icon-clean__600f44b3.webp' },
  { id: 'dominus-womens-tee-white-icon', label: "Women's Tees, White", img: '/images/tee-womens-white-front-clean__68ed6cd9.webp' },
];

export function WearIt() {
  return (
    <section id="apparel" className="bg-background py-16 sm:py-20">
      <div className="max-w-[1920px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className={H2}>Wear it.</h2>
          <Link to="/shop/$category" params={{ category: 'apparel' }} className="font-sans text-sm font-semibold text-accent underline underline-offset-4">
            Shop all apparel
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {TEES.map((t) => (
            <Link key={t.id} to="/product/$id" params={{ id: t.id }} className="group min-w-0">
              <div className="bg-white aspect-square overflow-hidden">
                <img src={t.img} alt={t.label} loading="lazy" decoding="async" className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform" />
              </div>
              <p className="font-sans text-sm sm:text-base font-semibold text-foreground mt-3">{t.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 11. Sign-off ────────────────────────────────────────────────────── */
export function RefuseToLoseCalm() {
  return (
    <section className="bg-[#08090A] py-16 px-4 sm:px-6 lg:px-8">
      <p className="font-serif text-[2.75rem] sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-foreground">
        Refuse to Lose!
        <br />
        Dominate.
      </p>
    </section>
  );
}
