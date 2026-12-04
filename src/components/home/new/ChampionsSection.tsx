/*
 * Club champions who train on Tour Pure (homepage, after "The results golfers
 * are chasing").
 *
 * The quotes are the players' own words, exactly as Jay supplied them
 * (July 2026): do not rewrite or shorten them, and do not add a player
 * without a real quote. Each card's pull line is the player's own sentence
 * too. Initials stand in until there are headshots: set `photo` to a
 * /images path to replace them.
 *
 * Static (no entrance animation) so the prerendered HTML carries the full
 * text for crawlers, which is most of the value of a testimonial.
 *
 * The tribute card below the grid is for Ruben Escobedo, who passed away. It states
 * only what Jay gave (3 Dec 2026): his name, 2x club champion in the Glen
 * Eagle Senior Men's Division, and that he helped build Tour Pure. It must
 * never carry a quote or any claim of results in his name.
 */
type Champion = {
  name: string;
  credential: string;
  detail: string;
  headline: string;
  quote: string;
  initials: string;
  photo?: string;
};

const CHAMPIONS: Champion[] = [
  {
    name: 'Derrick K.',
    credential: '8-Time Club Champion',
    detail: '5x Riverside Golf Course · 3x The Bluff Golf Course',
    headline: 'The change was immediate. After two sessions, I was dialed in.',
    quote:
      "Before using the Tour Pure, my primary miss was a high slice off the toe. Once I started training with it, I was able to find a much more comfortable, relaxed grip and just let the clubface do the work. Now, I'm hitting it straighter and on plane. The Tour Pure has actually allowed me to shape my shots—draw or fade—at will. The change was immediate, but after just two sessions, I was completely dialed in. I now use it before every single practice session and tournament.",
    initials: 'DK',
  },
  {
    name: 'Nate N.',
    credential: '7-Time Club Champion',
    detail: '4x Logan River · 2x Glen Eagle · 1x Birch Creek',
    headline: 'It took about 30 reps to get the feel and start seeing results.',
    quote:
      "My struggle before using the Tour Pure was thin shots. It really helped me control the clubface much better, which stopped me from flipping my hands through the ball. The specific change I’ve seen is consistently striking the center of the face, resulting in more distance. I would say it took about 30 reps to get the feel and start seeing the results. Now, it's a staple in my routine.",
    initials: 'NN',
  },
  {
    name: 'Brent',
    credential: '2010 Club Champion',
    detail: 'Ben Lomond Club',
    headline: 'From inconsistent to club champion in one week.',
    quote:
      'I was struggling with serious inconsistency using my driver and long irons. I put the Tour Pure system to work for just a single week and the results were immediate—my ball flight straightened out, and my shot dispersion got incredibly tight. This tool delivers exactly what it promises.',
    initials: 'B',
  },
];

export const ChampionsSection = () => {
  return (
    <section
      id="champions"
      aria-labelledby="champions-heading"
      className="py-20 sm:py-28 bg-background text-foreground relative overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-4">
            Club Champions on Tour Pure
          </p>
          <h2
            id="champions-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-tight"
          >
            Trusted by the players who <span className="text-accent">win the most.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {CHAMPIONS.map((c) => (
            <figure key={c.name} className="bg-card p-8 sm:p-10 flex flex-col">
              <span aria-hidden="true" className="font-serif text-6xl leading-none text-accent/60 mb-4">
                &ldquo;
              </span>
              <p className="font-serif text-xl sm:text-2xl font-bold italic leading-snug text-accent mb-5">
                {c.headline}
              </p>
              <blockquote className="font-sans text-base leading-relaxed text-muted-foreground flex-1">
                <p>&ldquo;{c.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                {c.photo ? (
                  <img
                    src={c.photo}
                    alt=""
                    loading="lazy"
                    className="w-14 h-14 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-14 h-14 rounded-full border border-accent/60 flex items-center justify-center font-serif text-lg font-bold text-accent shrink-0"
                  >
                    {c.initials}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block font-sans font-bold text-foreground">{c.name}</span>
                  <span className="block font-sans text-sm font-semibold text-accent">{c.credential}</span>
                  <span className="block font-sans text-sm text-muted-foreground">{c.detail}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <aside
          aria-label="In memory of Ruben Escobedo"
          className="mt-px bg-card border border-white/10 px-8 py-10 sm:px-12 sm:py-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
        >
          <span
            aria-hidden="true"
            className="w-16 h-16 rounded-full border border-accent/60 flex items-center justify-center font-serif text-2xl font-bold text-accent shrink-0"
          >
            RE
          </span>
          <div className="min-w-0">
            <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-2">
              In Memory
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-1">Ruben Escobedo</p>
            <p className="font-sans text-sm font-semibold text-accent mb-4">
              2x Club Champion · Glen Eagle Senior Men&rsquo;s Division
            </p>
            <p className="font-sans text-base leading-relaxed text-muted-foreground max-w-3xl">
              Ruben helped us build Tour Pure. His work is part of every trainer we make,
              and we remember him with gratitude.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
