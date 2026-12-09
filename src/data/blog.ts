/**
 * Blog posts for /blog and /blog/$slug.
 *
 * Plain data, like the product catalogue, so the router, the prerenderer and
 * the sitemap all read the same list: a post added here is routed, rendered to
 * static HTML and listed in sitemap.xml with no other edit.
 *
 * Body text supports two inline forms and nothing else:
 *   [link text](/internal-path)  -> router <Link> (never a plain <a>; see CLAUDE.md)
 *   **bold**
 *
 * Content rules, from docs/SEO.md and the 1 Oct 2026 audit:
 * - No invented reviewer, statistics or testimonials. A "Reviewed by" line only
 *   goes in `reviewedBy` once that person has agreed to be named.
 * - Content a crawler must read is always rendered, never behind a click.
 */

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; text: string }
  | {
      type: 'drill';
      title: string;
      fixes: string;
      intro?: string;
      steps: string[];
      reps: string;
      feel?: string;
      mistake?: string;
    }
  | { type: 'table'; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  /** On-page H1. */
  title: string;
  /** <title> tag, under ~60 characters. Falls back to `title`. */
  seoTitle?: string;
  /** Meta description, 120-155 characters. */
  description: string;
  category: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  updated?: string;
  readMinutes: number;
  /** Card text on /blog. */
  excerpt: string;
  /** A short, self-contained answer shown first (the passage search quotes). */
  answer?: string;
  /** Only once the person has agreed to be named. */
  reviewedBy?: { name: string; path: string; credential: string };
  /** Product ids to show under "Train with it". */
  products?: string[];
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-fix-over-the-top-swing',
    title: 'How to Fix an Over the Top Golf Swing',
    seoTitle: 'How to Fix an Over the Top Swing: 5 Drills',
    description:
      'What an over the top golf swing is, why it happens, and five drills to fix it, from the pump drill to the Tour Pure 9-to-3 method.',
    category: 'Swing Path',
    published: '2026-12-09',
    readMinutes: 8,
    excerpt:
      'Pulls, slices and divots pointing left usually trace back to one move. What over the top means, the four common causes, and five drills to fix it.',
    answer:
      'An over the top swing starts the downswing with the shoulders and arms instead of the lower body, so the club moves outside the target line and cuts across the ball. That causes pulls and slices. The fix is to start down with the lower body and let the trail elbow drop to the side, so the club arrives from the inside.',
    products: ['tour-pure-men', 'feel-right-band', 'laser-path-trainer'],
    body: [
      { type: 'h2', text: 'What "over the top" means' },
      {
        type: 'p',
        text: 'At the top of the backswing, the club should drop slightly onto a path from inside the target line. In an over the top swing, the upper body unwinds first and throws the club outward. The club then swings across the ball from out to in.',
      },
      { type: 'h3', text: 'How to tell if you do it' },
      {
        type: 'ul',
        items: [
          'Your misses are pulls (straight left for a right-hander) or slices that start left and curve right.',
          'Your divots point left of the target.',
          'On a down-the-line video, the club head moves outside your hands early in the downswing.',
        ],
      },
      { type: 'h2', text: 'Why it happens' },
      {
        type: 'ol',
        items: [
          '**The shoulders start the downswing.** The shoulders spin open first, and the arms and club are thrown outward.',
          "**The lower body doesn't lead.** If pressure stays on the trail foot, nothing pulls the club down on the inside, so the upper body takes over.",
          '**The arms come away from the body.** When the trail elbow flies away from the side, the club has no route to the inside.',
          '**The setup builds it in.** Shoulders open at address, the ball too far forward, or a weak grip all make an outside path the easy one.',
        ],
      },
      { type: 'h2', text: '5 drills to fix an over the top swing', id: 'drills' },
      {
        type: 'drill',
        title: 'Drill 1: The headcover drill',
        fixes: 'The out-to-in path itself, by giving instant feedback.',
        steps: [
          'Set up to a ball as normal.',
          'Place a headcover just outside the ball line, about 6-12 inches behind the ball (toward your trail foot).',
          'Make half swings, then full swings, without touching the headcover.',
        ],
        reps: '3 sets of 10.',
        feel: 'The club swinging out toward the target rather than across it.',
        mistake:
          'Steering with the hands to dodge the headcover. The change has to come from the sequence (Drills 2-4).',
      },
      {
        type: 'drill',
        title: 'Drill 2: The pump drill',
        fixes: 'The trail elbow and the first move down.',
        steps: [
          'Swing to the top and stop.',
          'Start down until your hands reach hip height, feeling the trail elbow drop toward your trail hip with the hands staying in front of your chest.',
          'Go back to the top. Repeat twice, then swing through on the third pump.',
        ],
        reps: '10 balls.',
        feel: 'The club "drop" behind you before it goes forward.',
        mistake: 'Pumping with the arms only while the shoulders still open early.',
      },
      {
        type: 'drill',
        title: 'Drill 3: The step drill',
        fixes: 'The lower body not leading.',
        steps: [
          'Address the ball with your feet together.',
          'As the backswing finishes, step your lead foot toward the target.',
          'Let that step start the downswing, then swing through.',
        ],
        reps: '10 balls.',
        feel: 'The downswing starting from the ground up, with the arms arriving last.',
        mistake: 'Stepping and swinging at the same moment. The step comes first.',
      },
      {
        type: 'drill',
        title: 'Drill 4: The Tour Pure 9-to-3 drill',
        fixes: 'Sequence and impact position, with built-in feedback.',
        intro:
          'This is the Dominus method from the [Tour Pure training guide](/tour-pure-guide): train impact first, then build the swing around it.',
        steps: [
          'Swing the Tour Pure to the 9 o\'clock position (P3): lead arm parallel to the ground, wrists hinged, chest turned away from the target.',
          'Start down by rotating the trail ankle toward the target (P6). The hips slide toward the target, and the hands and elbow slide inside, not over the top.',
          'Deliver to impact (P7) and check the logo: if you can clearly see the Dominus Golf logo on the trainer, the structure held. If not, you released early.',
          "Swing through to 3 o'clock.",
        ],
        reps: '100 a day, slowly. Speed is not the goal.',
        mistake:
          'Swinging the trainer fast. Use it outdoors or in a training facility with at least 10 feet of clear space, and read the [safety guidance](/safety-disclaimer) first.',
      },
      {
        type: 'drill',
        title: 'Drill 5: The connection drill',
        fixes: 'The arms coming away from the body.',
        intro:
          'Wear the [Feel Right Band](/product/feel-right-band) and make half swings with a real club, keeping the band\'s reference points in contact through the takeaway and the start of the downswing. The [band guide](/feel-right-band-guide) shows where to wear it.',
        steps: [
          'Set the band up as the guide shows.',
          'Make half swings, keeping contact through the takeaway and the start of the downswing.',
          'Move to full swings once the half swings feel connected.',
        ],
        reps: '20 half swings, then 10 full.',
        feel: 'The arms and body turning together.',
        mistake: 'Squeezing so hard the swing gets stiff. Keep contact, not tension.',
      },
      { type: 'h2', text: 'A two-week practice plan' },
      {
        type: 'table',
        head: ['Days', 'Session (about 20 minutes)'],
        rows: [
          ['1-3', 'Drill 2 (pump) and Drill 3 (step), no target. Learn the sequence.'],
          ['4-7', 'Add Drill 1 (headcover) at half speed.'],
          ['8-10', 'Drill 4 (Tour Pure 9-to-3), 100 slow reps a day.'],
          ['11-14', 'Full swings with the headcover in place. Check divots and ball flight.'],
        ],
      },
      { type: 'h2', text: 'When to see a coach' },
      {
        type: 'p',
        text: "If your ball flight hasn't changed after two weeks, a lesson will find the cause faster than more reps. Our pros take range sessions: [Practice With Pros](/pros).",
      },
    ],
  },
];

/** Newest first. */
export const sortedBlogPosts = [...blogPosts].sort((a, b) =>
  b.published.localeCompare(a.published),
);

export function blogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** "Dec 9, 2026", fixed to UTC so the prerendered HTML and the browser agree. */
export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
