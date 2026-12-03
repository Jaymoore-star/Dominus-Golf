import { useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';

/*
 * Full-width swing clip with a text overlay, directly under the hero.
 *
 * - Muted + playsInline + autoPlay is what lets it start on its own on iOS and
 *   Android; it has no audio track at all (stripped on encode), so nothing is lost.
 * - preload="none" and a poster: the clip is below the fold on a phone, so it must
 *   not compete with the hero image (the mobile LCP element) for bandwidth.
 *   It starts when it scrolls into view.
 * - Phones get the 854px encode, larger screens the 1280px one.
 * - prefers-reduced-motion: the clip stays on its poster frame.
 * - No initial={{ opacity: 0 }} here (see the note in NewHeroSection): the
 *   overlay text is in the prerendered HTML and visible before any JS runs.
 */
const POSTER = '/images/tour-pure-swing-poster.webp';
const VIDEO_SMALL = '/videos/tour-pure-swing-480.mp4';
const VIDEO_LARGE = '/videos/tour-pure-swing.mp4';

export const SwingVideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    video.src = window.matchMedia('(min-width: 768px)').matches ? VIDEO_LARGE : VIDEO_SMALL;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Autoplay refused (e.g. low-power mode): the poster stays. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative aspect-[4/5] sm:aspect-video max-h-[80vh] w-full">
        <video
          ref={videoRef}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay: darkens the clip enough for white type, heavier at the bottom
            where the text sits. */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent sm:from-black/80 sm:via-black/20" />

        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 sm:pb-0">
            <div className="max-w-xl">
              <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-accent mb-4">
                Tour Pure Training System
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[1.05] text-white mb-6">
                Golf feel is built, not born.
              </h2>
              <p className="font-sans text-base md:text-lg text-white/80 leading-relaxed mb-8">
                Train swing path and plane with feedback on every rep. 30 minutes of practice a day.
              </p>
              <Link
                to="/shop/$category"
                params={{ category: 'training-system' }}
                className="inline-block px-10 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-accent hover:text-white transition-colors text-xs"
              >
                Shop Tour Pure
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
