/**
 * Per-page titles and meta descriptions for every static route, plus the head
 * builders for the two dynamic route patterns.
 *
 * The static table is user-facing copy: the title is the clickable blue line in
 * Google results and the description is the grey text under it. Both are worth
 * writing deliberately — these are first-pass drafts, not final copy.
 *
 * Guidelines: titles under ~60 characters, descriptions 120–155. Anything
 * longer gets truncated with an ellipsis by Google.
 *
 * Everything a route's head needs lives in this module rather than in App.tsx,
 * because two callers need it: the router at runtime, and the prerender plugin
 * in vite.config.ts at build time. A build tool cannot import App.tsx (it pulls
 * in every page component), so anything only reachable from there would silently
 * be missing from the prerendered HTML.
 */
import { products, productsInShopCategory } from '../data/products';
import { trainingSystems } from '../data/products/trainingSystems';
import { apparel } from '../data/products/apparel';
import { accessories } from '../data/products/accessories';
import { REVIEW_SUMMARIES } from '../data/reviewSummaries.generated';
import { snapshotPosts, snapshotPostBySlug } from '../data/blog';
import {
  seo,
  clamp,
  productJsonLd,
  breadcrumbJsonLd,
  organizationJsonLd,
  websiteJsonLd,
  itemListJsonLd,
  // personJsonLd,  // only the unpublished pro pages use it; restore with them
  articleJsonLd,
  type SeoInput,
} from './seo';

type PageSeo = Omit<SeoInput, 'path'> & {
  /**
   * The trail AFTER Home, innermost last. `staticHead()` turns it into
   * BreadcrumbList JSON-LD, so entries only declare the path, never the schema.
   *
   * Product and `/shop/$category` pages build their own in `productHead()` and
   * `shopCategoryHead()`; this is for the static table. Audited 17 Sep 2026:
   * 15 of the 35 indexed URLs had no BreadcrumbList at all. Google uses it to
   * replace the raw URL in a result with a readable trail, and to understand
   * where a page sits.
   *
   * Omit it on '/' — the home page is the root of the trail, not a step in it,
   * and a one-item breadcrumb pointing at itself says nothing.
   */
  breadcrumb?: Array<{ name: string; path: string }>;
};

