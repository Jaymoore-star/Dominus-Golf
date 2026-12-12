import { responsiveImage } from '../../../lib/responsiveImage';

/*
 * "Refuse to Lose" band, built from the design mockup of 3 Dec 2026
 * (Homepage hero - Refuse to Lose). It replaced the Mission section and its
 * red-shirt photo at the foot of the homepage.
 *
 * Values from the mockup (1600 x 700 artboard):
 *   photo   object-position 50% 60%, saturate(0.85) contrast(1.08)
 *   shade   270deg: black .94 at 0%, .86 at 30%, .35 at 58%, 0 at 75%
 *           180deg: black .45 at top, clear 38%-72%, .55 at the bottom
 *   text    right-aligned, 104px from the right edge, 22px gaps
 *   eyebrow 15px / 600 / 0.32em tracking / #C9A24A
 *   heading Anton 144px / line-height 0.92 / 0.01em tracking, white
 *   rule    64 x 3, #C9A24A
 *   sub     26px / 500, white
 *
 * Below 768px the right-to-left shade would cover the whole photo, so phones
 * get a bottom-up shade with the text at the foot of the band instead, and the
 * heading scales with the viewport (clamp) down to 64px.
 *
 * No entrance animation: it is static in the mockup, and the prerendered HTML
 * should show it as-is.
 */
const PHOTO = '/images/tour-pure-on-range__8a0a2aaa.webp';
const GOLD = '#C9A24A';

export const RefuseToLoseSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative h-[560px] md:h-[620px] lg:h-[700px]">
        <img
          src={PHOTO}
          {...responsiveImage(PHOTO, '100vw')}
          alt="Tour Pure golf training system lying in the grass on the range"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 60%', filter: 'saturate(0.85) contrast(1.08)' }}
        />

        {/* Desktop/tablet: dark from the right, where the type sits. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(270deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.86) 30%, rgba(0,0,0,0.35) 58%, rgba(0,0,0,0) 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.55) 100%)',
          }}
        />
        {/* Phones: dark from the bottom instead. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(0deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.8) 38%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.35) 100%)',
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-end md:justify-center items-end text-right gap-[18px] md:gap-[22px] px-6 pb-14 md:pb-0 md:pl-0 md:pr-16 lg:pr-[104px]">
          <p
            className="font-sans font-semibold text-[13px] md:text-[15px] tracking-[0.32em]"
            style={{ color: GOLD }}
          >
            DOMINUS GOLF
          </p>
          <h2
            className="m-0 text-white whitespace-nowrap"
            style={{
              fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(64px, 9vw, 144px)',
              lineHeight: 0.92,
              letterSpacing: '0.01em',
            }}
          >
            REFUSE
            <br />
            TO LOSE.
          </h2>
          <div aria-hidden="true" className="w-16 h-[3px]" style={{ background: GOLD }} />
          <p className="m-0 font-sans font-medium text-white text-xl md:text-[26px]">
            Dominate the competition.
          </p>
        </div>
      </div>
    </section>
  );
};
