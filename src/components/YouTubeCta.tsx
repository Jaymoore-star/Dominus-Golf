/**
 * "Watch it on YouTube" band for the guide pages (Jay, 12 Dec 2026).
 *
 * The guides are text and photos; the drills themselves are easier to learn
 * by watching. Until individual videos are embedded per drill, this links
 * the channel so a reader can see every drill performed. The channel URL is
 * the same one in the footer and in Organization `sameAs` (lib/seo.ts).
 *
 * When a specific video exists for a page, pass its URL as `href` and a
 * matching `title`.
 */
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DominusGolf';

export function YouTubeCta({
  title = 'Watch the drills on YouTube',
  body = 'See every position and drill performed at full and slow speed on the Dominus Golf YouTube channel. New training videos are added regularly.',
  href = YOUTUBE_CHANNEL,
}: {
  title?: string;
  body?: string;
  href?: string;
}) {
  return (
    <section className="max-w-4xl mx-auto px-4 my-20">
      <div className="border border-border bg-card p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
        <div className="flex-1">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-3">
            Video
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3">{title}</h2>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">{body}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center shrink-0 font-sans font-semibold text-xs tracking-widest uppercase px-8 py-4 bg-accent text-white hover:bg-accent/90 transition-colors duration-200"
        >
          Watch on YouTube
        </a>
      </div>
    </section>
  );
}
