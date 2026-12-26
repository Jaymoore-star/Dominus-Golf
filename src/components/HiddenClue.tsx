/**
 * "The hidden clue": the white mark in the center of Tour Pure stands for the golf
 * ball, and Tour Pure for the clubface (Jay, 25 Dec 2026). Shown wherever people
 * learn about Tour Pure: homepage, every Tour Pure product page, the guide and the
 * readings page. `short` drops the last line, for the homepage.
 * The point is an EARLY WARNING on the way down (Jay picked this, 25 Dec 2026). "The white
 * mark is your ball" and "pretend it is your ball" were both tried and made no sense.
 * Edit the words here and they change everywhere.
 *
 * It shows direction only, not where on the face the ball is struck. Never call
 * Tour Pure a "bar".
 */
export function HiddenClue({ light = false, short = false }: { light?: boolean; short?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10 md:items-center text-left">
      <img
        src="/images/tour-pure-hidden-clue__c22b1e52.webp"
        alt="Close-up of Tour Pure with a gold ring around the white mark in its center"
        width={900}
        height={675}
        loading="lazy"
        decoding="async"
        className={`w-full aspect-[4/3] object-cover ${light ? 'border border-neutral-200' : ''}`}
      />
      <div className="min-w-0">
        <h2 className="font-serif text-3xl font-bold leading-tight">The hidden clue</h2>
        <p className="font-sans text-lg font-semibold mt-3">Watch the white mark on the way down.</p>
        <p className={`font-sans text-base mt-3 max-w-xl ${light ? 'text-neutral-600' : 'text-muted-foreground'}`}>
          You&rsquo;ll know the shot is going wrong before you get to the ball.
        </p>
        {!short && (
          <p className={`font-sans text-base mt-3 max-w-xl ${light ? 'text-neutral-600' : 'text-muted-foreground'}`}>
            Come in open or closed, and the ball flies off line.
          </p>
        )}
      </div>
    </div>
  );
}
