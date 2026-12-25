import { Check, Info, Target, Zap, Waves, Activity, ArrowRight } from 'lucide-react';

import { HiddenClue } from '../../../components/HiddenClue';

/** The two halves of the crossbar markings (see "Read the bar"). `target` is the goal marking. */
const BAR_HALVES: {
  word: string;
  reads: string;
  image: string;
  caption: string;
  alt: string;
  marks: { label: string; meaning: string; target?: boolean }[];
}[] = [
  {
    word: 'TOUR',
    reads: 'TOUR side · The clubface',
    image: '/images/tour-pure-bar-mens__f6a96ebc.webp',
    caption: "Tour Pure Men's: TOUR · Square with OPEN, PURE · On plane with STEEP",
    alt: "Tour Pure Men's visual aid: TOUR Square and OPEN on one half, PURE On plane and STEEP on the other",
    marks: [
      { label: 'Tour · Square', meaning: 'The clubface is square.', target: true },
      { label: 'Open', meaning: 'The clubface is open.' },
      { label: 'Closed', meaning: 'The clubface is closed.' },
    ],
  },
  {
    word: 'PURE',
    reads: 'PURE side · The swing plane',
    image: '/images/tour-pure-bar-womens__48d16289.webp',
    caption: "Tour Pure Women's: TOUR with CLOSED, PURE with FLAT",
    alt: "Tour Pure Women's visual aid: TOUR and CLOSED on one half, PURE and FLAT on the other",
    marks: [
      { label: 'Pure · On plane', meaning: 'The club is on plane.', target: true },
      { label: 'Steep', meaning: 'The swing plane is too steep.' },
      { label: 'Flat', meaning: 'The swing plane is too flat.' },
    ],
  },
];

/** Tour Pure's five uses, in the order Jay gave them. */
const FIVE_IN_ONE: { title: string; note?: string }[] = [
  { title: 'Putting' },
  { title: 'Full swing' },
  { title: 'Chipping' },
  { title: 'Weighted system' },
  { title: 'Molded grip training' },
];

/**
 * `variant` exists to stop this block cannibalising its own guide page.
 *
 * It renders in full on /tour-pure-guide AND on all three /product/tour-pure-*
 * pages. Once bodies started being server-rendered (scripts/prerender.mjs),
 * that became measurable: after stripping nav and footer boilerplate, the guide
 * and each product page shared ~90% of their unique text, and the three product
 * pages shared 86-88% with each other. One ~540-word block was 60%+ of the
 * content on four URLs, which is what near-duplicate demotion exists to catch -
 * and it left Google choosing which of four pages answers "swing path drills".
 *
 *   'full'    - every section. The guide page, which should own the method.
 *   'summary' - the overview only: What it is / Who it's for / The Promise.
 *               The product page keeps the persuasive material and its own
 *               description, features, specs and reviews, and already links to
 *               the full guide.
 *
 * No copy was rewritten for this: the sections are the existing ones, rendered
 * in one place instead of four. To put the whole block back on product pages,
 * drop the `variant` prop at the ProductPage call site.
 */
/** Overview copy per model, so the Women's and Jr pages are not copies of the men's
    (SEO audit, 25 Dec 2026). Weights and lengths come from the product specs. */
const INTRO = {
  men: {
    heading: 'Tour Pure Golf Training System',
    what: "The Tour Pure is Dominus Golf's weighted, 5-in-1 golf training system. It also teaches swing path, swing plane and clubface position.",
    who: 'The Tour Pure is an excellent training aid for beginners, while low handicap golfers can use it to focus and sharpen skills already developed.',
  },
  women: {
    heading: 'Tour Pure for Women',
    what: "The 5-in-1 golf training system at 2.9 lbs and 16 inches. Nearly a pound lighter than the men's, and two inches shorter.",
    who: 'Women starting out who want a swing they can see, and experienced players who want to know why the ball went where it did.',
  },
  junior: {
    heading: 'Tour Pure for Juniors',
    what: "The 5-in-1 golf training system in a junior size: 1.8 lbs and 12 inches, less than half the weight of the men's.",
    who: 'Kids learning the game, and the parents helping them. The words are printed on it, so you can both see what the swing is doing.',
  },
};

