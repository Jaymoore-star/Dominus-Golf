import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import { responsiveImage } from '../lib/responsiveImage';

/**
 * The four beginner steps, each opening to a part of the manual (Jay, 23 Dec
 * 2026: the rows lit up on hover but nothing came up).
 *
 * The wording is condensed from The Ultimate Guide to Master the Game, Tour
 * Pure Edition - the PDF that comes free with a Tour Pure - and the pictures
 * are its real pages 15, 18, 27 and 26. Change a drill here only if the manual
 * changes. Step titles and one-liners were approved by Jay, 23 Dec 2026.
 *
 * Closed panels are `hidden`, never unmounted, so the prerendered page carries
 * all four (see CLAUDE.md and ProductAccordion).
 */
interface Step {
  number: string;
  title: string;
  body: string;
  lead: string;
  points: string[];
  tryLabel: string;
  tryIt: string;
  page: { src: string; caption: string; alt: string };
}

const STEPS: Step[] = [
  {
    number: '01',
    title: 'Putt',
    body: 'The shortest motion in golf. Learn to repeat it first.',
    lead: 'The stroke is a pendulum. Your shoulders rock, your arms swing as one piece, and your wrists stay quiet.',
    points: [
      'Keep your head steady through the whole stroke.',
      'Keep your lower body still. It is the platform.',
      'Go back and through the same length.',
      'Hold the putter lightly, about a 4 or 5 out of 10.',
    ],
    tryLabel: 'Try it: 6 Balls',
    tryIt:
      'Set 6 balls in a triangle below the hole: 1 ball at 2 feet, 2 balls at 3 feet, and 3 balls about a foot behind them. Putt them front to back. Make all 6 in a row to pass. Miss one and start over.',
    page: {
      src: '/images/manual-page-putting__5dbff005.webp',
      caption: 'From the putting chapter',
      alt: 'Manual page with the Tap-In Game, the Gate Drill and the 6 Balls putting drill',
    },
  },
  {
    number: '02',
    title: 'Chip',
    body: 'The same idea, a little longer.',
    lead: 'Think of a putting stroke with a little more body in it. Your chest moves the club, and your wrists stay quiet.',
    points: [
      'Stand narrow, feet 6 to 8 inches apart.',
      'Play the ball in the center of your stance or slightly back.',
      'Put 60% of your weight on your lead foot and keep it there.',
      'Set your hands slightly ahead of the ball.',
    ],
    tryLabel: 'Which club?',
    tryIt:
      'Get the ball on the green and rolling. With plenty of green to work with, use a 7, 8 or 9 iron. When the ball has to land soft and stop, use a wedge. Let the loft lift the ball, not your hands.',
    page: {
      src: '/images/manual-page-chipping__c01a18e7.webp',
      caption: 'From the short game chapter',
      alt: 'Manual page opening the short game chapter, with the chipping setup',
    },
  },
  {
    number: '03',
    title: 'Build the swing on the clock',
    body: 'One position at a time, slowly.',
    lead: 'Picture a clock face. Swing from 9 o’clock to 3 o’clock with no ball, and check each position as you go.',
    points: [
      '9 o’clock back: lead arm level with the ground, wrists hinged so your arm and the club make an L.',
      'Before impact: trail elbow in front of your trail hip.',
      'Impact: weight on your lead side, hands 2 to 3 inches ahead.',
      '3 o’clock through: trail arm level with the ground, body still turning to the target.',
    ],
    tryLabel: 'Try it: 9 to 3',
    tryIt:
      'Make one set with Tour Pure, then switch to your club. Work up to 5 sets of 20 at a slow to moderate speed. Don’t add speed until every rep hits all four positions.',
    page: {
      src: '/images/manual-page-clock-drill__6fc40344.webp',
      caption: 'From the iron chapter',
      alt: 'Manual page with the 9 o’clock to 3 o’clock drill and its must-hit positions',
    },
  },
  {
    number: '04',
    title: 'Full swing',
    body: 'Now take it back to the tee.',
    lead: 'The same positions, with a full turn. The downswing starts from the ground up: lower body, upper body, arms, then the club.',
    points: [
      'Stand with your feet shoulder-width apart and your weight 50/50.',
      'Aim the clubface first, then line your body up beside the target line.',
      'Turn your shoulders about twice as much as your hips.',
      'Finish in balance with your chest facing the target, and hold it.',
    ],
    tryLabel: 'When a shot goes wrong',
    tryIt:
      'Every swing passes through the same eight checkpoints, spelled out T-O-U-R P-U-R-E. Find the letter that broke down and go back to it slowly.',
    page: {
      src: '/images/manual-page-checkpoints__c4eb78a0.webp',
      caption: 'The TOUR PURE checkpoints',
      alt: 'Manual page listing the eight TOUR PURE swing checkpoints, letter by letter',
    },
  },
];

