import { ComingSoonLayout } from '../components/ComingSoonLayout';

/**
 * /mycoach - beta tester sign-up for the MyCoach / MyCaddie app.
 * Feature copy mirrors what the live app does today (six areas, 15 days each,
 * works with any clubs). No prices or launch date on purpose: neither is final.
 *
 * The app is a closed beta: the link is public, but it asks for a tester code
 * after sign-in and stops at a set number of spots. Never print the code here.
 */
const APP_URL = 'https://my-coachmy-caddie-646256.onhercules.app';

export function MyCoachPage() {
  return (
    <ComingSoonLayout
      product="mycoach"
      eyebrow="Now in beta · Testers wanted"
      title="MyCoach / MyCaddie"
      lede="Your coach for practice and your caddie on the course, in one app. Talk to them out loud, or type. Use the clubs you already have."
      signupNote={
        <p className="font-sans text-base text-foreground mt-8">
          Already have a tester code?{' '}
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 whitespace-nowrap"
          >
            Open the app
          </a>
        </p>
      }
      buttonLabel="Join the beta"
      featuresHeading="What's inside"
      features={[
        {
          title: 'The 90-day program',
          body: 'Start on the green and work back to the tee: putting, short game, pitching, mid irons, hybrids and woods, then driver. Each area has its own drills and a skills test.',
        },
        {
          title: 'Track where your strokes go',
          body: 'Log practice sessions and hole-by-hole rounds, then see where you are actually losing shots and what to work on next.',
        },
      ]}
      signupHeading="Help us build it"
      signupBody="Beta testers get the app before launch, try new features first and tell us what to fix. Join the list and we'll email you when your spot opens."
    />
  );
}