export const PAGE_SEO = {
  '/': {
    // No title — the home page uses the sitewide default from seo().
    description:
      'Tour Pure is a 5-in-1 golf training system that also teaches swing path, plane and clubface position. Plus apparel and accessories from Dominus Golf.',
  },

  '/about': {
    title: 'About Dominus Golf',
    description:
      'Golf is taught backwards. Since 2011 Dominus Golf has trained golfers from the green back to the tee. Veteran-owned, Florence, Arizona.',
    breadcrumb: [{ name: 'About', path: '/about' }],
  },
  '/about/team': {
    title: 'Our Team',
    description:
      'The coaches, players and builders behind Dominus Golf training systems, and why the company builds practice equipment rather than clubs.',
    breadcrumb: [
      { name: 'About', path: '/about' },
      { name: 'Our Team', path: '/about/team' },
    ],
  },
  '/about/contact': {
    title: 'Contact Us',
    description:
      'Contact the Dominus Golf team about an order, a product question, shipping, returns or a partnership enquiry. Send a message and we will reply.',
    breadcrumb: [
      { name: 'About', path: '/about' },
      { name: 'Contact Us', path: '/about/contact' },
    ],
  },
  '/about/careers': {
    title: 'Careers',
    description:
      'Open roles at Dominus Golf. We hire for product, content and community across golf training and direct-to-consumer retail.',
    breadcrumb: [
      { name: 'About', path: '/about' },
      { name: 'Careers', path: '/about/careers' },
    ],
  },
  '/about/sustainability': {
    title: 'Sustainability',
    description:
      'How Dominus Golf approaches materials, manufacturing and packaging across the range, and what we are still working to improve.',
    breadcrumb: [
      { name: 'About', path: '/about' },
      { name: 'Sustainability', path: '/about/sustainability' },
    ],
  },

  '/beginners': {
    title: 'Golf Training Aids for Beginners',
    description:
      'New to golf? Start on the green. Putt, chip, build the swing on the clock, then take it back to the tee.',
    /* No /guides index exists, so the guides sit directly under Home rather
       than inventing a parent that returns a 404. */
    breadcrumb: [{ name: 'Training for Beginners', path: '/beginners' }],
  },
  '/tour-pure-readings': {
    title: 'Open, Closed, Steep or Flat? What Tour Pure Shows',
    description:
      'What an open or closed clubface and a steep or flat swing plane look like, what the ball does, and how Tour Pure shows each one in your hands.',
    breadcrumb: [{ name: 'What Tour Pure Shows', path: '/tour-pure-readings' }],
  },
  '/competing': {
    title: 'Dial In Your Miss - Clubface at Impact',
    description:
      'For competing golfers: use Tour Pure to read swing path, swing plane, clubface and ball direction at impact, and what to check first if you fight the shanks.',
    breadcrumb: [{ name: 'Dial In Your Miss', path: '/competing' }],
  },
  '/tour-pure-guide': {
    title: 'Golf Swing Path and Plane Drills - Tour Pure Guide',
    description:
      'Drills for swing path, plane and clubface position, how to fix an over-the-top swing, and a practice plan using the Tour Pure golf training system.',
    breadcrumb: [{ name: 'Tour Pure Training Guide', path: '/tour-pure-guide' }],
  },
  '/tour-pure-vs-orange-whip': {
    title: 'Tour Pure vs Orange Whip Comparison',
    description:
      'Tour Pure vs Orange Whip: a golf training system for path, plane and clubface against a tempo trainer. What each does, side by side, and which to choose.',
    breadcrumb: [{ name: 'Tour Pure vs Orange Whip', path: '/tour-pure-vs-orange-whip' }],
  },
  '/blog': {
    title: 'Golf Swing Drills and Practice Guides - Blog',
    description:
      'Golf swing drills, swing path basics and practice plans from the Dominus Golf team. Short articles you can take straight to your next session.',
    breadcrumb: [{ name: 'Blog', path: '/blog' }],
  },
  '/waitlist': {
    title: 'Tour Pure Waitlist - Golf Training System',
    description:
      "Tour Pure Women's is coming Q1 2027 and Tour Pure Jr Q2 2027. Join the waitlist and be first to know when yours is ready.",
    breadcrumb: [{ name: 'Waitlist', path: '/waitlist' }],
  },
  '/mycoach': {
    title: 'MyCoach / MyCaddie Golf App - Join the Beta',
    description:
      'MyCoach / MyCaddie is your golf coach for practice and your caddie on the course, built around the Tour Pure 90-day program. Join the beta tester list.',
    breadcrumb: [{ name: 'MyCoach / MyCaddie', path: '/mycoach' }],
  },
  // unpublished - TruImpact hidden until 1 Jan 2027. Out of here = out of sitemap.xml and the prerender.
  // '/truimpact': {
  //   title: 'TruImpact Golf Training Aid - Coming Soon',
  //   description:
  //     'TruImpact is a shaft-mounted training aid for delivering the club to the ball, from the inventor of Tour Pure. Patent pending. Join the early access list.',
  //   breadcrumb: [{ name: 'TruImpact', path: '/truimpact' }],
  // },
  '/feel-right-band-guide': {
    title: 'Golf Arm Connection and Wrist Drills - Band Guide',
    description:
      'The towel drill, upgraded: where to wear the Feel Right Band for arm connection, a forearm reference line and a cupped or bowed wrist, and how to set it up.',
    breadcrumb: [{ name: 'Feel Right Band Guide', path: '/feel-right-band-guide' }],
  },

  /* Unpublished pending legal review (2026-08-31). Removing the entry is what
     takes the URL out of sitemap.xml and out of the prerendered HTML, since
     both are generated from this table.
  '/dominus-her': {
    title: 'DOMINUS HER',
    description:
      "DOMINUS HER is the national women's golf and leadership initiative - a six-stage pathway from her first swing to the boardroom, plus the women's range.",
  },
  */

  /* Unpublished (2026-09-02). Removing the entry is what takes the URL out of
     sitemap.xml and out of the prerendered HTML, since both are generated from
     this table. The '/grant/success' entry below stays: that route is still
     live for anyone returning from a Square payment, and it is noindex.
  '/grant': {
    title: 'Development Grant Application',
    description:
      'Apply for the Dominus Golf Development Grant. Every applicant receives The Ultimate Guide to Master the Game.',
  },
  */
  '/grant/success': {
    title: 'Application Received',
    description: 'Your Dominus Golf Development Grant application has been received.',
    // A post-payment confirmation page has no search value and should never
    // appear in results ahead of the application page itself.
    noindex: true,
  },

  '/checkout/success': {
    title: 'Order Confirmed',
    description: 'Your Dominus Golf order has been placed.',
    // Same reasoning as /grant/success — reachable only by paying, useless in
    // search results, and it would leak an order reference into the index.
    noindex: true,
  },

  /* Unpublished - not offering Practice With Pros right now (2026-12-10).
     Removing these entries takes the pages out of sitemap.xml and the
     prerendered HTML. Restore by uncommenting this block, the routes in
     App.tsx, the nav/footer links, and the rules in public/_redirects.
  '/pros': {
    title: 'Practice With Golf Professionals',
    description:
      'Train alongside the golf professionals who partner with Dominus Golf. Browse coach profiles and book a session with one near you.',
    breadcrumb: [{ name: 'Practice With Pros', path: '/pros' }],
  },
  '/leroy-bates': {
    title: 'Leroy Bates - Golf Professional',
    breadcrumb: [
      { name: 'Practice With Pros', path: '/pros' },
      { name: 'Leroy Bates', path: '/leroy-bates' },
    ],
    description:
      'Golf professional Leroy Bates: credentials, technical expertise and instructional philosophy. Book a coaching appointment through Dominus Golf.',
    // Person schema, from what the page itself states. See personJsonLd.
    jsonLd: [
      personJsonLd({
        name: 'Leroy Bates',
        path: '/leroy-bates',
        description:
          'Golf Junkyz Foundation professional and First Tee instructor whose career is built around consistency, giving everyday golfers a structured, repeatable path to lower scores through elite technical range sessions.',
        image: '/images/1000010452__3764dc88.webp',
        jobTitle: 'Golf Professional',
        affiliation: 'Golf Junkyz Foundation',
      }),
    ],
  },
  '/gabe-salvanera': {
    title: 'Gabe Salvanera - Golf Professional',
    breadcrumb: [
      { name: 'Practice With Pros', path: '/pros' },
      { name: 'Gabe Salvanera', path: '/gabe-salvanera' },
    ],
    description:
      'Golf professional Gabe Salvanera: credentials, tour experience and instructional philosophy. Book a session through Dominus Golf.',
    jsonLd: [
      personJsonLd({
        name: 'Gabe Salvanera',
        path: '/gabe-salvanera',
        description:
          'PGA Tour Americas and Grass League professional who has built his reputation on elite swing mechanics and performance optimization, with sessions focused on building tour-level habits on the range.',
        image: '/images/GabeSand__d54af4a2.webp',
        jobTitle: 'Golf Professional',
        affiliation: 'PGA Tour Americas',
      }),
    ],
  },
  */

  '/affiliates': {
    title: 'Affiliate Program',
    description:
      'Earn commission promoting Dominus Golf training systems. Built for coaches, content creators, clubs and academies with a golf audience.',
    breadcrumb: [{ name: 'Affiliate Program', path: '/affiliates' }],
  },

  '/shipping-policy': {
    title: 'Shipping Policy',
    description:
      'Shipping rates, handling and delivery times for Dominus Golf orders. Free US shipping over $150, a flat $6.99 below it, 30-day returns.',
    breadcrumb: [{ name: 'Shipping Policy', path: '/shipping-policy' }],
  },
  '/terms': {
    title: 'Terms & Conditions',
    description:
      'Terms and conditions for purchases from Dominus Golf and use of this website, covering orders, payment, delivery, returns and liability.',
    breadcrumb: [{ name: 'Terms & Conditions', path: '/terms' }],
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description:
      'How Dominus Golf collects, uses and shares personal information: accounts, orders, the email list, analytics and advertising, and your choices.',
    breadcrumb: [{ name: 'Privacy Policy', path: '/privacy-policy' }],
  },
  '/faq': {
    title: 'Frequently Asked Questions',
    description:
      "Answers about Tour Pure: which model to choose, how much space you need, the visual aid, the Laser Path Trainer, shipping and returns.",
    breadcrumb: [{ name: 'FAQ', path: '/faq' }],
  },
  '/safety-disclaimer': {
    title: 'Safety Disclaimer',
    description:
      'Safety guidance for training with Dominus Golf equipment. Read this before using a weighted golf training system or a training band.',
    breadcrumb: [{ name: 'Safety Disclaimer', path: '/safety-disclaimer' }],
  },

  // ── Private / utility pages: valid meta, but kept out of the index ────────
  '/wishlist': {
    title: 'Your Wishlist',
    description: 'Products you have saved at Dominus Golf.',
    noindex: true,
  },
  '/login': {
    title: 'Sign In',
    description: 'Sign in to your Dominus Golf account.',
    noindex: true,
  },
  '/auth/confirmed': {
    title: 'Email Confirmed',
    description: 'Your Dominus Golf email address has been confirmed.',
    noindex: true,
  },
  '/auth/reset-password': {
    title: 'Set a New Password',
    description: 'Choose a new password for your Dominus Golf account.',
    noindex: true,
  },
  '/signup': {
    title: 'Create an Account',
    description: 'Create a Dominus Golf account to track orders and save products.',
    noindex: true,
  },
  '/account': {
    title: 'Your Profile',
    description: 'Manage your Dominus Golf profile.',
    noindex: true,
  },
  '/account/orders': {
    title: 'Your Orders',
    description: 'Your Dominus Golf purchase history.',
    noindex: true,
  },
  '/account/wishlist': {
    title: 'Your Wishlist',
    description: 'Products you have saved at Dominus Golf.',
    noindex: true,
  },
  '/account/addresses': {
    title: 'Your Addresses',
    description: 'Manage your saved shipping addresses.',
    noindex: true,
  },
  '/account/blog': {
    title: 'Write a Post',
    description: 'Write and publish Dominus Golf blog posts.',
    noindex: true,
  },
  '/account/preferences': {
    title: 'Your Preferences',
    description: 'Manage your email and account preferences.',
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

/**
 * The /shop/$category routes. Kept here (rather than in App.tsx) so the sitemap
 * generator in vite.config.ts can enumerate the category pages without
 * importing the router.
 *
 * **This is the single source of truth for category naming.** ShopPage.tsx used
 * to keep its own `categoryLabels` table for the sidebar and the on-page
 * heading, and the two had already drifted: this file said "Golf Training
 * Systems" while the page heading said "Training Systems", and "Golf Apparel"
 * against "Dominus Golf Apparel". The same mistake `productsInShopCategory()`
 * exists to prevent — the page and its own schema disagreeing about itself.
 *
 * Two names per category, because the three places one is read want different
 * lengths:
 *
 * - `label` — short. The sidebar nav and the breadcrumb, where a long string
 *   wraps and reads badly.
 * - `seoTitle` — the <title> tag and the on-page <h1>. Carries the search term,
 *   because "Training Systems" is not what anyone types. Falls back to `label`.
 *
 * `intro` is the paragraph ShopPage renders under the grid. Keep prices and
 * shipping rates out of it: they change, and nothing would flag this copy as
 * stale when they do.
 */
export const SHOP_CATEGORIES = {
  all: {
    label: 'Shop All',
    seoTitle: 'Shop All Golf Training Gear',
    description:
      'Every Dominus Golf product in one place: Tour Pure training systems, training bands, golf apparel and accessories. Free shipping over $150.',
    intro:
      "Everything Dominus Golf makes, in one place. The Tour Pure 5-in-1 golf training systems and Pro Path bundles also teach swing path, swing plane and clubface position with immediate feedback on every rep, in men's, women's and junior sizes. The Feel Right Band and the Laser Path Trainer add feel and a visual check to the same practice. Every Tour Pure golf training system comes with the Ultimate Guide to Master the Game, a 90-day training program, as a PDF.",
  },
  'training-system': {
    label: 'Training Systems',
    seoTitle: 'Golf Training Systems and Training Aids',
    description:
      // No "tempo bands": the Feel Right Band is in accessories, so this page
      // lists none. (Indoor use is allowed since 12 Dec 2026: Jay set the
      // space rule to a 4 x 4 ft clear area, indoors or out.)
      'Tour Pure is a 5-in-1 golf training system that also teaches swing path, plane and clubface position. Shop the models and Pro Path laser bundles.',
    intro:
      "Tour Pure is a weighted, 5-in-1 golf training system: putting, full swing, chipping, weighted system and molded grip training. It also teaches swing path, swing plane and clubface position, and its visual aid gives immediate feedback on every rep. It comes in three sizes: Men's (3.8 lbs, 18 in), Women's (2.9 lbs, 16 in) and Junior (1.8 lbs, 12 in). The Pro Path bundles pair each Tour Pure with the Laser Path Trainer, which screws into the grip and shows your path on the mat as you swing. Every Tour Pure and bundle includes the 90-day Ultimate Guide PDF.",
  },
  apparel: {
    label: 'Dominus Golf Apparel',
    seoTitle: 'Golf T-Shirts and Apparel',
    description:
      'Dominus Golf t-shirts and apparel for men and women. Premium cotton and moisture-wicking triblend, built for the course and beyond.',
    intro:
      'Dominus Golf t-shirts for men and women, in icon, wordmark and performance designs. Each is a Next Level 6010 triblend crew (50% polyester, 25% combed ring-spun cotton, 25% rayon) with an athletic fit and plenty of stretch, built for the course and the gym. Sizes S to XXL.',
  },
  accessories: {
    label: 'Accessories',
    seoTitle: 'Golf Accessories and Training Add-Ons',
    description:
      'Golf towels, training manuals and practice add-ons from Dominus Golf. The small gear that makes a practice session work.',
    intro:
      'The add-ons that make a practice session work. The Feel Right Band is a neoprene band you wear while you swing, so what feels right and what is right finally match. The Laser Path Trainer screws into the rear port of a Tour Pure grip and projects a laser line onto the mat, so you can watch your backswing and downswing paths. The Ultimate Guide to Master the Game is a 90-day, day-by-day training curriculum, as a spiral-bound book that stays flat on the range or as a PDF. The Dominus Golf towel rounds out the bag.',
  },
  /* "Apparel", not "Gear". These two pages are apparel-only on purpose (see the
     comment on productsInShopCategory), and a visitor who arrives on "men's
     golf gear" expecting trainers and finds three t-shirts bounces — which is
     itself a ranking signal. */
  'mens-gear': {
    label: "Men's Gear",
    seoTitle: "Men's Golf Apparel",
    description:
      "Men's golf t-shirts and apparel from Dominus Golf. Premium cotton and moisture-wicking triblend in icon, wordmark and performance cuts.",
    intro:
      "Men's Dominus Golf t-shirts in three designs: the minimalist Icon tee, the Wordmark tee with arched lettering and the D logo, and the Performance tee. All three are Next Level 6010 men's triblend crews with an athletic fit, in sizes S to XXL. Looking for training gear? The Tour Pure golf training systems are in Training Systems.",
  },
  'womens-gear': {
    label: "Women's Gear",
    seoTitle: "Women's Golf Apparel",
    description:
      "Women's golf t-shirts and apparel from Dominus Golf. Premium cotton and moisture-wicking triblend in icon and performance cuts.",
    intro:
      "Women's Dominus Golf t-shirts: the Icon tee in black or white, and the Performance tee in black. All are Next Level 6010 women's triblend crews with an athletic fit, in sizes S to XXL. The women's Tour Pure golf training system is in Training Systems.",
  },
} satisfies Record<string, { label: string; seoTitle: string; description: string; intro?: string }>;

export type StaticPath = keyof typeof PAGE_SEO;

// ── Sitemap lastmod ────────────────────────────────────────────────────────

/**
 * The source file whose history stands for each indexed page's content, used by
 * the sitemap plugin to date that URL from git rather than stamping every entry
 * with the build date.
 *
 * Only indexed routes appear — `noindex` pages are never listed in the sitemap.
 *
 * Deliberately the page component and the product data, *not* this file. Titles
 * and descriptions live here, so including it would move all 36 dates together
 * on any copy edit, which is the uniform-timestamp problem being fixed. What a
 * reader would call the page's content is in the component.
 */
const PAGE_SOURCE: Partial<Record<StaticPath, string>> = {
  '/': 'src/pages/HomePage.tsx',
  '/about': 'src/pages/AboutPage.tsx',
  '/about/team': 'src/pages/TeamPage.tsx',
  '/about/contact': 'src/pages/ContactPage.tsx',
  '/about/careers': 'src/pages/CareersPage.tsx',
  '/about/sustainability': 'src/pages/SustainabilityPage.tsx',
  '/beginners': 'src/pages/BeginnersPage.tsx',
  '/tour-pure-guide': 'src/pages/TourPureGuidePage.tsx',
  '/tour-pure-readings': 'src/pages/TourPureReadingsPage.tsx',
  '/competing': 'src/pages/CompetingPage.tsx',
  '/feel-right-band-guide': 'src/pages/FeelRightBandGuidePage.tsx',
  '/tour-pure-vs-orange-whip': 'src/pages/TourPureVsOrangeWhipPage.tsx',
  '/blog': 'src/pages/BlogPage.tsx',
  '/waitlist': 'src/pages/WaitlistPage.tsx',
  '/mycoach': 'src/pages/MyCoachPage.tsx',
  // '/truimpact': 'src/pages/TruImpactPage.tsx',  // unpublished - TruImpact hidden until 1 Jan 2027
  // '/dominus-her': 'src/pages/DominusHerPage.tsx',  // unpublished, see above
  // '/grant': 'src/pages/GrantPage.tsx',  // unpublished, see above
  // '/pros': 'src/pages/ProDirectoryPage.tsx',
  // '/leroy-bates': 'src/pages/LeroyBatesPage.tsx',
  // '/gabe-salvanera': 'src/pages/GabeSalvaneraPage.tsx',
  '/affiliates': 'src/pages/AffiliatesPage.tsx',
  '/shipping-policy': 'src/pages/ShippingPolicyPage.tsx',
  '/terms': 'src/pages/TermsPage.tsx',
  '/privacy-policy': 'src/pages/PrivacyPolicyPage.tsx',
  '/safety-disclaimer': 'src/pages/SafetyDisclaimerPage.tsx',
  '/faq': 'src/data/faqs.ts',
};

/** Catalog files, in the order products.ts concatenates them. */
const PRODUCT_SOURCES = [
  { file: 'src/data/products/trainingSystems.ts', ids: new Set(trainingSystems.map((p) => p.id)) },
  { file: 'src/data/products/accessories.ts', ids: new Set(accessories.map((p) => p.id)) },
  { file: 'src/data/products/apparel.ts', ids: new Set(apparel.map((p) => p.id)) },
];

/**
 * Files that decide a URL's content, for `lastmod`. An empty list means "no
 * better answer than the build date" — the sitemap plugin falls back for those.
 *
 * A product page is dated by its catalog entry: price, copy and stock all live
 * there, and ProductPage.tsx is a shared template whose every edit would
 * otherwise re-date all 13 products at once.
 */
export function routeSourceFiles(routePath: string): string[] {
  const page = PAGE_SOURCE[routePath as StaticPath];
  if (page) return [page];

  if (routePath.startsWith('/product/')) {
    const id = routePath.slice('/product/'.length);
    const source = PRODUCT_SOURCES.find((entry) => entry.ids.has(id));
    return source ? [source.file] : [];
  }

  // A category listing changes when the catalog it lists changes.
  if (routePath.startsWith('/shop/')) {
    return [...PRODUCT_SOURCES.map((entry) => entry.file), 'src/data/categories.ts'];
  }

  return [];
}

/** Build a route `head()` for a static path from the table above. */
/**
 * Build a static route's head.
 *
 * Shared by `pageHead()` (the router, at runtime) and `prerenderRoutes()` (the
 * build). They MUST agree: if only one of them added the breadcrumb, the
 * prerendered HTML and the hydrated DOM would carry different structured data.
 */
function staticHead(path: StaticPath) {
  const { breadcrumb, jsonLd, ...rest } = PAGE_SEO[path] as PageSeo;
  return seo({
    path,
    ...rest,
    jsonLd: [
      ...(jsonLd ?? []),
      ...(breadcrumb
        ? [breadcrumbJsonLd([{ name: 'Home', path: '/' }, ...breadcrumb])]
        : []),
    ],
  });
}

export function pageHead(path: StaticPath) {
  return () => staticHead(path);
}

// ── Dynamic routes ─────────────────────────────────────────────────────────
// These take the route param rather than a router context, so the prerender
// plugin can call them with a plain string.

type ShopCategoryMeta = { label: string; seoTitle: string; description: string; intro?: string };

/**
 * A category's naming, or undefined for an unknown slug.
 *
 * Exported so ShopPage renders its heading, sidebar and breadcrumb from this
 * table rather than keeping a second copy that drifts out of step with it.
 */
export function shopCategoryMeta(category: string): ShopCategoryMeta | undefined {
  return (SHOP_CATEGORIES as Record<string, ShopCategoryMeta>)[category];
}

/** Head for `/shop/$category`. Unknown categories get generic but valid meta. */
export function shopCategoryHead(category: string) {
  const meta = shopCategoryMeta(category);

  // The same resolver the page renders from, so the ItemList and the grid
  // cannot disagree about what this category contains.
  const listed = productsInShopCategory(category);

  return seo({
    path: `/shop/${category}`,
    // seoTitle for the title tag — it carries the search term. The breadcrumb
    // below keeps the short `label`, matching the one drawn on the page.
    title: meta?.seoTitle ?? meta?.label ?? 'Shop',
    description:
      meta?.description ?? 'Browse golf training systems, apparel, and accessories.',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: meta?.label ?? 'Shop', path: `/shop/${category}` },
      ]),
      // Omitted rather than emitted empty: an ItemList with no items describes
      // the page as a collection of nothing, which is worse than staying quiet.
      ...(listed.length
        ? [
            itemListJsonLd(
              listed.map((p) => ({ name: p.name, path: `/product/${p.id}` })),
            ),
          ]
        : []),
    ],
  });
}

