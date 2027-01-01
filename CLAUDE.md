# CLAUDE.md

Project context for Claude Code. This file is read automatically at the start of a session.

## Project

**Dominus Golf** — a premium golf equipment e-commerce site (storefront, product pages,
a development-grant application flow, and email/Google auth).

Originally scaffolded on the **Blink AI** platform. It is being migrated OFF Blink.
See [Blink Migration](#blink-migration) below — **do not break the running app during migration.**

## Tech stack

- **Frontend:** React + TypeScript, built with **Vite 7**
- **Routing:** `@tanstack/react-router` — routes are declared in `src/App.tsx`
- **Styling:** Tailwind CSS 3 (config in `tailwind.config.cjs`), shadcn/ui components
- **State:** React context (`src/store/cartStore.tsx`), `@tanstack/react-query`
- **3D/animation:** `@react-three/fiber` + `drei`, `framer-motion`
- **Backend:** Hono app in `backend/index.ts` (Square checkout + grant email)
- **Payments:** Square (production + sandbox)
- **Reviews:** customer product reviews live in Supabase (`product_reviews`, RLS: public
  read, author-only write). Schema in `supabase/migrations/` — run it in the SQL Editor.
  The client degrades to read-only if the table is absent, so a missing migration is
  silent rather than an error. Ratings are also snapshotted into the tracked file
  `src/data/reviewSummaries.generated.ts` at build time, to emit `aggregateRating`
  in Product JSON-LD — never write that file by hand, and never emit a rating for a
  product with no real reviews.
  **Review reads are cached** (10 Oct 2026): the browser reads
  `/api/reviews/*` on the site Worker (edge cache, 60 s), falling back to
  Supabase directly on any failure; React Query then holds them 2-5 min.
  Star ratings come from the `product_review_summaries` view (migration 0011),
  one row per product. Nothing purges the edge cache on a write, so the
  writer's browser skips it for 2 min after saving (`src/lib/reviews.ts`).
  The edge route needs `SUPABASE_URL` and `SUPABASE_ANON_KEY` as **secrets**
  on the `tit` Worker; without them it 503s and the client reads Supabase.
- **Hosting:** two Cloudflare Workers — `dominus-golf-backend` (the API,
  `wrangler.backend.toml`) and `tit` (the site, `wrangler.toml`). `tit` serves
  prerendered static assets; its only script is `worker/index.ts`, a fallback
  that runs *just* on an asset miss (see Structure below).
  There is **no** Cloudflare Pages project; the Git connection is Workers Builds.
- **SEO:** the build renders one static HTML file per route — **head and body**,
  via `scripts/prerender.mjs` — so a crawler that does not run JavaScript gets
  the real page, not an empty shell. **`docs/SEO.md` is the runbook — read it
  before any SEO work**; also `docs/HANDOFF.md` §2b.
  `main.tsx` uses **`createRoot`**, so React replaces that markup rather than
  hydrating it. Crawlers still get the real page (the HTML is correct before
  any JS runs); the cost is a second paint, which held mobile LCP at ~5.4s.
  `hydrateRoot` was tried and reverted on 17 Sep 2026 - it conflicts with the
  way head tags are split between `<head>` and the body. **Read the header of
  `scripts/prerender.mjs` before touching `main.tsx`**; the conflict and the
  fix (a move to streaming SSR) are written up there and in `docs/SEO.md` §3e.
  As of 17 Sep 2026 Search Console, Bing Webmaster Tools, Merchant Center and
  GA4 are all connected and every dashboard fix in §2 is done. An external
  audit put the site at **Grade A (92)** — mobile Performance 80, SEO 100,
  Best Practices 100, Accessibility 96.
  **A full audit on 1 Oct 2026 scored it 72** (it weighs content, trust and
  search intent, where the site is weak) and found on-page defects the
  17 Sep "everything left is off-page" verdict had missed. They are fixed
  in `bf9d2ae` and written up in **`docs/SEO.md` §3g**, along with what is
  still open: stale off-site brand profiles and two X accounts, guides that
  are the wrong page type for their queries, backlinks, reviews (still 4),
  and the §3f title/H1 copy. Two rules came out of it, because each was a
  real bug:
  - **Content a crawler must read cannot be conditionally mounted.** Google
    does not click. Render closed accordions/tabs with `hidden` (see
    `ProductAccordion.tsx`), and put links in the footer, not only in a menu
    that mounts on open (see the comment in `Footer.tsx`).
  - **No `initial={{ opacity: 0 }}` on above-the-fold motion.** The
    prerenderer bakes it in as `style="opacity:0"`, so the server-rendered
    hero is invisible until the bundle runs. Below the fold is fine.
- **Analytics:** GA4 is live (measurement ID is in the Cloudflare build
  variables and in local `.env.production`, not in any tracked file — it is not
  a secret, but the rule below is "no env values in the repo").
  `src/lib/analytics.ts` already
  wires page_view, view_item, add_to_cart, begin_checkout, purchase and sign_up
  for both GA4 and Meta Pixel; the Meta Pixel is deliberately unset. The ID is a
  **build** variable in Cloudflare (Workers Builds) *and* in local
  `.env.production` — Vite inlines `import.meta.env.*` at build time, so a
  runtime binding would never be read, and a local `npm run deploy:site` never
  sees the Cloudflare one.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server → http://localhost:3000 (strict port)
npm run build      # TWO Vite passes + a script, in this order:
                   #   1. vite build                     -> dist/
                   #   2. vite build --ssr entry-ssr.tsx -> .ssr-build/ (gitignored)
                   #   3. node scripts/prerender.mjs     -> renders each route's
                   #      HEAD AND BODY into dist/**/index.html, + 404.html
                   # 52 routes. Pass 2/3 exist because crawlers were being served
                   # an empty <div id="root">; see docs/SEO.md §3b.
npm run preview    # preview the production build — see the caveat below

npm run dev:backend     # backend Worker locally on 127.0.0.1:8787 (reads .dev.vars)
npm run deploy:backend  # deploy the API by hand; not needed, a push to main does it
npm run deploy:site     # deploy the site (wrangler.toml, runs the build first)

# Linting / checks
npm run lint       # types + js + css, in that order
npm run lint:types # tsc --noEmit
npm run lint:js    # eslint (flat config in eslint.config.js)
npm run lint:css   # stylelint --fix

# Assets
npm run og:images  # regenerate social share images after adding/changing a product
npm run images:responsive # 640/1080px copies for srcset, after adding or replacing
                    # anything in public/images; commit the copies + generated module
npm run seo:indexnow -- /product/x  # AFTER a deploy is live: ping Bing & co. about
                    # changed pages (no args = whole sitemap, first run only)
npm run seo:reviews # refresh the real review ratings used for star ratings in Google
                    # (runs automatically as part of `npm run build`)
npm run seo:dates   # refresh sitemap <lastmod> after editing page/product content,
                    # then COMMIT the result. Deliberately not part of the build:
                    # the Cloudflare build only has a shallow clone, where git
                    # reports every file as changed in the tip commit.

# Load testing (k6, `brew install k6`) - LOCAL ONLY, see loadtest/run.sh
npm run loadtest                 # 20 -> 50 -> 100 shoppers, ~13 min, report in loadtest/results/
PROFILE=stress npm run loadtest  # up to 800. Square/Supabase/Resend are mocked (loadtest/mock-backend.ts)
                    # Never run plain `wrangler dev` / `dev:backend` under load: they read the
                    # root .dev.vars (production keys). On an M5 Mac (11 Oct 2026) 100 shoppers
                    # gave p95 13 ms; ~200 crashed wrangler dev's proxy - a local-tool limit.
                    # EVERY service is on a FREE plan, so the report's "Free plan budget" is
                    # the real answer: Resend's 100 emails/day runs out first (~1,500
                    # visits/day at 3% signup + 2% orders), Workers' 100k/day at ~37,000.
                    # The mock Resend enforces 100/day, so long runs show signups refused.
```

Lint state (17 Sep 2026): `lint:types` is clean, and `lint:js` is down to **2**
pre-existing warnings, both `cancelUrl` unused vars in `backend/index.ts`.
Warnings do not fail the run. If a run reports more than 2, they are yours.

Careful with `lint:css`: it runs with `--fix`, so it rewrites source. Several
stylelint rules are disabled in `stylelint.config.js` specifically because their
autofix caused regressions — most seriously, deleting `-webkit-appearance: none`
from the range slider, which breaks it in Safari. Read the comments there before
re-enabling anything.

## Structure

```
index.html            App entry (loads /src/main.tsx). Keep the seo:start/seo:end
                      markers — the prerenderer replaces that region per route.
wrangler.toml         Frontend Worker. Read automatically by Workers Builds on
                      every push, so a push deploys the site.
src/entry-ssr.tsx     Build-time server renderer, never shipped to the browser.
                      Compiled by pass 2 of the build and imported by
                      scripts/prerender.mjs.
scripts/prerender.mjs Writes the 52 rendered route files into dist/. Read its
                      header before touching the build or main.tsx.
worker/index.ts       Fallback handler for the site Worker. Static assets match
                      FIRST and are served without invoking it, so every real
                      page still has no JS in its request path - it runs only
                      when nothing matched, and returns a real 404 (or the SPA
                      shell for /account/*). Added because an unmatched URL used
                      to serve the home page with a 200, which Google reported
                      as Soft 404. Also serves the cached /api/reviews/* reads
                      (no /api path is a file, so they are misses too).
wrangler.backend.toml Backend Worker. Nothing reads it implicitly — pass -c.
backend/index.ts      Hono API: /api/square/checkout, /api/grant/checkout, /api/grant/complete
src/
  main.tsx            React bootstrap
  App.tsx             Router + all route definitions
  pages/              One component per route (HomePage, ShopPage, ProductPage, GrantPage, …)
  components/         Shared UI (home/, layout/, cart/, ui/ = shadcn)
  data/               Static product/category/pro data (product image URLs live here)
  store/              Cart context
  hooks/              e.g. useAuth
  lib/, features/, layouts/, assets/
```

## Conventions

- **The site is dark everywhere (3 Dec 2026).** `<html class="dark">`, and the
  near-black palette lives in `:root` in `src/index.css`. Use the tokens
  (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`), not
  `bg-white`/`text-black`. `primary` is now OFF-WHITE (it is the button colour),
  so a full-width dark band (announcement bar, footer, page headers) adds
  `band-dark`, which points primary back to black inside it. Product photos
  keep **white tiles** on purpose; icons drawn over a tile use `text-neutral-900`.
- Components are named exports in PascalCase files (e.g. `export function ShopPage()`).
- Path alias `@/` → `src/` (configured in `vite.config.ts` and `tsconfig.json`).
- Product/category/pro images are currently remote URLs stored in `src/data/*.ts`.
- **`product.name` is canonical; `product.seoTitle` is for search.** `name` runs
  the cart and the Square checkout line item, so changing it alters real
  receipts. `seoTitle` / `seoDescription` drive the `<title>`, the on-page
  `<h1>` and (since 1 Oct 2026) the Merchant feed's `g:title`, so editing a
  `seoTitle` sends that feed entry back through Google review for a few days.
  Rename for search there, not in `name`. `SHOP_CATEGORIES` has the same
  `label` (short: sidebar, breadcrumb) / `seoTitle` (search: title, h1) split.
- **Category naming lives only in `SHOP_CATEGORIES`** in `src/lib/pageSeo.ts`.
  `ShopPage.tsx` used to keep a second table and the two silently drifted apart.
  Derive from that one, the way `productsInShopCategory()` is the one resolver
  for what a category *contains*.
- Keep the dev server running while making changes; verify http://localhost:3000 still
  responds after edits to `index.html`, routing, or the entry point.

### Dominus HER (`/dominus-her`) — UNPUBLISHED

⚠️ **Withdrawn from the live site on 2026-08-31 pending legal review.** The page
component is untouched; what came out is the route in `src/App.tsx`, the
`PAGE_SEO` entry in `src/lib/pageSeo.ts` (which is what removes it from
`sitemap.xml` and from the prerendered HTML), and the nav/footer links. The URL
302s to `/shop/womens-gear` via `public/_redirects`. Everything is commented
rather than deleted and marked "unpublished pending legal review" — grep that
phrase to restore it. The women's **products** were not touched: they stay in
the shop, in `/shop/womens-gear`, and in the Merchant Center feed.

The description below is of the page as built, for when it goes back up.

The women's golf and leadership initiative page, and the home of the women's
range. The product grid comes from `womensProducts` in `src/data/products.ts`,
which reads the new `audience: 'men' | 'women' | 'junior'` field on `Product`
— so a new women's item shows up there with no edit to the page. `audience` is
also what `/shop/mens-gear` and `/shop/womens-gear` now resolve from; those two
stay apparel-only on purpose (see the comment on `productsInShopCategory`).

Two things on the page are placeholders, both commented at their use site:
there is no Founding 500 application form and no partnership deck, so those
CTAs open a prefilled email; and there is no photograph of a woman golfer in
`public/images`, so the hero is typographic until `HERO_IMAGE` is set.

The top nav fits six items at 1024px and clips rather than wraps, so adding
Dominus HER meant taking Affiliates off the top bar — it is still under
Company > Get Involved, in the footer, and in the announcement rotation.
While Dominus HER is unpublished, Affiliates has that slot back; restoring the
page means dropping it from the top bar again.

### Development Grant (`/grant`) — UNPUBLISHED

⚠️ **Hidden from customers on 2026-09-02.** Hidden, not removed: `GrantPage.tsx`
is untouched, and what came out is the route in `src/App.tsx`, the `PAGE_SEO`
entry in `src/lib/pageSeo.ts` (which removes it from `sitemap.xml` and the
prerendered HTML), the nav/footer links, and the announcement-bar item (which
advertised a deadline that had already passed). The URL 301s (since 12 Dec 2026) to `/` via
`public/_redirects`. Grep "unpublished - hidden from customers" to restore it.

Three things deliberately stayed:

- **`/grant/success` is still routed and still prerendered.** It is the return
  URL Square sends a payer to, and it is what calls `/api/grant/complete` to
  store the application and send the confirmation email. Unrouting it would
  drop an in-flight application. It is `noindex` and unreachable except by
  paying, so it is not customer-visible. Its "Back to Grant" button now says
  "Contact Support" and points at `/about/contact` — the old link no longer
  resolves, and it was a dead end for exactly the person who needs help.
- **`/api/grant/checkout` and `/api/grant/complete` are still live** on the
  backend Worker. The page was the only way in, so no new application can
  start; closing the endpoints would instead break a payment already in flight.
- **Applications already stored in `grant_applications` are untouched.**

### Practice With Pros (`/pros`, `/leroy-bates`, `/gabe-salvanera`) — UNPUBLISHED

⚠️ **Hidden on 2026-12-10: not offered right now** (Jay). Same pattern as the
grant: the page components are untouched; the routes in `src/App.tsx`, the
`PAGE_SEO` / `PAGE_SOURCE` entries in `src/lib/pageSeo.ts` (sitemap +
prerender), and the nav/footer links are commented out. All three URLs 301 (since 12 Dec 2026) to
`/shop/training-system` via `public/_redirects`. Grep "not offering Practice
With Pros" to restore. Links to `/pros` inside the hidden pages use `href()`
so they still type-check while the route is gone.

### Email list and review requests (added 28 Sep 2026, LIVE and verified 29 Sep)

- **Email list:** signups post to `/api/subscribe` (`backend/subscribers.ts`)
  from four places: the footer form, a desktop-only auto popup (desktop-only on
  purpose: Google's mobile interstitial penalty), the first announcement-bar
  item, and the bottom-left "10% OFF" button (`EmailOfferTab`). The last two open
  the same dialog on tap, on any device, which is how phones see the offer. All
  of it hides once a browser has joined, so **test in a private tab**.
- **Codes:** one single-use `WELCOME-XXXXXX` 10% code per subscriber, marked used
  by the Square webhook on a completed payment. **A code works only for the
  account whose confirmed email it was sent to:** the frontend sends the Supabase
  access token, and `verifiedShopper()` in `backend/email.ts` asks Supabase who
  it is. Never decide identity from the `userId` in a request body; the browser
  sets it.
  The order confirmation lists items at full price plus a "Discount (code)"
  row from `net_amounts.discount_money`: Square folds an ORDER-scope discount
  into each line's `total_money`, so lines use `gross_sales_money`.
- **Review requests:** `backend/reviewRequests.ts`, daily cron at 16:00 UTC
  (`wrangler.backend.toml`). **Enabled** (`REVIEW_REQUESTS_ENABLED` secret =
  `"true"`). The past-order backfill has been sent. Preview:
  `GET /api/admin/review-requests` with `Authorization: Bearer <ADMIN_TOKEN>`;
  `POST …/run` sends what is due now. Testers' addresses go in the
  `REVIEW_REQUEST_EXCLUDE` secret.
- **Guest checkout (12 Dec 2026):** checkout and Buy Now no longer require an
  account. `ensureCheckoutAuth()` (`hooks/useRequireAuth.ts`) lets anyone through
  to Square unless a welcome code is stored; then the prompt says "Sign in to use
  your 10% code" and offers "Check Out as a Guest", which drops the code. Added
  after a user test where the sign-in wall lost a buyer. Writing a review still
  needs an account.
- **Cart and wishlist** record which account they belong to (`basketStorage.ts`).
  Only a signed-out guest's lists are merged into an account on sign-in, never
  another account's.
- Tables/columns: `supabase/migrations/0008_review_requests_and_subscribers.sql` (run).
- **Not done:** Meta Pixel ID (deferred), GoAffPro token (deferred).
- **Privacy policy** is at `/privacy-policy` (`src/pages/PrivacyPolicyPage.tsx`),
  and every statement in it is traced to what the code does. Change it whenever a
  feature changes what is collected or who receives it (for example, turning on
  the Pixel is already covered, but a new vendor is not).

### Products, pre-orders, the free PDF and Square (30 Sep 2026)

- **Pre-orders:** `preorder: true` on a product (types.ts). The page shows a
  pre-order notice and "Pre-Order" buttons, the Product schema says PreOrder, the
  confirmation email adds a line, and **the Merchant feed leaves it out**
  (Google requires a fixed `availability_date` for preorder). `shipsIn` adds a
  lead time to the page and the email; without it they say "as soon as stock
  arrives". Currently (Jay, 30 Sep 2026):
  - `laser-path-trainer` ($19.99) and `tour-pure-pro-path-bundle-men` ($69.99,
    $79.98 if bought separately): **not pre-orders** (Jay, 24 Dec 2026). Lasers are
    not on hand; they are bought in per order, about 3 days, so both carry only
    `shipsIn: '5-7 business days'`. That keeps them out of the Merchant feed. When
    lasers are on the shelf, remove `shipsIn` from both.
  - `tour-pure-pro-path-bundle-women` ($59.99, $69.98 if bought separately; Women's Tour Pure is
    $49.99 since 20 Dec 2026 - women's products are priced below men's) and `-jr` ($49.99, $59.98 if bought separately):
    **on the restock waitlist, not pre-order** (Jay, 12 Dec 2026): both
    trainers are out of stock, so `inStock: false` and the product page shows
    "Join the Restock Waitlist" (`waitlistModel()` maps them to `women`/`jr`).
    When stock lands, set `inStock: true` on the trainer and its bundle.
    The Jr bundle image uses the other bundles' layout with the Tour Pure Jr
    product photo on top, since there is no cutout of the Jr trainer.
- **Tour Pure Men has no "was" price** (Jay, 24 Dec 2026): no record of it selling
  at the old $79.99. Do not add `compareAtPrice` without a real former price.
- **There is no bundle system:** a bundle is an ordinary catalogue product.
  Bundles sit in `training-system` on purpose, so the free-PDF rule covers them.
- **Free PDF with every trainer:** `backend/digitalGoods.ts` adds the Ultimate
  Guide download to any order containing a `training-system` product. The email
  box says "Your Free Guide"; a bought PDF keeps "Your Download".
- **`product.id.startsWith('tour-pure')` renders TourPureOverview** (ProductPage)
  and lists the product on the Tour Pure guide, so the laser is deliberately
  `laser-path-trainer`.
- **Square item library** (16 items) mirrors the catalogue, with the same photos
  as the site. Website checkout does NOT use Square catalog ids (it sends ad-hoc
  priced line items), so the library matters only for POS, stock and reports.
  Add new products there too. **A catalog batch-upsert clears any field you
  leave out** - it once wiped every description; history is readable with
  `catalog_version`.

### Blog (`/blog`, added 9 Dec 2026)

- **Posts are written on the site** at `/account/blog` and stored in Supabase
  `blog_posts` (`supabase/migrations/0012_blog.sql`). Only emails in
  `blog_editors` can write (RLS + `is_blog_editor()`); add one in the SQL
  Editor: `insert into public.blog_editors (email) values ('name@example.com');`.
  Images go to the public `blog-images` storage bucket.
- **Pages read live**, so a published post shows at once. The build also
  snapshots published posts into `src/data/blogPosts.generated.ts`
  (`npm run blog:posts`, part of `npm run build`) to prerender each post and
  list it in `sitemap.xml`. Never edit that file by hand.
- A post published since the last deploy has no prerendered file: the worker
  serves `/blog/*` misses the `/blog` shell (`SPA_FALLBACK_PREFIXES`) and the
  page loads it live. Crawlers get its full HTML after the next deploy.
- Post bodies are a small Markdown subset rendered as React elements
  (`components/blog/Markdown.tsx`), never as injected HTML.
- **The writers are AI agents.** They post through the backend API in
  `backend/blog.ts` (`GET/POST /api/blog/posts`, `PATCH /api/blog/posts/:slug`,
  `POST /api/blog/images`), authenticated with the `BLOG_API_KEY` secret on
  `dominus-golf-backend`. **`docs/BLOG-API.md` is the agents' instructions** -
  endpoints, formatting and content rules; keep it in step with the code.
  Agent posts are **drafts** that a person publishes at `/account/blog`, unless
  the `BLOG_API_AUTO_PUBLISH` secret is `"true"`. External images are copied
  into the `blog-images` bucket, so posts never hotlink. The backend deploys
  on its own build, also triggered by a push to `main`.

### Coming-soon pages (`/mycoach`, `/truimpact`, added 10 Dec 2026)

⚠️ **TruImpact is hidden until its reveal, no date set** (Jay, 25 Dec 2026).
The 1 Jan 2027 date was taken off on 28 Dec: there are issues, so do not put a date on it.
Hidden, not removed: grep "unpublished - TruImpact hidden until its reveal"
to restore the route, SEO entries, menu/footer links and the two homepage bands,
delete the `/truimpact` and photo 302s in `public/_redirects`, and put TruImpact
back in the waitlist line of the privacy policy. `beta_signups` is untouched.
Until then the homepage shows `ComingSoonBand` in their place. It has said "TruImpact Is
Coming." since 26 Dec 2026 (Jay), so the name is public but the page and product are not;
take it out when TruImpact goes back.

- Beta / early-access sign-ups for MyCoach / MyCaddie (the app in the
  `Dominus-Golf-Performance-Hub` repo) and TruImpact (prototype, provisional
  patent). Both use `components/ComingSoonLayout.tsx`; the email form is
  `components/BetaSignup.tsx`.
- Emails go to Supabase `beta_signups` (`supabase/migrations/0013_beta_signups.sql`),
  insert-only for the public key. Read the list in the Table Editor. Until the
  migration is run, the form says sign-ups are not open yet.
- **New MyCoach sign-ups are emailed to Jay** (`jaymoore@dominusgolf.com`) every 30 minutes by `backend/betaAlerts.ts`
  (cron in `wrangler.backend.toml`, `alerted_at` column from migration 0015). He sends the tester codes himself.
- `/mycoach` links to the live beta app (Hercules) for people who already have a tester
  code (31 Dec 2026). The app itself asks for the code and caps the spots; never print
  the code on the site.
- Copy deliberately has no price, launch date or performance claim. Add them
  only once they are final. Linked from the Training Systems menu
  ("Coming Soon" column) and the footer's Training Systems group.

### Restock waitlist (`/waitlist`, added 10 Dec 2026)

- "Tell me when Tour Pure is back" sign-ups, one list per model, in the same
  `beta_signups` table (product = `tour-pure-men` / `-women` / `-jr`; migration
  `0014_restock_waitlist.sql` widens the check constraint). Counts per model are
  the demand numbers for the next manufacturing order:
  `select product, count(*) from public.beta_signups group by product;`
- `?model=women|jr` shows only that model's waitlist (Jay, 24 Dec 2026: never both
  from a card); plain `/waitlist` asks which. An out-of-stock Tour Pure product page
  shows a "Join the Restock Waitlist" button that links there
  (`ProductInfo.tsx`, `waitlistModel()`). Also in the footer.
- No email is sent on sign-up; Jay emails the list when stock lands.
- Men's is off the model picker while it is in stock (10 Dec 2026); the line to
  restore is commented at the top of `WaitlistPage.tsx`.

### Homepage rebuild + `/tour-pure-readings` (22 Dec 2026)

- The homepage was rebuilt from Jay's approved design: `src/components/home/v2/HomeSections.tsx`
  (section order in `HomePage.tsx`). The old sections in `home/new/` are kept, unused.
  Rules from the review are in that file's header: one calm heading size, no all-caps,
  heading above picture, a button every second section, no prices, no claims, no photos
  showing another company's brand name.
- **Keep the site quiet** (Jay, 25 Dec 2026, a founding principle): few words, let the pictures
  work. On the homepage: one short line per section, no paragraphs, details on the linked page.
  Golfer cards are a name and an arrow, no description, with one "Click on your card." line above,
  never a button per card. Adding something means cutting something. The homepage was trimmed by
  about a third that day; do not let it grow back.
- **Do not explain the white mark in the center of Tour Pure** (Jay, 26 Dec 2026). "The hidden clue" was
  tried in four wordings, confused people each time, and was removed from every page and the FAQ.
- **Tour Pure Men product page** (Jay, 28 Dec 2026): price, guarantee and buttons on top, then champions,
  what it shows, five ways to train, free guide, questions (`TourPureStory.tsx`). Each thing is said once;
  the Key Features box is left out there. Women's and Jr keep the old layout.
- `/tour-pure-readings` ("What Tour Pure shows") explains Open / Closed / Steep / Flat:
  what went wrong, what you see, what Tour Pure shows, what to do. The hero's
  "See how it works" button and the link under the four readings go there.
- `/competing` ("Dial in your miss") is opened by the homepage's Competing card. It is its own
  page on purpose: Jay does not want it on the homepage (24 Dec 2026).
- The page's one H1 is still the positioning line, now the line under "One system. Your whole game." (28 Dec 2026).
- **Homepage order (Jay, 31 Dec 2026, from a comparison with Nike):** "Refuse to Lose!" hero, trust line, the swing
  video, champions, Train at home, products, golfer cards, then the rest. The Open/Closed/
  Steep/Flat lesson is off the homepage on purpose; it lives on the Tour Pure page and `/tour-pure-readings`.
  The 10% tag is hidden on phones there. Photos of real people with Tour Pure are coming for the hero and champions.
- **Hero stack** (Jay, 31 Dec 2026): "Tour Pure golf training system", "Refuse to Lose!", Shop Tour Pure, See how it works. Nothing
  more: a longer version with a subline and price covered up the product. No affiliate message in the top bar.
- **The swing video stays, moving** (Jay, 1 Jan 2027). A still of the same golfer in the Dominus polo
  (`golfer-dominus-polo__6ce77f70.webp`, AI-edited in Canva) replaced it for 15 minutes; he missed the movement and asked for it back.
  The still is kept for other uses. What he wants is a moving golfer in the polo: real footage, or a new clip he approves.
- **"See it. Feel it. Repeat it."** rolls in one line at a time, with no captions under it (Jay, 1 Jan 2027: captions were "too much
  talking"). "Where champions train." is deliberately bigger than the other section headings (same day).
- **Reviews are hidden on a product until it has one** (31 Dec 2026); `?review=1` from the review email still opens the form.
  Never dress the champions' statements up as reviews, and never put their short headlines in quotation marks.
- **`/about` is Jay's short story in his own voice** ("I built it. Then I went to work.", 31 Dec 2026). Keep it that
  short, add no personal details, and no SKLZ there; the one SKLZ question lives on `/faq`.
- **The slogan is "Refuse to Lose!"** (Jay, 1 Jan 2027). It replaced "Work. Win.", which he went off after a day, and before
  that "Stop guessing"; do not use either as a line anywhere. Say it once per page. The "Tired of guessing" golfer card stays.
- **Never write "5-in-1"** (Jay, 28 Dec 2026): it reads as a gadget. Say "golf training system"; where the count
  matters, "five uses" or "five ways to train". Not "ultimate" either, and no "only Tour Pure" claims.

### Mobile invariants — each of these was a real bug, do not undo them

- **Form controls must be ≥16px on phones.** Use `text-base sm:text-sm`, never a
  bare `text-sm`. Below 16px, iOS Safari magnifies the whole page on focus and
  never restores it — and in an SPA there is no reload to reset it, so one tap on
  a login field leaves every later page enlarged and clipped. `src/index.css`
  forces 16px under 640px as a backstop; do not remove it.
- **Internal links use the router `<Link>`, never `<a href="/…">`.** A plain
  anchor reloads the whole app. Same for `target="_blank"` on internal URLs.
- **`truncate` inside a flex row needs `min-w-0` on the flex item**, or it does the
  opposite of truncating: `white-space: nowrap` makes min-content the full string
  and the row grows instead.
- **...and `max-w-full` when the row stacks** (`flex-col items-start` on phones):
  there the truncated text sizes to its full length and pokes out of its card.
  Long product names widened every product page and iPhones zoomed out. Check with
  `window.innerWidth` at 390px under mobile emulation - anything above 390 is a bug.
- **Avoid horizontal entrance offsets** in Framer Motion (`initial={{ x: … }}`).
  They park an element outside the viewport until it scrolls into view. Use `y`.
- Measure mobile layout by **visual clipping**, not `scrollWidth`. `html` has
  `overflow-x: clip`, so the page can never report horizontal overflow — check
  whether elements extend past `clientWidth`, and do not skip subtrees inside an
  `overflow-hidden` ancestor, because "contained" means "cut off" to a user.

## Secrets

- Backend env vars (`.dev.vars`): `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`,
  `SQUARE_SANDBOX_ACCESS_TOKEN`, `SQUARE_SANDBOX_LOCATION_ID`, `RESEND_API_KEY`, `RESEND_FROM`.
- Frontend env vars (`.env`): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (anon key only — never the service_role key).
- **Never commit these.** `.env`, `.env.*`, and `.dev.vars` are gitignored. Do not add
  real secret values to any tracked file (including this one).

## Blink Migration

Phase 1 (safe cleanup) is **done**: the Blink visual-editor script and `widget.js` were
removed from `index.html`, and `.blink-cf-build/` + `.blink-template-revision` were deleted.
The app still runs.

Phase 2 (functional dependencies still on Blink) — replace each before removing it:

| Area | Where | Blink piece | Replace with |
|------|-------|-------------|--------------|
| ✅ Auth | ~~`src/blink/client.ts`~~, `src/hooks/useAuth.ts`, `LoginPage`, `SignupPage` | `@blinkdotnew/sdk` auth | **DONE** — migrated to **Supabase** (`src/lib/supabase.ts`); email/password live, Google wired but pending Supabase provider enablement |
| ✅ Backend host | `src/lib/backend.ts`, `ProductPage.tsx`, `CartDrawer.tsx` | Blink-hosted `backend/index.ts` | **DONE** — Cloudflare Worker at `https://dominus-golf-backend.jaymoore.workers.dev` |
| ✅ Email | `backend/index.ts` `/api/grant/confirm` | ~~`blink.notifications.email`~~ | **DONE (code)** — now POSTs to **Resend** API (`RESEND_API_KEY`/`RESEND_FROM`). Goes live once backend is self-hosted + domain verified in Resend |
| ✅ UI lib | ~~`src/Shell.tsx`, `AppSidebarShell.tsx`, `layouts/shared-app-layout.tsx`~~ | `@blinkdotnew/ui` | **DONE** — dead code deleted; no `@blinkdotnew/ui` refs remain |
| ✅ Images | `src/data/*.ts`, some pages | `blink-451505.firebasestorage.app` URLs | **DONE** — 32 images downloaded to `public/images/`, all URLs rewritten to `/images/...` |
| ✅ Default URLs | `backend/index.ts` grant success/cancel | ~~`…blinkpowered.com`~~ | **DONE** — already `https://www.dominusgolf.com` |

Suggested order: ~~UI dead-code~~ → ~~images~~ → email → self-host backend + fix URLs → auth.
Payments already run on **Square**, not Blink.

### Migration progress
- ✅ UI dead code removed; ✅ images self-hosted in `public/images/`; ✅ **auth migrated to Supabase**.
- Square: current **production** token + location (`CKAXSBZT47N6P`, "Dominus Golf", USD) in gitignored `.dev.vars`. All three checkout endpoints verified working locally via `wrangler dev` (see `wrangler.toml`). NOTE: the token/location that were live on the **Blink** backend are DEAD (checkout there returns "could not be authorized") — production checkout stays broken until this backend is self-hosted.
- Buy Now no longer uses per-product `square.link` links; all products checkout dynamically via `/api/square/checkout` (the `paymentUrl` field in `src/data/*` is now unused).
- Supabase keys stored in gitignored `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`); `.env.example` tracked.
- ✅ **Email migrated to Resend (code)** — `@blinkdotnew/sdk` fully removed from the repo. Needs: Resend API key in `.dev.vars`, domain verified in Resend, and backend self-hosted before it sends live.
- ✅ **Backend deployed to Cloudflare Workers** (2026-07-28), account `d52c80b6632554c75458cf115c6d74b0`, pinned as `account_id` in `wrangler.toml` — the login sees two accounts, so deploys fail non-interactively without it. All 9 secrets uploaded via `wrangler secret put`; production Square checkout verified live.
- ✅ Google OAuth **enabled** in Supabase (verified via `GET /auth/v1/settings`). Redirect URLs configured: `https://www.dominusgolf.com/**` and `http://localhost:3000/**` — the `/**` matters, since Google OAuth redirects to an unpredictable path.
- ✅ **Blink is fully out of the code** as of 2026-07-29 — the last reference was the
  dead `45pi183s.backend.blink.new` fallback in `src/lib/backend.ts`, now the real Worker.
- ✅ **GitHub connected to Cloudflare** (2026-07-29, by Jay) — but as **Workers Builds**,
  not Pages. It first deployed a secret-less copy of the *backend* as a Worker named
  `tit`, because `wrangler.toml` described `backend/index.ts`. Fixed by splitting the
  configs; `wrangler.toml` is now the frontend and a push deploys the site.
- ✅ **DNS done 2026-07-30 — the site is LIVE at `https://dominusgolf.com`.**
  Nameservers moved to Cloudflare (`armando`/`daniella.ns.cloudflare.com`); `www` and
  the apex are both Custom Domains on the `tit` Worker. Registrar is still IONOS, which
  holds the old zone dormant as the rollback. Full runbook and record inventory in
  `docs/DNS-MIGRATION.md`. Two things to know: Cloudflare's import scan found only
  **7 of 28 records** (it missed all three IONOS outbound-DKIM CNAMEs), and Resend's
  SPF/bounce MX had been published at `send.send.dominusgolf.com` rather than `send.`.
  Both fixed during the move. DMARC is in place: `_dmarc` TXT `p=none` (monitor only), reports to `dmarc@dominusgolf.com` (created 10 Dec 2026).
- ⚠️ **A push to `main` deploys BOTH the site and the backend (checkout).** Since 23 Dec 2026 the backend
  Worker has its own Workers Builds trigger, "Deploy checkout from main" (`npx wrangler deploy -c
  wrangler.backend.toml --keep-vars`), confirmed 1 Jan 2027. Never ask Jay to run `npm run deploy:backend`:
  he has no project folder to run it in. Backend changes are live for real orders a few minutes after a push,
  so test them first. Database changes must be run before the push that needs them.
- ✅ Square production access token and Resend API key rotated on 10 Dec 2026 (Jay, in the dashboards; both verified live).
- To run the backend locally: `npm run dev:backend` (reads `.dev.vars`). Use `127.0.0.1`, not `localhost`.
- ⚠️ Backend `wrangler` commands need `-c wrangler.backend.toml`, including `wrangler secret put`.
  Without it wrangler reads `wrangler.toml` and targets the **frontend** Worker.
- ⚠️ `vite preview` is not a valid check of route serving — its SPA fallback returns the
  root shell for every deep link, which masks prerendering and trailing-slash bugs. Use
  `npx wrangler dev` instead; it reproduces production asset resolution.
