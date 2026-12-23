import { Product } from '../types';

export const trainingSystems: Product[] = [
  {
    id: 'tour-pure-men',
    name: 'Tour Pure Men',
    seoTitle: "Tour Pure Men's Golf Training System",
    seoDescription:
      '5-in-1 golf training system: putting, full swing, chipping, weighted system and molded grip training. Also teaches swing path, plane and clubface position.',
    category: 'training-system',
    audience: 'men',
    subcategory: 'Performance',
    price: 59.99,
    compareAtPrice: 79.99,
    image: '/images/tour-pure-men-open-steep-square__e4fb9a62.webp',
    hoverImage: '/images/tour-pure-men-women-duo-square__073e6925.webp',
    gallery: ['/images/tour-pure-men-open-steep-square__e4fb9a62.webp', '/images/tour-pure-men-women-duo-square__073e6925.webp'],
    badge: 'Best Seller',
    description:
      'Most golfers spend hundreds on new equipment hoping something changes.\n\nNothing changes.\n\nBecause the problem was never the club. It was never the shaft flex, the loft angle, or the grip size. It was the swing path. It was the plane. It was the one thing no equipment purchase has ever fixed - and the one thing every elite golfer has spent thousands of hours learning to master.\n\nTour Pure was built for the golfer who is done guessing.\n\nEvery rep delivers immediate feedback on your swing path, swing plane and clubface position - the fundamentals that separate a consistent, powerful golf swing from everything else. Not after the round. Not after the lesson. Right now. On that rep.\n\nYou feel it when it\'s wrong. You feel it when it\'s right. And over time, right becomes automatic.\n\nThis is not practice. This is training.\n\nEvery order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.',
    features: [
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      '5-in-1: putting, full swing, chipping, weighted system and molded grip training',
      'Improves tempo and sequencing',
      'Also teaches swing path, swing plane and clubface position',
      'Builds golf-specific strength',
      'Training anywhere, anytime',
    ],
    specs: [
      'Weight: 3.8 lbs',
      'Length: 18 in',
      'Material: Industrial Steel / Polymer',
      'Color: Black',
    ],
    variants: [{ label: 'Color', options: ['Black'] }],
    inStock: true,
    paymentUrl: 'https://square.link/u/MwoinSDb',
  },
  {
    id: 'tour-pure-women',
    name: 'Tour Pure Women',
    seoTitle: "Tour Pure Women's Golf Training System",
    seoDescription:
      "Women's 5-in-1 golf training system that also teaches swing path, plane and clubface position. 2.9 lbs, 16 in. Includes the free 90-day guide.",
    category: 'training-system',
    audience: 'women',
    subcategory: 'Performance',
    // Women's products are priced below men's (Jay, 20 Dec 2026).
    price: 49.99,
    image: '/images/tour-pure-women-closed-flat-square__0707cd34.webp',
    hoverImage: '/images/tour-pure-men-women-duo-square__073e6925.webp',
    gallery: ['/images/tour-pure-women-closed-flat-square__0707cd34.webp', '/images/tour-pure-men-women-duo-square__073e6925.webp'],
    badge: 'Sold Out',
    paymentUrl: 'https://square.link/u/MwoinSDb',
    description:
      'Women\'s 5-in-1 golf training system (putting, full swing, chipping, weighted system and molded grip training) that also teaches swing path, swing plane and clubface position, with smooth tempo, proper sequencing and a consistent swing motion. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.',
    features: [
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      '5-in-1: putting, full swing, chipping, weighted system and molded grip training',
      'Smooth weighted feel',
      'Improves rhythm and control',
      'Also teaches swing path, swing plane and clubface position',
      'Built for repeatability',
    ],
    specs: [
      'Weight: 2.9 lbs',
      'Length: 16 in',
      'Material: Industrial Steel / Polymer',
      'Color: Pink',
    ],
    variants: [{ label: 'Color', options: ['Pink'] }],
    inStock: false,
  },
  {
    id: 'tour-pure-jr',
    name: 'Tour Pure Jr',
    seoTitle: 'Tour Pure Junior Golf Training System',
    seoDescription:
      'Junior 5-in-1 golf training system that also teaches swing path, plane and clubface position, at 1.8 lbs and 12 in. Includes the free 90-day guide.',
    category: 'training-system',
    audience: 'junior',
    subcategory: 'Junior Performance',
    price: 39.99,
    image: '/images/R-square__5f0049bb.webp',
    badge: 'Out of Stock',
    paymentUrl: 'https://square.link/u/CRNoOrPM',
    description:
      'Junior 5-in-1 golf training system (putting, full swing, chipping, weighted system and molded grip training) that also teaches swing path, swing plane and clubface position early, and builds balance and sequencing without overwhelming weight. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.',
    features: [
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      '5-in-1: putting, full swing, chipping, weighted system and molded grip training',
      'Junior-friendly weight',
      'Builds balance and timing',
      'Also teaches swing path, swing plane and clubface position',
      'Confidence builder',
    ],
    specs: [
      'Weight: 1.8 lbs',
      'Length: 12 in',
    ],
    inStock: false,
  },
  {
    id: 'tour-pure-pro-path-bundle-men',
    name: "Tour Pure Pro Path Bundle (Men's)",
    seoTitle: "Tour Pure Men's Golf Training System + Laser",
    seoDescription:
      "The Tour Pure Men's Golf Training System (3.8 lbs, 18 in) with the Laser Path Trainer, to train path, plane and clubface. Free 90-day guide PDF.",
    category: 'training-system',
    subcategory: "Men's Bundle",
    audience: 'men',
    price: 69.99,
    compareAtPrice: 79.98,
    image: '/images/bundle-men-v3__14b97756.webp',
    gallery: ['/images/bundle-men-v3__14b97756.webp', '/images/tour-pure-men-open-steep-square__e4fb9a62.webp',
    '/images/laser-on-grip__ead9a20d.webp', '/images/book-master-edition__c87c548e.webp'],
    badge: 'Pre-Order',
    description:
      "Everything you need to build your swing path, in one box. The Tour Pure Men's Golf Training System - the 3.8 lb, 18-inch men's model - is 5-in-1 and also teaches path, plane and clubface position; the Tour Pure Laser Path Trainer screws into its grip and shows your path on the mat as you swing. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.",
    features: [
      "Tour Pure Men's Golf Training System",
      'Tour Pure Laser Path Trainer, batteries included',
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      'See it, feel it, build it: laser feedback with the weighted Tour Pure feel',
    ],
    specs: [
      "In the box: the Tour Pure Men's Golf Training System and the Tour Pure Laser Path Trainer",
      'Pre-order: ships within 5-7 business days',
    ],
    inStock: true,
    preorder: true,
    shipsIn: '5-7 business days',
  },
  {
    // Tour Pure Men's + TruImpact Short Game Trainer, $79.99 (Jay, 20 Dec 2026).
    // Pre-order because the Short Game Trainer is.
    id: 'tour-pure-short-game-bundle-men',
    name: "Tour Pure Short Game Bundle (Men's)",
    seoTitle: "Tour Pure Men's Golf Training System + Putting and Chipping Trainer",
    seoDescription:
      "The Tour Pure Men's Golf Training System with the TruImpact Short Game Trainer for putting and chipping. Free 90-day guide PDF.",
    category: 'training-system',
    subcategory: "Men's Bundle",
    audience: 'men',
    price: 79.99,
    compareAtPrice: 84.98,
    image: '/images/tour-pure-men-open-steep-square__e4fb9a62.webp', // TODO: bundle image
    gallery: ['/images/tour-pure-men-open-steep-square__e4fb9a62.webp', '/images/truimpact-short-game-trainer.webp', '/images/book-master-edition__c87c548e.webp'],
    badge: 'Pre-Order',
    description:
      "Full swing and short game in one box. The Tour Pure Men's Golf Training System (3.8 lb, 18 in) is 5-in-1 and also teaches path, plane and clubface position. The TruImpact Short Game Trainer clips onto your putter or wedge, with a logo disc behind the blade that shows your start line at address and where the face pointed at your finish. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.",
    features: [
      "Tour Pure Men's Golf Training System",
      'TruImpact Short Game Trainer for putting and chipping',
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
    ],
    specs: [
      "In the box: the Tour Pure Men's Golf Training System and the TruImpact Short Game Trainer (collar, snap clip, three liners, drill card)",
      'Pre-order: ships within TODO ship time',
    ],
    inStock: true,
    preorder: true,
    shipsIn: 'TODO ship time',
  },
  {
    // Tour Pure Men's + Short Game Trainer + Feel Right Band + towel, $99.99 (Jay, 20 Dec 2026).
    id: 'tour-pure-complete-kit-men',
    name: "Tour Pure Complete Kit (Men's)",
    seoTitle: "Tour Pure Men's Golf Training Kit with Short Game Trainer, Band and Towel",
    seoDescription:
      "The Tour Pure Men's Golf Training System, TruImpact Short Game Trainer, Feel Right Band and Dominus Golf towel. Free 90-day guide PDF.",
    category: 'training-system',
    subcategory: "Men's Bundle",
    audience: 'men',
    price: 99.99,
    compareAtPrice: 117.96,
    image: '/images/tour-pure-men-open-steep-square__e4fb9a62.webp', // TODO: kit image
    gallery: [
      '/images/tour-pure-men-open-steep-square__e4fb9a62.webp',
      '/images/truimpact-short-game-trainer.webp',
      '/images/FeelRightBand-studio-square__42876ffb.webp',
      '/images/ChatGPTImageMar24202607_40_17PM-square__5ebd200e.webp',
      '/images/book-master-edition__c87c548e.webp',
    ],
    badge: 'Pre-Order',
    description:
      "Everything in one box. The Tour Pure Men's Golf Training System for the full swing, the TruImpact Short Game Trainer for putting and chipping, the Feel Right Band for arm connection and wrist position, and a Dominus Golf towel. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.",
    features: [
      "Tour Pure Men's Golf Training System",
      'TruImpact Short Game Trainer for putting and chipping',
      'Feel Right Band',
      'Dominus Golf towel',
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
    ],
    specs: [
      "In the box: the Tour Pure Men's Golf Training System, the TruImpact Short Game Trainer, the Feel Right Band and a Dominus Golf towel",
      'Pre-order: ships within TODO ship time',
    ],
    inStock: true,
    preorder: true,
    shipsIn: 'TODO ship time',
  },
  {
    id: 'tour-pure-pro-path-bundle-women',
    name: "Tour Pure Pro Path Bundle (Women's)",
    seoTitle: "Tour Pure Women's Golf Training System + Laser",
    seoDescription:
      "The Tour Pure Women's Golf Training System (2.9 lbs, 16 in) with the Laser Path Trainer, to train path, plane and clubface. Free 90-day guide PDF.",
    category: 'training-system',
    subcategory: "Women's Bundle",
    audience: 'women',
    // $49.99 trainer + $19.99 laser bought separately (Jay, 20 Dec 2026).
    price: 59.99,
    compareAtPrice: 69.98,
    image: '/images/bundle-women-v3__8de13545.webp',
    gallery: ['/images/bundle-women-v3__8de13545.webp', '/images/tour-pure-women-closed-flat-square__0707cd34.webp', '/images/laser-on-grip__ead9a20d.webp', '/images/book-master-edition__c87c548e.webp'],
    badge: 'Sold Out',
    description:
      "Built for women golfers: the Tour Pure Women's Golf Training System is the 2.9 lb, 16-inch model, lighter and shorter than the men's, so tempo and sequencing come without strain. It is 5-in-1 and also teaches path, plane and clubface position, and the Tour Pure Laser Path Trainer screws into its grip and traces your path on the mat as you swing. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.",
    features: [
      "Tour Pure Women's Golf Training System",
      'Tour Pure Laser Path Trainer, batteries included',
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      'See it, feel it, build it: laser feedback with the weighted Tour Pure feel',
    ],
    specs: [
      "In the box: the Tour Pure Women's Golf Training System and the Tour Pure Laser Path Trainer",
      'Instant download: the Ultimate Guide PDF',
    ],
    // Waitlist, not pre-order (Jay, 12 Dec 2026): the trainer is out of stock.
    inStock: false,
  },
  {
    id: 'tour-pure-pro-path-bundle-jr',
    name: 'Tour Pure Pro Path Bundle (Jr)',
    seoTitle: 'Tour Pure Junior Golf Training System + Laser',
    seoDescription:
      'The Tour Pure Junior Golf Training System with the Laser Path Trainer, to train path, plane and clubface at a junior-friendly weight. Free 90-day guide PDF.',
    category: 'training-system',
    subcategory: 'Junior Bundle',
    audience: 'junior',
    price: 49.99,
    compareAtPrice: 59.98,
    image: '/images/bundle-jr-v2__ba0f0f65.webp',
    gallery: ['/images/bundle-jr-v2__ba0f0f65.webp', '/images/R-square__5f0049bb.webp', '/images/laser-on-grip__ead9a20d.webp', '/images/book-master-edition__c87c548e.webp'],
    badge: 'Out of Stock',
    description:
      'Everything a junior golfer needs to build their swing path, in one box. The 5-in-1 Tour Pure Junior Golf Training System also teaches path, plane and clubface position at a junior-friendly weight; the Tour Pure Laser Path Trainer screws into its grip and shows the path on the mat with every swing. Every order includes a FREE copy of the Ultimate Guide to Master the Game (PDF) - our 90-day training program, available as an instant download.',
    features: [
      'Tour Pure Junior Golf Training System',
      'Tour Pure Laser Path Trainer, batteries included',
      'FREE Ultimate Guide to Master the Game (90-day PDF program)',
      'See it, feel it, build it: laser feedback with a junior-friendly weight',
    ],
    specs: [
      'In the box: the Tour Pure Junior Golf Training System and the Tour Pure Laser Path Trainer',
      'Instant download: the Ultimate Guide PDF',
    ],
    // Waitlist, not pre-order (Jay, 12 Dec 2026): the trainer is out of stock.
    inStock: false,
  },
];