export function TourPureOverview({
  variant = 'full',
  audience = 'men',
}: { variant?: 'full' | 'summary'; audience?: keyof typeof INTRO } = {}) {
  const intro = INTRO[audience];
  const steps = [
    {
      number: 'P1',
      title: 'Setup Position',
      icon: <Target className="w-5 h-5 text-accent" />,
      content: (
        <ul className="space-y-1">
          <li>• Feet together to establish balance</li>
          <li>• Step into athletic stance (shoulder-width)</li>
          <li>• Hinge from the hips to approximately 45 degrees</li>
          <li>• Neutral spine maintained</li>
          <li>• Tour Pure set parallel to the ground at address (The Tour Pure should not be pointed downward)</li>
          <li>• Arms hang naturally beneath the shoulders</li>
        </ul>
      )
    },
    {
      number: 'P2',
      title: 'Takeaway',
      icon: <Zap className="w-5 h-5 text-accent" />,
      content: (
        <ul className="space-y-1">
          <li>• Initiate the movement with the chest and shoulders.</li>
          <li>• Keep the arms connected to the body.</li>
          <li>• Maintain posture and balance.</li>
          <li>• Tour Pure stays in front of the chest.</li>
          <li>• Avoid lifting the arms independently.</li>
        </ul>
      )
    },
    {
      number: 'P3',
      title: '9 O’Clock Position',
      icon: <Activity className="w-5 h-5 text-accent" />,
      content: (
        <ul className="space-y-1">
          <li>• Lead arm parallel to the ground</li>
          <li>• Wrist hinge established</li>
          <li>• Club shaft vertical</li>
          <li>• Chest rotated away from target</li>
          <li>• Structure maintained in both arms</li>
          <li className="pt-2 text-xs italic opacity-70">This completes the backswing structure used in the 9-to-3 system.</li>
        </ul>
      )
    },
    {
      number: 'P6',
      title: 'Delivery Position',
      icon: <Waves className="w-5 h-5 text-accent" />,
      content: (
        <div className="space-y-3">
          <ul className="space-y-1">
            <li>• Hands lead Tour Pure into the strike zone</li>
            <li>• Tour Pure remains parallel to the ground</li>
            <li>• Wrist angles preserved from P3</li>
            <li>• Lower body initiates rotation toward target (Rotate the trail ankle towards the target)</li>
            <li>• Pressure shifting into lead side</li>
            <li>• Chest remains controlled, not fully open</li>
          </ul>
          <div className="bg-accent/5 p-4 rounded-sm border border-accent/10 space-y-2">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">Two things happen here:</p>
            <ol className="text-xs space-y-1 list-decimal ml-4">
              <li>The hips naturally slide towards target.</li>
              <li>The hands and elbow slides inside not over the top.</li>
            </ol>
            <p className="text-xs font-medium pt-2 border-t border-accent/10"><strong>Checkpoint:</strong> Tour Pure is being delivered into impact with structure intact, not released.</p>
          </div>
        </div>
      )
    },
    {
      number: 'P7',
      title: 'Impact Position',
      icon: <Target className="w-5 h-5 text-accent" />,
      content: (
        <div className="space-y-4">
          <ul className="space-y-1">
            <li>• Weight fully into lead side</li>
            <li>• Hands ahead of Tour Pure</li>
            <li>• Lead wrist flat and stable</li>
            <li>• Hips open to target</li>
            <li>• Chest rotating through impact</li>
          </ul>
          <div className="bg-muted border border-accent/30 p-4 rounded-sm">
            <p className="text-accent font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Dominus Logo Check:</p>
            <p className="text-sm mb-3">At P7, you should be able to clearly see the Dominus Golf logo on Tour Pure.</p>
            <ul className="text-xs space-y-1 opacity-80">
              <li>• <span className="text-green-600 font-bold">Logo visible:</span> Impact position is correct</li>
              <li>• <span className="text-red-600 font-bold">Logo not visible:</span> Early release or loss of structure has occurred</li>
            </ul>
            <p className="text-[10px] mt-4 pt-3 border-t border-white/10 uppercase tracking-widest opacity-60">This is the primary feedback mechanism of Tour Pure.</p>
          </div>
        </div>
      )
    },
    {
      number: 'P8',
      title: 'Extension',
      icon: <ArrowRight className="w-5 h-5 text-accent" />,
      content: (
        <ul className="space-y-1">
          <li>• Arms extend down the target line</li>
          <li>• Body continues rotating through impact</li>
          <li>• Posture remains stable</li>
          <li>• Controlled release of Tour Pure</li>
        </ul>
      )
    },
    {
      number: 'P9',
      title: 'Finish',
      icon: <Check className="w-5 h-5 text-accent" />,
      content: (
        <ul className="space-y-1">
          <li>• Trail arm parallel to the ground</li>
          <li>• Club shaft vertical</li>
          <li>• Chest fully facing target</li>
          <li>• Weight fully stacked on lead side</li>
          <li>• Balanced, athletic finish position</li>
        </ul>
      )
    }
  ];

  const tips = [
    'Practice for 30 minutes per day to build body memory.',
    'Move from P1 → P3, then transition into P6 → P7.',
    'Extend through P8 and finish at P9.',
    'Focus on structure, balance, and repeatability rather than speed.',
    'Do not swing fast. The objective is building a repeatable impact position.',
    'Slow, controlled reps. Hold each position and check it.'
  ];

  return (
    <div className="mt-20 space-y-24">
      {/* Overview Section */}
      <section id="overview" className="relative overflow-hidden bg-card text-foreground py-20 px-6 border border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center mb-12">
            <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-accent mb-4">
              Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              {intro.heading}
            </h2>
            <div className="w-20 h-1 bg-accent mb-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="flex justify-center"><Info className="text-accent" size={24} /></div>
              <h3 className="font-serif text-xl font-bold italic underline decoration-accent/30 underline-offset-8 decoration-2">What it is</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {intro.what}
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center"><Target className="text-accent" size={24} /></div>
              <h3 className="font-serif text-xl font-bold italic underline decoration-accent/30 underline-offset-8 decoration-2">Who it's for</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {intro.who}
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center"><Zap className="text-accent" size={24} /></div>
              <h3 className="font-serif text-xl font-bold italic underline decoration-accent/30 underline-offset-8 decoration-2">What it shows</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                Your plane, path and clubface, right in your hands, on every rep.
              </p>
            </div>
          </div>

          {/* 5-in-1 (Jay, 12 Dec 2026): putting, full swing, chipping, weighted
              system, molded grip training. Replaces the 3 Dec list (pitch shots
              and putting rail), which Jay corrected.
              Renders on every Tour Pure product page and the guide. */}
          <div className="mt-16 pt-12 border-t border-white/10 text-center">
            <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-accent mb-4">
              5-in-1 Training
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-10">Weighted. Now visual.</h3>
            <ol className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-white/10 border border-white/10 text-left">
              {FIVE_IN_ONE.map((use, i) => (
                <li key={use.title} className="bg-background p-5 last:col-span-2 sm:last:col-span-1">
                  <span className="block font-serif text-2xl font-bold text-accent mb-2">{i + 1}</span>
                  <span className="block font-sans text-sm font-bold text-foreground">{use.title}</span>
                  {use.note && (
                    <span className="block font-sans text-xs text-muted-foreground mt-1">{use.note}</span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Read the bar (Jay, 5 Dec 2026): the markings on the current
              trainer, matching the social posts. The bar reads in two halves:
              TOUR (clubface) and PURE (swing plane). Square/On plane confirmed
              by Jay; Open/Closed and Steep/Flat are the standard terms for the
              face and the plane. Do not add claims about how or when each
              marking shows in the swing without Jay's wording. */}
          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="text-center mb-10">
              <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-accent mb-4">
                Read the visual aid
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3">The feedback is printed on it.</h3>
              <p className="font-sans text-base text-muted-foreground max-w-2xl mx-auto">
                Tour Pure's visual aid reads in two halves: <span className="text-foreground font-semibold">TOUR</span> for
                the clubface and <span className="text-foreground font-semibold">PURE</span> for the swing plane.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
              {BAR_HALVES.map((half) => (
                <div key={half.word} className="bg-background p-6 sm:p-8 flex flex-col">
                  <figure className="mb-6">
                    <div className="aspect-[16/7] bg-white overflow-hidden">
                      <img
                        src={half.image}
                        alt={half.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-2 font-sans text-xs text-muted-foreground">{half.caption}</figcaption>
                  </figure>
                  <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-accent mb-2">
                    {half.reads}
                  </p>
                  <ul className="space-y-3">
                    {half.marks.map((m) => (
                      <li key={m.label} className="flex items-baseline gap-4">
                        <span
                          className={`shrink-0 min-w-[7.5rem] text-center font-sans text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 ${
                            m.target ? 'bg-white text-black' : 'border border-white/30 text-foreground'
                          }`}
                        >
                          {m.label}
                        </span>
                        <span className="font-sans text-sm text-muted-foreground">{m.meaning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-white/10">
            <HiddenClue />
          </div>
        </div>
      </section>

      {variant === 'full' && (
        <>
      {/* Usage Guide */}
      <section id="methodology" className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-accent mb-4">
            Methodology
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">
            The Dominus 9 o’clock-to-3 o’clock Training Method
          </h2>
          <p className="font-sans text-muted-foreground max-w-2xl mx-auto italic mb-10">
            This system is built around one principle: train impact first, then build the swing around it. Repeat these steps daily, 30 minutes of practice in total, with no more than 10-15 minutes of active weighted swinging per session. Tour Pure is a weighted training system, so quality beats speed.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative bg-white/5 hover:bg-white/10 border border-border/10 p-8 sm:p-10 transition-all duration-300 rounded-lg shadow-sm">
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start">
                <div className="flex-shrink-0 flex items-center gap-4">
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-accent/20 group-hover:text-accent/30 transition-colors">
                    {step.number}
                  </span>
                  <div className="sm:hidden">{step.icon}</div>
                </div>
                <div className="flex-grow">
                  <div className="hidden sm:block mb-4">{step.icon}</div>
                  <h3 className="font-serif text-2xl font-bold mb-3">{step.title}</h3>
                  <div className="font-sans text-muted-foreground leading-relaxed">
                    {step.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Training Protocol */}
      <section id="protocol" className="bg-accent/5 border-y border-accent/10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <Target className="text-accent" size={32} />
            <h2 className="font-serif text-3xl font-bold uppercase tracking-tight">Training Protocol</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-6">
              <p className="font-sans text-sm text-foreground/80 leading-relaxed font-medium">
                The objective is not swing speed. <span className="text-accent font-bold">Do not swing fast.</span>
              </p>
              <p className="font-sans text-sm text-foreground/60 leading-relaxed">
                The objective is building a repeatable impact position that produces consistent contact and compression.
              </p>
            </div>
            <div className="space-y-4">
              {tips.map((tip, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="mt-1.5 p-1 bg-accent/20 rounded-full flex-shrink-0">
                    <Check size={14} className="text-accent" />
                  </div>
                  <p className="font-sans text-sm text-foreground/80 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