/** Head for `/product/$id`, including Product and BreadcrumbList JSON-LD. */
export function productHead(id: string) {
  const product = products.find((p) => p.id === id);

  // An unknown id renders the not-found path — give it a title but keep it out
  // of the index rather than emitting Product schema for nothing.
  if (!product) {
    return seo({
      path: `/product/${id}`,
      title: 'Product Not Found',
      description: 'This product could not be found.',
      noindex: true,
    });
  }

  return seo({
    path: `/product/${product.id}`,
    // `seoTitle` where it exists, because `name` is a product name rather than
    // a search term — "Tour Pure Men" is only typed by someone who already
    // knows the brand. `name` still runs the cart, the Square line item and the
    // Merchant feed; see the field's note in data/types.ts.
    title: product.seoTitle ?? product.name,
    // A written description where there is one. The fallback clips the opening
    // paragraph, which is real copy but not written to be a search snippet —
    // it left the flagship product advertising itself as "Most golfers spend
    // hundreds on new equipment hoping something changes."
    description: product.seoDescription ?? clamp(product.description.split('\n\n')[0]),
    // JPEG twin, not the .webp catalog image — see SITE.ogImage.
    image: `/images/og/${product.id}.jpg`,
    type: 'product',
    jsonLd: [
      // Absent from the snapshot means nobody has reviewed it — productJsonLd
      // then omits aggregateRating rather than inventing one.
      productJsonLd(product, REVIEW_SUMMARIES[product.id]),
      // The middle step is the product's own category, which is what the
      // breadcrumb drawn on ProductPage links to. It used to be a fixed
      // "Shop" -> /shop/all, so all 17 products described a trail the page
      // did not show. The name is the category's `label`, the same string
      // that category page's own BreadcrumbList uses.
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        {
          name: shopCategoryMeta(product.category)?.label ?? 'Shop',
          path: `/shop/${product.category}`,
        },
        { name: product.name, path: `/product/${product.id}` },
      ]),
    ],
  });
}

