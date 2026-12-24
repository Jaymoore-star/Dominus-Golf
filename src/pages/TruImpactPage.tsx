import { ComingSoonLayout } from '../components/ComingSoonLayout';

/**
 * /truimpact - coming-soon / early-access sign-up for TruImpact.
 * Copy is limited to what the November 2026 investor deck states (prototype,
 * provisional patent, singles / 3-pack / full set). No price, date or
 * performance claim until the product is final.
 */
export function TruImpactPage() {
  return (
    <ComingSoonLayout
      product="truimpact"
      eyebrow="Coming soon · Patent pending"
      title="TruImpact"
      lede="A shaft-mounted training aid that trains you to deliver the club to the ball. From the team behind Tour Pure."
      buttonLabel="Get early access"
      featuresHeading="What to expect"
      features={[
        {
          title: 'Built for impact',
          body: 'TruImpact mounts on the shaft and works on one thing: delivering the club to the ball the same way, swing after swing.',
        },
        {
          title: 'Made for your whole bag',
          body: 'Planned as a single, a 3-pack or a full set, so you can train one club or all of them.',
        },
        {
          title: 'Short Game Trainer',
          body: 'One trainer that clips on the shaft of your putter or wedge. The line on top shows where your clubface is aimed.',
        },
        {
          title: 'From the inventor of Tour Pure',
          body: 'Designed by Jay Moore, the inventor of Tour Pure, to sit alongside it in your practice.',
        },
        {
          title: 'Testers shape it',
          body: 'TruImpact is in prototype. Early-access testers try it before release and tell us what to change.',
        },
      ]}
      signupHeading="Be first in line"
      signupBody="Join the list for launch news and a chance to test TruImpact before release."
    />
  );
}
