/**
 * GENERATED FILE - do not edit by hand.
 *
 * Written by scripts/fetch-review-summaries.mjs, which runs as part of
 * `npm run build`. Regenerate with `npm run seo:reviews`.
 *
 * A snapshot of the real ratings in the Supabase product_reviews table, used to
 * emit aggregateRating in Product JSON-LD. Both the prerenderer and the router
 * read this so the static HTML and the hydrated DOM carry the same rating.
 *
 * Products with no reviews are absent rather than zero: schema.org has no way to
 * say "rated zero out of five", and inventing a rating is the exact thing Google
 * penalises.
 *
 * REVIEW_SNAPSHOT holds the reviews themselves, newest first, so the product
 * page renders them into the static HTML instead of a spinner. The page still
 * refetches them live on load; this is only the first paint. No user ids: the
 * page needs them only to label the viewer's own review, which the live fetch
 * supplies.
 */

export type ReviewSummarySnapshot = { average: number; count: number };

export type ReviewSnapshot = {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
};

export const REVIEW_SUMMARIES: Record<string, ReviewSummarySnapshot> = {

};

export const REVIEW_SNAPSHOT: Record<string, ReviewSnapshot[]> = {

};