export function BeginnerSteps() {
  // The first step starts open, so it is plain that the rows open.
  const [open, setOpen] = useState<string | null>('01');
  const [zoom, setZoom] = useState<Step['page'] | null>(null);
  useScrollLock(zoom !== null);
  const close = useCallback(() => setZoom(null), []);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoom, close]);

  return (
    <>
      <div className="divide-y divide-border border border-border">
        {STEPS.map((s) => {
          const isOpen = open === s.number;
          return (
            <div key={s.number}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.number)}
                  aria-expanded={isOpen}
                  aria-controls={`beginner-step-${s.number}`}
                  className="flex w-full items-start gap-4 sm:gap-8 p-5 sm:p-8 text-left hover:bg-muted transition-colors"
                >
                  <span className="font-sans text-[13px] font-semibold tracking-widest text-accent shrink-0 w-8 pt-1.5">
                    {s.number}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-serif text-xl font-bold text-foreground mb-2">{s.title}</span>
                    <span className="block font-sans text-sm text-muted-foreground leading-relaxed">{s.body}</span>
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`shrink-0 mt-1.5 text-accent transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>

              <div id={`beginner-step-${s.number}`} hidden={!isOpen} className="px-5 pb-8 sm:pl-24 sm:pr-8">
                <div className="grid gap-8 md:grid-cols-[1fr_220px]">
                  <div>
                    <p className="font-sans text-base text-foreground leading-relaxed mb-4">{s.lead}</p>
                    <ul className="space-y-2 mb-6">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 font-sans text-sm text-muted-foreground leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="border-l-2 border-accent pl-4">
                      <p className="font-sans text-sm font-semibold text-foreground mb-1">{s.tryLabel}</p>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">{s.tryIt}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoom(s.page)}
                    aria-label={`Enlarge the manual page: ${s.page.caption}`}
                    className="group block w-full max-w-[220px] text-left"
                  >
                    <img
                      src={s.page.src}
                      {...responsiveImage(s.page.src, '220px')}
                      alt={s.page.alt}
                      width={1080}
                      height={1398}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto bg-white border border-border shadow-sm transition-transform duration-200 group-hover:-translate-y-1"
                    />
                    <span className="block mt-2 font-sans text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      {s.page.caption}. Tap to read the page.
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="font-sans text-sm text-muted-foreground leading-relaxed mt-6">
        These pages are from The Ultimate Guide to Master the Game. The PDF comes free with every Tour Pure.
      </p>

      {zoom && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={zoom.caption}>
          <div className="absolute inset-0 bg-black/90" onClick={close} />
          <img src={zoom.src} alt={zoom.alt} className="relative max-h-[92vh] max-w-full w-auto bg-white shadow-2xl" />
          <button type="button" onClick={close} aria-label="Close" autoFocus className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white">
            <X size={28} />
          </button>
        </div>,
        document.body,
      )}
    </>
  );
}
