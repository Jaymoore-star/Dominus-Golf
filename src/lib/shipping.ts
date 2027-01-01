/**
 * Shipping policy, in one place.
 *
 * The site promises free shipping over $75 in four places — the announcement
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
 * physical part alone: someone whose basket clears $75 has cleared it, and
 * explaining that their download does not count toward free shipping would be a
 * worse conversation than absorbing the fee.
 */
export function shippingFeeFor(subtotal: number, hasPhysicalItems: boolean): number {
  if (!hasPhysicalItems) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}
