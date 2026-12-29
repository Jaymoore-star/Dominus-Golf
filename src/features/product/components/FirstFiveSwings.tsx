/**
 * "Your first five swings": the first thing to do with a new Tour Pure (Jay, 29 Dec 2026).
 * Same steps as the printed "Do this first" card, and the 9 o'clock check in the guide's
 * Checkpoint Cheat Sheet. Steep / Flat are where the BUTT END points (see TourPureReadingsPage).
 */
const STEPS = [
  'Clear the space around and above you. Lay a club on the floor as your target line and set up to it.',
  'Swing back slowly. Stop when your lead arm is level with the ground.',
  'Look at the PURE side. Do you see a word?',
  'Point the butt end at the line until the word is gone. That is on plane.',
  'Hold it and feel it. Do it four more times.',
];

export function FirstFiveSwings() {
  return (
    <section className="mt-16 pt-12 border-t border-border text-left">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">Your first five swings.</h2>
      <div className="grid lg:grid-cols-2 gap-10 mt-8 items-center">
        <ol className="space-y-4 min-w-0">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-4 font-sans text-base text-foreground">
              <span className="text-accent font-semibold shrink-0 w-3">{i + 1}</span>
              <span className="min-w-0">{step}</span>
            </li>
          ))}
        </ol>
        <svg
          viewBox="0 0 520 214"
          role="img"
          aria-label="Where the butt end of the grip points: inside the line, toward your feet, is steep. At the line is on plane. Past the line is flat."
          className="w-full h-auto text-foreground font-sans"
          fill="currentColor"
        >
          <path d="M10 160H510" stroke="currentColor" strokeWidth="2" />
          <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 7">
            <path d="M255 58L138 152" />
            <path d="M269 58L424 152" />
          </g>
          <path d="M262 58L280 150" fill="none" className="stroke-accent" strokeWidth="3" strokeDasharray="8 7" />
          <path d="M243 10L262 58" stroke="currentColor" strokeWidth="15" strokeLinecap="round" />
          <text x="284" y="56" fontSize="18" fontWeight="600">Butt end of the grip</text>
          <path d="M18 158h52c0-14-14-15-24-19l-10-11H18z" />
          <circle cx="281" cy="160" r="9" className="fill-accent" />
          <circle cx="138" cy="160" r="7" />
          <circle cx="426" cy="160" r="7" />
          <g textAnchor="middle">
            <text x="44" y="185" fontSize="17">Your feet</text>
            <text x="160" y="187" fontSize="20" fontWeight="700">STEEP</text>
            <text x="160" y="208" fontSize="16">Inside the line</text>
            <text x="290" y="187" fontSize="20" fontWeight="700" className="fill-accent">On plane</text>
            <text x="290" y="208" fontSize="16">At the line</text>
            <text x="428" y="187" fontSize="20" fontWeight="700">FLAT</text>
            <text x="428" y="208" fontSize="16">Past the line</text>
          </g>
        </svg>
      </div>
    </section>
  );
}
