import { Product } from '../types';

export const accessories: Product[] = [
  {
    id: 'feel-right-band',
    name: 'Feel Right Band',
    seoTitle: 'Golf Arm Connection and Wrist Training Band',
    seoDescription:
      'Neoprene golf training band you wear while you swing. Under the arm, on the forearm or on the wrist, it lets you feel and see arm connection and wrist position.',
    category: 'accessories',
    subcategory: 'Training Aid',
    price: 19.99,
    image: '/images/FeelRightBand-studio-square__42876ffb.webp',
    gallery: [
      '/images/FeelRightBand-studio-square__42876ffb.webp',
      '/images/FeelRiteGolfBand-square__4d3debef.webp',
    ],
    description:
      'A neoprene band you wear while you swing. It puts a reference on your body - something you can feel and something you can see - so what feels right and what is right finally match. Wear it with a real club. Hit real balls.',
    paymentUrl: 'https://square.link/u/Kx7GBaMA',
    features: [
      'Checks arm connection, a forearm reference line and wrist position',
      'Something you can feel and something you can see',
      'Stays on while you hit real balls',
      'Neoprene - wear it snug, not tight',
    ],
    inStock: true,
  },
  {
    id: 'laser-path-trainer',
    name: 'Tour Pure Laser Path Trainer',
    seoTitle: 'Golf Laser Swing Path and Plane Trainer',
    seoDescription:
      "A laser that screws into the end of the Tour Pure grip and traces your swing path on the mat in real time. Fits Men's, Women's and Junior models.",
    category: 'accessories',
    subcategory: 'Training Aid',
    price: 19.99,
    image: '/images/laser-on-grip__ead9a20d.webp',
    gallery: ['/images/laser-on-grip__ead9a20d.webp', '/images/laser-length__a28d8e71.webp'],
    description:
      'Master your swing plane with real-time laser feedback. The Tour Pure Laser Path Trainer screws into the rear port of your Tour Pure grip and projects a red laser line onto the mat, so you watch your backswing and downswing paths as you make them.',
    features: [
      'Real-time laser feedback on your swing path and plane',
      'Screws into the rear port of the Tour Pure grip',
      "Fits Tour Pure Men's, Women's and Junior models (LH/RH)",
      'Batteries included (3x LR44)',
    ],
    specs: [
      'Mounting: screws directly into the grip rear port',
      'Weight: 0.8 oz (zero impact on swing weight)',
      'Laser output: Class 2/3R red diode, under 5mW, 650nm',
      'Power: 3x LR44 button cell (batteries included)',
      "Fitment: Tour Pure Men's, Women's and Junior (LH/RH)",
      'Length: 2.99 in',
    ],
    inStock: true,
    // Bought in per order, about 3 days (Jay, 24 Dec 2026).
    shipsIn: '5-7 business days',
  },
  {
    // TruImpact Short Game Trainer (Jay, 20 Dec 2026). The putter piece was renamed
    // because it works for chipping too. 30 mm collar, 3/4" logo disc.
    id: 'truimpact-short-game-trainer',
    name: 'TruImpact Short Game Trainer',
    seoTitle: 'Putting and Chipping Alignment Trainer',
    seoDescription:
      'A clip-on putting and chipping trainer. A logo disc sits behind the blade so you can line up your start line and see where the face pointed at your finish.',
    category: 'accessories',
    subcategory: 'Training Aid',
    price: 24.99,
    image: '/images/truimpact-short-game-trainer.webp',
    gallery: ['/images/truimpact-short-game-trainer.webp'],
    badge: 'Pre-Order',
    description:
      "Did you miss the putt because of the read or because of the stroke? The TruImpact Short Game Trainer shows you. It clips onto the shaft, and a disc with the Dominus Golf logo sits just behind the blade. At address, line the logo up with the line you want the ball to start on. Make your stroke and hold your finish, then look at the logo: still on your line, or turned left or right of it. Use it the same way on chips. It goes on and comes off in seconds.",
    features: [
      'A logo disc behind the blade to line up your start line',
      'Shows where the face pointed at your finish',
      'For putting and chipping',
      'Snap clip: on and off the club in seconds',
      'Fits right- and left-handed golfers',
      'Three liner sizes to fit your shaft',
    ],
    specs: [
      'In the box: collar with logo disc, snap clip, three TPU liners (0.7, 1.3 and 1.9 mm) and a drill card',
      'Collar height: 30 mm',
      'Logo disc: 3/4 in',
      'For practice and casual rounds. Take it off for any round you score or play in competition',
      'Pre-order: ships within TODO ship time',
    ],
    inStock: true,
    preorder: true,
    shipsIn: 'TODO ship time',
  },
  {
    id: 'dominus-towel',
    name: 'Dominus Golf Towel',
    seoTitle: 'Premium Microfiber Golf Towel',
    seoDescription:
      'Microfiber golf towel built for the bag. Durable, quick-drying and sized to clip on and stay put through a full round.',
    category: 'accessories',
    subcategory: 'Accessories',
    price: 24.99,
    image: '/images/ChatGPTImageMar24202607_40_17PM-square__5ebd200e.webp',
    hoverImage: '/images/ChatGPTImageMar24202607_39_41PM-square__8f545786.webp',
    gallery: [
      '/images/ChatGPTImageMar24202607_40_17PM-square__5ebd200e.webp',
      '/images/ChatGPTImageMar24202607_39_41PM-square__8f545786.webp',
      '/images/GolfTowel2-square__e75a1b93.webp',
    ],
    description: 'Premium Dominus Golf towel-clean, durable, built for the bag.',
    paymentUrl: 'https://square.link/u/mxCT3IDV',
    features: ['Durable fabric', 'Bag-ready size', 'Clean branding', 'Premium feel'],
    inStock: true,
  },
  {
    id: 'mastering-the-game-book',
    name: 'The Ultimate Guide to Master the Game - Master Edition (Physical Copy)',
    seoTitle: '90-Day Golf Training Program - Spiral-Bound Book',
    seoDescription:
      'A structured day-by-day golf training curriculum. Ninety days of drills, rep counts and practice plans in a printed paperback.',
    category: 'accessories',
    subcategory: 'Education',
    price: 19.99,
    image: '/images/book-master-edition__c87c548e.webp',
    gallery: [
      '/images/book-master-edition__c87c548e.webp',
    ],
    badge: 'New',
    paymentUrl: 'https://square.link/u/CY8NyjAv',
    description:
      'Put in the work, with a plan for every day. The Ultimate Guide to Master the Game is a structured, day-by-day training curriculum designed to bridge the gap between "having a tool" and "having a game." Built specifically to complement the Tour Pure system. This is the printed Master Edition. The Tour Pure Edition comes free as a PDF with any Tour Pure.',
    features: [
      'The 90-Day Transformation: A step-by-step daily calendar of drills to build permanent muscle memory',
      '"Feel vs. Real" Breakdown: Learn how to interpret feedback from your Tour Pure golf training system to fix your swing path in real-time',
      'Progress Tracking: Dedicated sections to log your stats and see where your game stands',
      'Complements the Tour Pure training system',
    ],
    specs: [
      'Formats Available: Physical Spiral-bound Hard Copy (stays flat on the range)',
      'Length: 90-Day Curriculum',
    ],
    inStock: true,
  },
  {
    id: 'training-manual-pdf',
    name: 'The Ultimate Guide to Master the Game - Tour Pure Edition (PDF)',
    seoTitle: '90-Day Golf Training Program - Tour Pure Edition PDF',
    seoDescription:
      'The full 90-day golf training curriculum as an instant PDF download. Free with any Tour Pure Training System. Drills, reps and practice plans.',
    category: 'accessories',
    subcategory: 'Education',
    price: 14.99,
    image: '/images/book-tour-pure-edition__7bc2b597.webp',
    badge: 'FREE WITH TOUR PURE',
    paymentUrl: 'https://square.link/u/dgAr3D7l',
    description:
      'The Tour Pure Edition: the complete 90-day training curriculum as a PDF, written to use with your Tour Pure. FREE with the purchase of any Tour Pure Training System. Instant access to tour-level drills, progress tracking, and technical mechanical breakdowns.',
    features: [
      'Instant Digital Download',
      '90-Day Structured Curriculum',
      'Mobile-Friendly Format',
      'Progress Tracking Sheets',
      'Technical Mechanical Breakdowns',
    ],
    inStock: true,
    // Emailed as a download link on payment — there is nothing to post.
    digital: true,
  },
];
