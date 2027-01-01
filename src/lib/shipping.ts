/**
 * Shipping policy, in one place.
 *
 * The site promises free shipping over $150 in four places — the announcement
 * bar, the cart drawer's progress meter, the trust badges and the shipping
 * policy page — but nothing implemented it. The fee was a flat rate configured
 * in the Square Dashboard, which Square applied to every payment link no matter
 * what the cart was worth. A customer could clear the threshold, watch the cart
 * congratulate them, and still be charged at the Square page.
 *
 * The fee is now decided here and passed to Square explicitly, so the promise
 * and the charge come from the same number. The Dashboard rate must stay at $0
 * or the two will stack.
 */

/** At or above this subtotal, standard shipping is free. This is what checkout charges. */
export const FREE_SHIPPING_THRESHOLD = 75;

/**
 * What the site tells shoppers, until the backend with the $75 threshold is deployed
 * (Jay, 31 Dec 2026). Checkout runs on its own Worker, so a push changes the words but
 * not the charge. Once `npm run deploy:backend` has run, merge `free-shipping-75`, which
 * deletes this and updates every mention of $150.
 */
export const ADVERTISED_FREE_SHIPPING_THRESHOLD = 150;

/** Flat standard shipping below the threshold. */
export const STANDARD_SHIPPING_FEE = 6.99;

/**
 * What the buyer pays for shipping, in dollars.
 *
 * An order with nothing physical in it is never charged. The eBook is a download
 * link in an email, so billing $6.99 to post it was charging for a delivery that
 * does not exist — a $9.99 PDF came to $16.98.
 *
 * The threshold is still measured against the whole subtotal rather than the
 * physical part alone: someone whose basket clears $150 has cleared it, and
 * explaining that their download does not count toward free shipping would be a
 * worse conversation than absorbing the fee.
 */
export function shippingFeeFor(subtotal: number, hasPhysicalItems: boolean): number {
  if (!hasPhysicalItems) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}
