import { useEffect, useRef } from 'react';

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
};

export function HomeVideo({ poster, small, large, label, priority = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.src = window.matchMedia('(min-width: 768px)').matches ? large : small;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [small, large]);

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
      </div>
    </section>
  );
}
