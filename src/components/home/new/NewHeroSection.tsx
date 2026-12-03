import { Link } from '@tanstack/react-router';
import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const VIDEO = {
  poster: '/images/swing-sequence-poster.webp',
  small: '/videos/swing-sequence-v2-480.mp4',
  large: '/videos/swing-sequence-v2.mp4',
};

/* Caption over the clip. One word-group at a time, each dropping in from above,
   timed off the clip itself (a third of its length each) so the words stay in
   step with the swing however the browser buffers. Without JS, or before the
   clip starts, the first one shows. The animation is plain CSS (.caption-drop
   in index.css), not Framer Motion's initial opacity, so the prerendered hero
   is never invisible. */
const CAPTIONS = ['See it.', 'Feel it.', 'Repeat it.'];

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [caption, setCaption] = useState(0);
  // Each caption's share of the clip, in seconds; drives the CSS animation length.
  const [segment, setSegment] = useState<number | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.src = window.matchMedia('(min-width: 768px)').matches ? VIDEO.large : VIDEO.small;

    const onTime = () => {
      if (!video.duration) return;
      setSegment((prev) => prev ?? video.duration / CAPTIONS.length);
      const i = Math.min(CAPTIONS.length - 1, Math.floor((video.currentTime / video.duration) * CAPTIONS.length));
      setCaption((prev) => (prev === i ? prev : i));
    };
    video.addEventListener('timeupdate', onTime);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('timeupdate', onTime);
    };
  }, []);

  return (
    <div className="relative max-w-5xl mx-auto aspect-video overflow-hidden bg-black border border-white/10 rounded-sm shadow-2xl">
      <video
        ref={ref}
        poster={VIDEO.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Legibility: darker toward the left, where the words sit. */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-16">
        <p className="sr-only">See it. Feel it. Repeat it.</p>
        <span
          key={caption}
          aria-hidden="true"
          // Until the clip is playing there is no exit to time, so the first
          // word simply stays (no animation); once it plays, each word gets
          // drop-in, hold, rise-out across its share of the clip.
          style={segment ? { animationDuration: `${segment}s` } : { animation: 'none' }}
          className="caption-drop block font-serif font-bold uppercase text-white text-4xl sm:text-6xl lg:text-7xl leading-none tracking-tight"
        >
          {CAPTIONS[caption]}
        </span>
      </div>
    </div>
  );
}

/*
 * No entrance animation anywhere in the hero, on purpose. It used Framer
 * Motion's initial={{ opacity: 0 }}, which the build prerenders as
 * style="opacity:0": the server-rendered headline, buttons and hero image were
 * in the HTML but invisible until the JS bundle ran and faded them in. The H1
 * is the mobile LCP element, so that held LCP back on its own, separately from
 * createRoot (docs/SEO.md 3e). Removed 1 Oct 2026; the sections below the fold
 * keep their scroll-in animations.
 */
export const NewHeroSection = () => {
  return (
    <section className="relative pt-20 sm:pt-28 pb-20 sm:pb-24 overflow-hidden bg-background text-foreground">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          {/* The daily recommendation is 30 minutes of practice. This is total
              practice time, not a direction to swing the weighted trainer for
              30 continuous minutes; the safety page limits active weighted
              swinging to 10-15 minutes per session. */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-serif leading-[1.08] text-accent">
            {/* nowrap: the browser may break after a hyphen, which left "ON-" on
                one line and "RANGE" on the next at desktop width. */}
            YOUR <span className="whitespace-nowrap">AT-HOME</span> AND <span className="whitespace-nowrap">ON-RANGE</span><br /><span className="text-foreground">GOLF WORKOUT.</span>
          </h1>
          {/* Same type as the bullets below (size, colour, line height), so the
              hero has one body style under the H1. */}
          <p className="text-base md:text-lg text-muted-foreground font-sans leading-relaxed mb-10">
            30 minutes of practice per day. See it, feel it, repeat it.
          </p>

          {/* The bullets and the buttons share one shrink-to-fit column.
              Centering them separately gave each its own width and so its own left
              edge - the list sat about 48px inside the buttons, which is what read
              as misaligned. Sizing them together means one left edge for both.
              max-w-full so the long bullets wrap on a phone instead of overflowing. */}
          <div className="w-fit max-w-full mx-auto">
            <div className="mb-10 text-left">
              <ul className="space-y-2.5">
                {[
                  'Weighted training system',
                  'Teaches swing path and swing plane',
                  'Immediate feedback on every rep',
                  'Works on full swing, chipping, putting alignment',
                  'Train outside at home, on the range, or in a training facility',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 bg-accent shrink-0" />
                    <span className="text-base md:text-lg text-muted-foreground font-sans leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <Link
                to="/shop/$category"
                params={{ category: 'training-system' }}
                className="px-10 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-accent hover:text-white transition-colors text-xs text-center"
              >
                SHOP THE TOUR PURE SYSTEM
              </Link>
              <Link
                to="/tour-pure-guide"
                className="px-10 py-4 border border-white/20 text-foreground font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all text-xs text-center"
              >
                HOW IT WORKS
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-accent">
            {[
              "Tour-Inspired Training",
              "Immediate Feedback",
              "Built for Every Skill Level"
            ].map((prop) => (
              <div key={prop} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                  <Check className="w-3 h-3 text-foreground" />
                </div>
                <span>{prop}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Swing-sequence clip, replacing the two red-shirt photos (3 Dec 2026).
            Silent loop with a poster frame. The poster is a normal <img>-weight
            webp, so the H1 stays the mobile LCP element; the clip itself loads
            only once the poster is on screen (see HeroVideo). */}
        <HeroVideo />
      </div>

      {/* Removed: a 20%-opacity blurred black circle anchored at -top-1/4 -left-1/4.
          On a wide screen it washed the top-left quarter grey, which made a centred
          hero read as lopsided. A white hero needs no atmosphere behind the type. */}
    </section>
  );
};
