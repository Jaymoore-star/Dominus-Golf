import { ComingSoonLayout } from '../components/ComingSoonLayout';

/**
 * /mycoach - beta tester sign-up for the MyCoach / My Caddie app.
 * Feature copy mirrors what the app (Dominus-Golf-Performance-Hub repo) does
 * today. No prices or launch date on purpose: neither is final.
 */
export function MyCoachPage() {
  return (
    <ComingSoonLayout
      product="mycoach"
      eyebrow="Now in beta · Testers wanted"
      title="MyCoach / My Caddie"
      lede="Your coach for practice and your caddie on the course, in one app. Built around the Tour Pure 90-day program, so every session has a plan."
      buttonLabel="Join the beta"
      featuresHeading="What's inside"
      features={[
        {
          title: 'Four coaches, one for every stage',
          body: 'Que keeps the basics simple. Mason fixes ball striking at the root. Sam works the short game and putting. Dom covers the whole game. Each one answers with your progress, rounds and practice already in view.',
        },
        {
          title: 'The 90-day program',
          body: '31 modules across 13 weeks, from setup fundamentals to a final assessment. Every module has step-by-step instructions and a clear finish line, so you know when it is done.',
        },
        {
          title: 'My Caddie, like a real caddie',
          body: 'Tell it your yardage, wind, lie and pin, the way you would talk it over with a caddie on your bag. It gives you the club, where to land it and the smart play for the hole. Around the green, it adds swing length and expected roll.',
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