/**
 * Head for the static `404.html` shell.
 *
 * This is NOT a route. It is the file Cloudflare serves, with a real 404 status,
 * for any URL that has no prerendered file — see the fallback Worker in
 * `worker/index.ts`.
 *
 * Until this existed, `not_found_handling = "single-page-application"` served
 * `dist/index.html` for every unknown URL: a byte-identical copy of the home
 * page, with a `200` status and a canonical pointing at `/`. Google reported
 * those as **Soft 404** — it asked for a page, got `200 OK`, and found the home
 * page. Verified 16 Sep 2026: `curl /no-such-page-xyz` returned the home page's
 * exact md5.
 *
 * Two things here are deliberate:
 *
 * - **`noindex`**, so that even if this shell is served somewhere unexpected it
 *   can never enter the index.
 * - **No canonical.** `seo()` would otherwise emit one pointing at this page's
 *   own URL. A canonical on an error page tells Google the URL is a real,
 *   indexable destination, which is the opposite of what a 404 means.
 */
export function notFoundHead() {
  return seo({
    path: '/404',
    title: 'Page Not Found',
    description: 'This page could not be found. Browse Dominus Golf training systems, apparel, and accessories.',
    noindex: true,
    canonical: false,
  });
}

/**
 * Every URL the prerender plugin should emit static HTML for: the static table,
 * one page per shop category, and one per product.
 *
 * Deliberately includes the `noindex` pages. They cost a couple of KB each and
 * baking their `robots` tag into the HTML means a crawler sees it without having
 * to run JavaScript — which is the whole point of prerendering.
 */
