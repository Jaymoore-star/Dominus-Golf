/*
 * Customer FAQ: one list, used by /faq (all of it) and by every Tour Pure
 * product page (the `onProductPage` ones). Added 13 Dec 2026 (Jay).
 *
 * Every answer restates something the site already says, so keep them in
 * step with their sources: weights and lengths in data/products/trainingSystems.ts,
 * space and swing speed in SafetyDisclaimerPage.tsx, shipping and returns in
 * ShippingPolicyPage.tsx. The SKLZ answer is Jay's wording; keep it verbatim.
 * Tour Pure is a "golf training system", never a "trainer" (BLOG-API.md).
 */

export type FaqLink =
  | { label: string; to: '/waitlist' | '/safety-disclaimer' | '/shipping-policy' | '/about' }
  | { label: string; productId: string };

export interface Faq {
  id: string;
  question: string;
  answer: string;
  link?: FaqLink;
  onProductPage?: boolean;
}

export const FAQS: Faq[] = [
  {
    id: 'physical-product',
    question: 'Is Tour Pure a physical product or lessons?',
    answer:
      'Tour Pure is a physical product, shipped to your door. It is a 5-in-1 golf training system: putting, full swing, chipping, weighted system and molded grip training. It also teaches swing path, plane and clubface position. Every Tour Pure includes The Ultimate Guide to Master the Game, a 90-day program, as a free PDF.',
    onProductPage: true,
  },
  {
    id: 'which-model',
    question: "Which model is right for me: Men's, Women's or Jr?",
    answer:
      "Choose by the weight you can swing under control, not by the name on the label. Men's is 3.8 lbs and 18 in, Women's is 2.9 lbs and 16 in, and Jr is 1.8 lbs and 12 in. Many older men prefer the lighter Women's model, and many older women prefer the Jr. Women's is coming Q1 2027 and Jr Q2 2027. Join the waitlist and we will email you when yours is ready.",
    link: { label: 'Join the waitlist', to: '/waitlist' },
    onProductPage: true,
  },
  {
    id: 'space',
    question: 'How much space do I need?',
    answer:
      'A clear space of at least 4 x 4 feet, with nothing overhead in the way of your swing. Tour Pure works indoors or outdoors. Warm up first, and swing at 50-75% of your full speed.',
    link: { label: 'Read the safety guidelines', to: '/safety-disclaimer' },
    onProductPage: true,
  },
  {
    id: 'crossbar',
    question: 'What does the visual aid show me?',
    answer:
      'The visual aid shows you on every rep. TOUR reads the clubface: square, open or closed. PURE reads the swing plane: on plane, steep or flat.',
    onProductPage: true,
  },
  {
    id: 'white-mark',
    question: 'What is the white mark in the center of Tour Pure?',
    answer:
      'It shows where your ball would be. Pretend the ball is there, and as you swing down you see if the clubface is coming in open, closed or square. Come in open or closed, and the ball flies off line.',
  },
  {
    id: 'laser',
    question: 'Does the Laser Path Trainer fit my Tour Pure?',
    answer:
      "Yes. The Laser Path Trainer screws into the end of the Tour Pure grip and traces your swing path on the mat in real time. It fits the Men's, Women's and Jr models.",
    link: { label: 'See the Laser Path Trainer', productId: 'laser-path-trainer' },
    onProductPage: true,
  },
  {
    id: 'shipping',
    question: 'When will my order ship?',
    answer:
      'In-stock orders are processed within 1-3 business days and arrive 3-7 business days after that. Items that take longer show their ship time on the product page. Shipping is a flat $6.99, and free on orders over $150. We ship within the United States only.',
    link: { label: 'Shipping policy', to: '/shipping-policy' },
    onProductPage: true,
  },
  {
    id: 'returns',
    question: 'What is your return policy?',
    answer:
      'Tour Pure comes with a 30-day money-back guarantee. If you are not satisfied, return it within 30 days of delivery for a full refund, even if you have used it. Other products can be returned unopened, in original condition, within 30 days of delivery. Email Customersupport@dominusgolf.com with your order number. Return shipping is paid by you, unless the item was defective or we shipped the wrong one. Refunds are processed within 5-7 business days of receiving the return.',
    link: { label: 'Shipping and returns policy', to: '/shipping-policy' },
    onProductPage: true,
  },
  {
    id: 'damaged',
    question: 'What if my order arrives damaged?',
    answer:
      'Photograph the damage before opening the package and email Customersupport@dominusgolf.com within 48 hours of delivery. We will work with the carrier and replace your order at no additional cost.',
  },
  {
    id: 'sklz',
    question: 'Is the Tour Pure the same as the SKLZ Power Position?',
    answer:
      "No. Both come from the same inventor's swing-trainer design, but they are separate products with different specifications. The Tour Pure is made and sold by Dominus Golf. SKLZ is a trademark of its owner, and Dominus Golf is not affiliated with or endorsed by SKLZ.",
    link: { label: 'Our story', to: '/about' },
  },
];
