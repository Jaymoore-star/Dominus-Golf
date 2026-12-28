import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import { responsiveImage } from '../lib/responsiveImage';

/**
 * "Look Inside" for The Ultimate Guide to Master the Game (Jay, 12 Dec 2026).
 *
 * Five real pages from the Master Edition PDF so a buyer can see what the
 * guide is before paying for it, or before buying the Tour Pure it comes free
 * with. The cover is the front of the KDP cover file; the rest are rendered
 * from UGTMTG_Master_Edition_1.pdf (pages 6, 12, 27, 57) at
 * 1080px wide; `npm run images:responsive` made the 640px copies.
 *
 * The thumbnails are always in the HTML, so the prerendered page carries them.
 * The enlarged view is a plain overlay, portalled to <body>: inside the product
 * page a transformed ancestor made `fixed` relative to it, so the page showed
 * through and the sticky Buy Now bar sat on top. Escape and arrow keys work.
 */
type GuidePage = { src: string; caption: string; alt: string };

/** The printed book people buy. */
const MASTER_PAGES: GuidePage[] = [
  {
    src: '/images/guide-master-edition-front__d732a2da.webp',
    caption: 'Cover',
    alt: 'Front cover of The Ultimate Guide to Master the Game, Master Edition, by Jay Moore',
  },
  {
    src: '/images/guide-contents.webp',
    caption: 'Nine chapters',
    alt: "Contents page listing nine chapters, from the Dominus Golf Blueprint to the 90-Day Transformation Program",
  },
  {
    src: '/images/guide-checkpoint-cheat-sheet.webp',
    caption: 'Checkpoint cheat sheet',
    alt: 'Checkpoint cheat sheet: what on plane, steep, flat, square, open and closed look like, what each means and what to do',
  },
  {
    src: '/images/guide-90-day-program.webp',
    caption: 'The 90-day program',
    alt: 'Opening page of Chapter 9, the 90-Day Transformation Program, with the program rules and Day 1',
  },
  {
    src: '/images/guide-day-90-results.webp',
    caption: 'Track your results',
    alt: 'Day 90 results page comparing score, fairways, greens, up-and-downs, putts and doubles against the Day 41-42 rounds',
  },
];

/**
 * The Tour Pure Edition: the PDF download, free with every Tour Pure. A
 * different book from the Master Edition, so it shows its own pages (Jay,
 * 23 Dec 2026).
 */
const TOUR_PURE_PAGES: GuidePage[] = [
  { src: '/images/guide-tour-pure-edition-front__0695c324.webp', caption: 'Cover', alt: 'Front cover of The Ultimate Guide to Master the Game, Tour Pure Edition' },
  { src: '/images/tp-guide-contents__49ed3e3f.webp', caption: 'Eight chapters', alt: 'Contents page listing eight chapters, from the Dominus Golf Blueprint to the 90-Day Transformation Program' },
  { src: '/images/manual-page-putting__5dbff005.webp', caption: 'Putting drills', alt: 'Putting page with the Tap-In Game, the Gate Drill and 6 Balls' },
  { src: '/images/manual-page-checkpoints__c4eb78a0.webp', caption: 'TOUR PURE checkpoints', alt: 'Page listing the eight TOUR PURE swing checkpoints, letter by letter' },
  { src: '/images/tp-guide-days-1-3__1e8bff19.webp', caption: 'The 90-day program', alt: 'Days 1 to 3 of the 90-day program: putting ladders, break points and a baseline test' },
];

export function GuidePreview({
  edition = 'master',
  title = 'Look Inside',
  plain = false,
  intro = 'A few pages from The Ultimate Guide to Master the Game - nine chapters and a day-by-day 90-day program, with practice logs and scorecards to track your progress.',
}: {
  edition?: 'master' | 'tour-pure';
  title?: string;
  /** Left-aligned with a rule above, to match the sections around it on Tour Pure Men. */
  plain?: boolean;
  intro?: string;
}) {
  const PAGES = edition === 'tour-pure' ? TOUR_PURE_PAGES : MASTER_PAGES;
  const [open, setOpen] = useState<number | null>(null);
  useScrollLock(open !== null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + PAGES.length) % PAGES.length)),
    [PAGES.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close, step]);

  return (
    <section className={plain ? 'mt-16 pt-12 border-t border-border' : 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16'}>
      <div className={plain ? 'mb-8' : 'text-center mb-10'}>
        {!plain && <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-3">
          The 90-Day Guide
        </p>}
        <h2 className={`font-serif font-bold text-foreground mb-4 ${plain ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>{title}</h2>
        <p className={`font-sans text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed ${plain ? '' : 'mx-auto'}`}>
          {intro}
        </p>
      </div>

      {/* Phones: a swipeable row. Larger screens: all five side by side. */}
      <ul className="flex sm:grid sm:grid-cols-5 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        {PAGES.map((page, i) => (
          <li key={page.src} className="snap-start shrink-0 w-[42%] sm:w-auto">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full text-left"
              aria-label={`Enlarge: ${page.caption}`}
            >
              <div className={`bg-white border border-border shadow-sm overflow-hidden ${edition === 'tour-pure' ? 'aspect-[17/22]' : 'aspect-[2/3]'} transition-transform duration-200 group-hover:-translate-y-1`}>
                <img
                  src={page.src}
                  {...responsiveImage(page.src, '(min-width: 640px) 20vw, 42vw')}
                  alt={page.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="block mt-2 font-sans text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {page.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && createPortal(
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={PAGES[open].caption}
        >
          <div className="absolute inset-0 bg-black/90" onClick={close} />
          <img
            src={PAGES[open].src}
            alt={PAGES[open].alt}
            className="relative max-h-[88vh] max-w-full w-auto bg-white shadow-2xl"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous page"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white bg-black/40 rounded-full"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next page"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white bg-black/40 rounded-full"
          >
            <ChevronRight size={28} />
          </button>
          <p className="absolute bottom-4 left-0 right-0 text-center font-sans text-xs text-white/80">
            {PAGES[open].caption} · {open + 1} of {PAGES.length}
          </p>
        </div>,
        document.body,
      )}
    </section>
  );
}