export function prerenderRoutes(): Array<{ path: string; head: ReturnType<typeof seo> }> {
  const routes: Array<{ path: string; head: ReturnType<typeof seo> }> = [];

  for (const path of Object.keys(PAGE_SEO)) {
    routes.push({ path, head: staticHead(path as StaticPath) });
  }
  for (const category of Object.keys(SHOP_CATEGORIES)) {
    routes.push({ path: `/shop/${category}`, head: shopCategoryHead(category) });
  }
  for (const product of products) {
    routes.push({ path: `/product/${product.id}`, head: productHead(product.id) });
  }
  // Posts published as of this build (scripts/fetch-blog-posts.mjs).
  for (const post of snapshotPosts) {
    routes.push({ path: `/blog/${post.slug}`, head: blogPostHead(post.slug) });
  }

  /* Sitewide JSON-LD, which the root route emits at runtime in App.tsx.
     The prerenderer only walks the routes above, so until this was added the
     static HTML carried no Organization or WebSite schema at all - a crawler
     that does not run JavaScript never saw either, which defeats the point of
     prerendering. Applied to every page rather than just the home page because
     the root route is an ancestor of every match, so this is what the hydrated
     DOM contains too. */
  const sitewide = [organizationJsonLd(), websiteJsonLd()].map((block) => ({
    'script:ld+json': block,
  }));
  for (const route of routes) {
    route.head.meta.push(...sitewide);
  }

  return routes;
}

