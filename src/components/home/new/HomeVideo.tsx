import { useEffect, useRef, useState } from 'react';

/*
 * A full-width, silent, looping clip with no text over it (Jay, 3 Dec 2026:
 * the videos stay, the words on them go).
 *
 * - muted + playsInline is what lets it start by itself on iOS and Android;
 *   the files have no audio track.
 * - preload="none" plus a poster: nothing downloads until the clip is on
 *   screen, then it plays, and pauses again when scrolled away.
 * - Phones get the 854px encode, larger screens the 1280px one.
 * - prefers-reduced-motion: stays on the poster frame.
 */
type Props = {
  poster: string;
  small: string;
  large: string;
  label: string;
  /** The first clip on the page should not be lazy about its poster. */
  priority?: boolean;
  /**
   * Word-groups shown over the clip one at a time, each across an equal share
   * of the clip: it drops in, holds, then rises out as the next drops in
   * (.caption-drop in index.css). Timed off the video's own clock so the words
   * stay in step with the swing. Before the clip plays, or with reduced
   * motion, the first one simply shows.
   */
  captions?: string[];
};

export function HomeVideo({ poster, small, large, label, priority = false, captions }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [caption, setCaption] = useState(0);
  const [segment, setSegment] = useState<number | null>(null);
  const count = captions?.length ?? 0;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.src = window.matchMedia('(min-width: 768px)').matches ? large : small;

    const onTime = () => {
      if (!count || !video.duration) return;
      setSegment((prev) => prev ?? video.duration / count);
      const i = Math.min(count - 1, Math.floor((video.currentTime / video.duration) * count));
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
  }, [small, large, count]);

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative w-full aspect-video max-h-[85vh] mx-auto">
        {priority && (
          // Painted immediately behind the video so the first screen is never
          // empty while the clip loads; the video covers it once it plays.
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <video
          ref={ref}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {captions && count > 0 && (
          <>
            {/* Legibility: darker toward the left, where the words sit. */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-20">
              <p className="sr-only">{captions.join(' ')}</p>
              <span
                key={caption}
                aria-hidden="true"
                style={segment ? { animationDuration: `${segment}s` } : { animation: 'none' }}
                className="caption-drop block font-serif font-bold uppercase text-white text-4xl sm:text-6xl lg:text-8xl leading-none tracking-tight"
              >
                {captions[caption]}
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
