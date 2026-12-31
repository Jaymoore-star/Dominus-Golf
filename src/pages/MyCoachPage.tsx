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
      lede="Your coach for practice and your caddie on the course, in one app. Talk to them out loud, or type."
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
          title: 'My Coach',
          body: 'Wedges giving you trouble? Say so. Your coach talks it through with you and sets up the drills.',
        },
        {
          title: 'My Caddie',
          body: 'Get the number, pick the club and talk through the shot, with a caddie who knows how far you hit it.',
        },
        {
          title: 'They work together',
          body: "Your caddie tells your coach how the round went. Your coach tells your caddie what you've been practicing.",
        },
        {
          title: 'A plan for your practice',
          body: 'Show up knowing what to work on. The drills fit your level, whether you are new to golf or already scoring well.',
        },
      ]}
      signupHeading="Help us build it"
      signupBody="Beta testers get the app before launch, try new features first and tell us what to fix. Join the list and we'll email you when your spot opens."
    />
  );
}