// ── Blog ───────────────────────────────────────────────────────────────────

/**
 * Head for `/blog/$slug`, from the build snapshot.
 *
 * A post published since the last deploy is not in the snapshot yet. It still
 * gets a valid, indexable head with its own canonical (not the 404 head): the
 * page renders it live, and the next deploy bakes in its real title. A slug that
 * really does not exist renders NotFoundPage, as any unknown URL does.
 */
export function blogPostHead(slug: string) {
  const post = snapshotPostBySlug(slug);
  const path = `/blog/${slug}`;
  if (!post) {
    return seo({
      path,
      title: 'Blog',
      description: SITE_BLOG_DESCRIPTION,
      type: 'article',
    });
  }
  return seo({
    path,
    title: post.title,
    description: post.excerpt || SITE_BLOG_DESCRIPTION,
    image: post.cover_image ?? undefined,
    type: 'article',
    jsonLd: [
      articleJsonLd({
        title: post.title,
        description: post.excerpt || post.title,
        path,
        published: post.published_at ?? post.updated_at,
        updated: post.updated_at,
        image: post.cover_image ?? undefined,
      }),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path },
      ]),
    ],
  });
}

const SITE_BLOG_DESCRIPTION =
  'Golf swing drills, swing path basics and practice plans from the Dominus Golf team.';
