import type { Hono } from "hono"
import { sendOrderConfirmationEmail, type OrderEmailLine } from "./orderEmail"
import { downloadsForLineItems } from "./digitalGoods"
import { markDiscountCodeUsed } from "./subscribers"
import { products } from "../src/data/products"

/**
 * Pre-order products by catalogue name (a Square line item carries only the
 * name), mapped to their lead time, or null when it ships "when stock arrives".
 */
const preorderShipsIn = new Map(products.filter((p) => p.inStock && (p.preorder || p.shipsIn)).map((p) => [p.name, p.shipsIn ?? null]))

/**
 * What the email says about pre-orders. The order ships together, so the
 * slowest item decides: a lead time is promised only when every pre-order line
 * shares the same one.
 */
function preorderTiming(lines: OrderEmailLine[]): { hasPreorder: boolean; preorderShipsIn?: string } {
  const times = lines.flatMap((l) => (l.name !== undefined && preorderShipsIn.has(l.name) ? [preorderShipsIn.get(l.name)] : []))
  if (times.length === 0) return { hasPreorder: false }
  const [first] = times
  return { hasPreorder: true, preorderShipsIn: first && times.every((t) => t === first) ? first : undefined }
}

/**
 * Order recording, driven by a Square webhook.
 *
 * Checkout happens on a Square-hosted page, and the only thing that came back was
 * a browser redirect to /?checkout=success. A redirect is not proof of payment —
 * anyone can visit that URL — so nothing on our side ever knew an order had
 * happened. That blocked two features at once: the Orders page in the account
 * area, and affiliate commissions, which need a confirmed sale to attribute.
 *
 * Square calls the endpoint here server-to-server, signed, and that is what writes
 * the order row. A row existing means Square really took the money.
 *
 * Setup, once:
 *   1. Run supabase/migrations/0002_orders.sql in the Supabase SQL editor.
 *   2. Square Dashboard → Developer → Webhooks → Subscriptions. Add a subscription
 *      pointing at https://dominus-golf-backend.jaymoore.workers.dev/api/square/webhook
 *      and subscribe to payment.created and payment.updated.
 *   3. Set the secrets listed in wrangler.backend.toml.
 */

type Env = Record<string, string>

/** Service-role auth for PostgREST. Bypasses RLS, so it never leaves the Worker. */
function serviceHeaders(env: Env): Record<string, string> {
  return {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    "Content-Type": "application/json",
  }
}

/**
 * Square signs the concatenation of the notification URL and the raw request body.
 *
 * The URL must match the Dashboard entry character for character, which is why it
 * is configured rather than derived from the request — behind Cloudflare the
 * inbound URL can differ from what Square was given.
 */
async function verifySignature(
  signatureKey: string,
  notificationUrl: string,
  rawBody: string,
  headerSignature: string | undefined,
): Promise<boolean> {
  if (!headerSignature) return false

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(signatureKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  )
  const mac = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(notificationUrl + rawBody),
  )
  const expected = btoa(String.fromCharCode(...new Uint8Array(mac)))

  // Compared without bailing on the first differing byte, which would leak how
  // much of a forged signature was correct.
  if (expected.length !== headerSignature.length) return false
  let diff = 0
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ headerSignature.charCodeAt(i)
  }
  return diff === 0
}

/** Line items and totals come from Square, never re-derived from our catalogue. */
async function fetchOrder(accessToken: string, orderId: string) {
  const res = await fetch(`https://connect.squareup.com/v2/orders/${orderId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Square-Version": "2024-04-17",
    },
  })
  if (!res.ok) {
    console.error("Square order fetch failed:", res.status, await res.text())
    return null
  }
  const data = (await res.json()) as { order?: Record<string, unknown> }
  return data.order ?? null
}

/**
 * Upsert keyed on square_order_id.
 *
 * Square retries on any non-2xx and can redeliver an event even after a success,
 * so this has to be idempotent or a customer ends up with duplicate orders.
 *
 * Uses the service role key. The orders table has no insert policy at all, so
 * nothing client-side can create or alter an order.
 */
async function saveOrder(env: Env, row: Record<string, unknown>) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/orders?on_conflict=square_order_id`, {
    method: "POST",
    headers: {
      ...serviceHeaders(env),
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify(row),
  })
  if (!res.ok) {
    console.error("Supabase order upsert failed:", res.status, await res.text())
    return null
  }
  const rows = (await res.json()) as Record<string, unknown>[]
  return rows[0] ?? null
}

/**
 * Atomically claims a one-shot job on an order — sending the confirmation email,
 * reporting the commission — and reports whether this caller won it.
 *
 * Reading the marker off the row and stamping it afterwards was not enough. Square
 * delivers payment.created and payment.updated for the same payment, the Worker
 * serves them concurrently, and both read a null marker before either wrote one:
 * exactly the race that turned one real payment into five identical emails. Here
 * the `is.null` filter is part of the UPDATE, so Postgres serialises the writers
 * and only one of them gets a row back.
 *
 * The claim is taken *before* the work, so a Worker that dies mid-send loses the
 * email rather than sending it twice. That is the right way round: Square's own
 * receipt still reaches the customer, and support can resend.
 *
 * False on any failure — a lost claim, a column that predates its migration, or
 * Supabase being down. Never acting twice matters more than always acting once.
 */
async function claimOrderJob(env: Env, id: string, column: string): Promise<boolean> {
  const res = await fetch(
    `${env.SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}&${column}=is.null`,
    {
      method: "PATCH",
      headers: { ...serviceHeaders(env), Prefer: "return=representation" },
      body: JSON.stringify({ [column]: new Date().toISOString() }),
    },
  )
  if (!res.ok) {
    console.error(`Supabase claim of ${column} failed:`, res.status, await res.text())
    return false
  }
  const rows = (await res.json()) as unknown[]
  return rows.length > 0
}

/**
 * Hands a claim back when the work it was taken for then failed, so the next
 * webhook delivery can pick it up. Square retries a 500 on its own schedule; this
 * just makes sure the retry is not blocked by a marker for work that never ran.
 */
async function releaseOrderJob(env: Env, id: string, column: string) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: serviceHeaders(env),
    body: JSON.stringify({ [column]: null }),
  })
  if (!res.ok) {
    console.error(`Supabase release of ${column} failed:`, res.status, await res.text())
  }
}

type FulfillmentPatch = {
  fulfillment_state: string | null
  carrier: string | null
  tracking_number: string | null
  tracking_url: string | null
  /** Present only when Square supplied a real date. See stampShippedAt. */
  shipped_at?: string
}

/**
 * The shipment fulfilment Square is tracking for an order, flattened.
 *
 * Square models fulfilment as a list because one order can be split across
 * several, but nothing here creates more than one, so the shipment is taken and
 * the rest ignored. An order with nothing to post has no SHIPMENT at all, and
 * that absence is what the timeline reads as "delivered by email".
 *
 * SHIPMENT only, with no fallback to the first entry of any type: Square also
 * creates DIGITAL fulfilments, and taking one of those recorded a state like
 * PROPOSED against columns that mean "where is the parcel" — for an order with
 * no parcel.
 */
function fulfillmentFrom(order: Record<string, unknown>): FulfillmentPatch | null {
  const fulfillments = (order.fulfillments ?? []) as {
    type?: string
    state?: string
    shipment_details?: {
      carrier?: string
      tracking_number?: string
      tracking_url?: string
      shipped_at?: string
    }
  }[]
  const shipment = fulfillments.find((f) => f.type === "SHIPMENT")
  if (!shipment) return null

  const details = shipment.shipment_details ?? {}
  return {
    fulfillment_state: shipment.state ?? null,
    carrier: details.carrier ?? null,
    tracking_number: details.tracking_number ?? null,
    tracking_url: details.tracking_url ?? null,
    /* Only ever Square's own timestamp, and omitted entirely when there is none.
       A COMPLETED shipment that Square never dated still needs a date — that is
       what stampShippedAt is for — but minting it here would re-run on every
       later order.* and payment.updated event, walking the ship date forward and
       re-dating a month-old shipment to the day it was refunded. Omitting rather
       than nulling also stops a redelivery wiping a date already recorded. */
    ...(details.shipped_at ? { shipped_at: details.shipped_at } : {}),
  }
}

/**
 * Dates a shipment Square left undated, once.
 *
 * Square fills shipped_at only when the parcel physically goes, so a fulfilment
 * can reach COMPLETED with no date, and a shipped order showing a blank date
 * reads as broken. The `is.null` filter is what keeps this to the first time:
 * every later event finds the column already set and changes nothing.
 */
async function stampShippedAt(env: Env, squareOrderId: string) {
  const res = await fetch(
    `${env.SUPABASE_URL}/rest/v1/orders?square_order_id=eq.${encodeURIComponent(squareOrderId)}&shipped_at=is.null`,
    {
      method: "PATCH",
      headers: serviceHeaders(env),
      body: JSON.stringify({ shipped_at: new Date().toISOString() }),
    },
  )
  if (!res.ok) {
    console.error("Supabase shipped_at stamp failed:", res.status, await res.text())
  }
}

/** True when Square says it shipped but gave us no date to show for it. */
function needsShippedAt(fulfillment: FulfillmentPatch | null): boolean {
  return fulfillment?.fulfillment_state === "COMPLETED" && !fulfillment.shipped_at
}

/**
 * Applies a fulfilment update to an order that already exists.
 *
 * PATCH rather than upsert, deliberately: only a payment may bring an order into
 * being. An order.updated for something we never recorded — a Virtual Terminal
 * sale, an invoice, anything rung up in person — must not appear in a customer's
 * order history, and filtering on square_order_id simply matches nothing.
 */
async function patchOrderBySquareId(env: Env, squareOrderId: string, patch: Record<string, unknown>) {
  const res = await fetch(
    `${env.SUPABASE_URL}/rest/v1/orders?square_order_id=eq.${encodeURIComponent(squareOrderId)}`,
    {
      method: "PATCH",
      headers: { ...serviceHeaders(env), Prefer: "return=representation" },
      body: JSON.stringify(patch),
    },
  )
  if (!res.ok) {
    console.error("Supabase fulfilment patch failed:", res.status, await res.text())
    return null
  }
  const rows = (await res.json()) as Record<string, unknown>[]
  return rows[0] ?? null
}

/**
 * The order id out of whichever order-shaped event Square sent.
 *
 * order.updated and order.fulfillment.updated nest it differently, and the event
 * body is not trusted for anything beyond this id — the order is re-fetched from
 * Square, so a payload shape we did not anticipate degrades to a wasted lookup
 * rather than a wrong timeline.
 */
function orderIdFromEvent(data: Record<string, unknown> | undefined): string | undefined {
  const object = (data?.object ?? {}) as Record<string, Record<string, unknown> | undefined>
  const candidates = [
    object.order_updated?.order_id,
    object.order_fulfillment_updated?.order_id,
    object.order?.id,
  ]
  const found = candidates.find((v) => typeof v === "string" && v)
  if (found) return found as string
  // Some order events carry the id only on the envelope.
  const id = (data as { id?: unknown } | undefined)?.id
  return typeof id === "string" && id ? id : undefined
}

/**
 * Credits the affiliate for a sale.
 *
 * GoAffPro normally hooks a Shopify or WooCommerce order webhook. Our checkout is
 * on Square, which it cannot observe, so the sale is pushed to its API instead.
 * A missing token is not an error — the order must still be recorded whether or
 * not the affiliate side has been configured yet.
 */
async function reportReferral(
  env: Env,
  order: { id: string; totalCents: number; email: string | null; referralCode: string },
): Promise<boolean> {
  if (!env.GOAFFPRO_ACCESS_TOKEN) return false

  const res = await fetch("https://api.goaffpro.com/v1/sale", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-GOAFFPRO-ACCESS-TOKEN": env.GOAFFPRO_ACCESS_TOKEN,
    },
    body: JSON.stringify({
      id: order.id,
      number: order.id,
      ref: order.referralCode,
      total: order.totalCents / 100,
      customer_email: order.email ?? undefined,
    }),
  })
  if (!res.ok) {
    console.error("GoAffPro sale report failed:", res.status, await res.text())
    return false
  }
  return true
}

export function registerOrderRoutes(app: Hono) {
  app.post("/api/square/webhook", async (c) => {
    const env = c.env as Env

    // Read the body as text first: the signature covers the exact bytes Square
    // sent, so re-serialising parsed JSON would never match.
    const rawBody = await c.req.text()

    const signatureKey = env.SQUARE_WEBHOOK_SIGNATURE_KEY
    const notificationUrl = env.SQUARE_WEBHOOK_URL
    if (!signatureKey || !notificationUrl) {
      console.error("Webhook not configured: missing signature key or notification URL")
      return c.json({ error: "Webhook not configured" }, 500)
    }

    const verified = await verifySignature(
      signatureKey,
      notificationUrl,
      rawBody,
      c.req.header("x-square-hmacsha256-signature"),
    )
    if (!verified) {
      // 401 rather than 500: a forged or unsigned call is not worth retrying.
      console.warn("Rejected webhook with an invalid signature")
      return c.json({ error: "Invalid signature" }, 401)
    }

    let event: { type?: string; data?: { object?: { payment?: Record<string, unknown> } } }
    try {
      event = JSON.parse(rawBody)
    } catch {
      return c.json({ error: "Invalid JSON" }, 400)
    }

    const payment = event.data?.object?.payment

    /**
     * Shipping progress, for the delivery half of the order timeline.
     *
     * `status` on the row is the payment — it says whether the money moved, not
     * whether the parcel did. Marking an order shipped in the Square Dashboard
     * fires an order event rather than a payment one, so without this the
     * customer's timeline would stop at "Order placed" forever.
     *
     * Requires the order.updated and order.fulfillment.updated subscriptions in
     * Square → Developer → Webhooks. Without them this branch simply never runs
     * and the timeline degrades to the payment steps, which is what it did before.
     */
    if (!payment && /^order\./.test(event.type ?? "")) {
      const orderId = orderIdFromEvent(event.data as Record<string, unknown> | undefined)
      if (!orderId) return c.json({ ignored: "order event without an order id" })

      const order = await fetchOrder(env.SQUARE_ACCESS_TOKEN, orderId)
      // 500 so Square retries rather than losing the shipping update.
      if (!order) return c.json({ error: "Could not load order from Square" }, 500)

      const fulfillment = fulfillmentFrom(order)
      if (!fulfillment) return c.json({ ignored: "order event with no fulfilment" })

      const patched = await patchOrderBySquareId(env, orderId, fulfillment)
      // No row means this order was never paid for through our checkout.
      if (patched && needsShippedAt(fulfillment)) await stampShippedAt(env, orderId)
      return c.json({ ok: true, orderId, fulfillment: patched ? fulfillment.fulfillment_state : "unknown order" })
    }

    // Acknowledge anything else that happens to be subscribed, so Square does not
    // retry an event we were never going to act on.
    if (!payment) return c.json({ ignored: event.type ?? "unknown" })

    const orderId = payment.order_id as string | undefined
    if (!orderId) return c.json({ ignored: "payment without order_id" })

    /**
     * A refund does not get its own row — it changes what this order now is.
     *
     * Square keeps the payment at COMPLETED after a refund and records the money
     * returned separately, so reading `status` alone left a fully refunded order
     * showing "Paid" to the customer forever. Refunding also fires payment.updated,
     * so this needs no extra webhook subscription.
     */
    const paymentStatus = payment.status as string | undefined
    const refundedCents = (payment.refunded_money as { amount?: number } | undefined)?.amount ?? 0
    const paidCents = (payment.amount_money as { amount?: number } | undefined)?.amount ?? 0

    let effectiveStatus = paymentStatus
    if (refundedCents > 0) {
      effectiveStatus = refundedCents >= paidCents && paidCents > 0 ? "REFUNDED" : "PARTIALLY_REFUNDED"
    }

    const order = await fetchOrder(env.SQUARE_ACCESS_TOKEN, orderId)
    // 500 so Square retries. Dropping it here would lose the order permanently.
    if (!order) return c.json({ error: "Could not load order from Square" }, 500)

    // Set when the payment link was created — the only way our own user id and the
    // referral code survive a round trip through a Square-hosted checkout.
    const metadata = (order.metadata ?? {}) as Record<string, string>

    /**
     * A grant application fee is not a purchase.
     *
     * It arrives here because it is a Square payment like any other, and it used
     * to be written to `orders` and answered with an "Order Confirmed — here is
     * what you bought" email, complete with a shipping line and a View Your
     * Orders button, for a $15 form submission. The application has its own
     * confirmation, sent by /api/grant/complete; Square and `grant_emails` are
     * the record of the payment.
     *
     * Ignored rather than 500'd so Square stops redelivering it.
     */
    if (metadata.type === "grant") {
      return c.json({ ignored: "grant application payment", orderId })
    }

    const totals = (order.total_money ?? {}) as { amount?: number; currency?: string }

    const email =
      (payment.buyer_email_address as string | undefined) ??
      (payment.receipt_email as string | undefined) ??
      null

    /* Square usually attaches the fulfilment at checkout, so the timeline can
       start at "Preparing" rather than waiting for the first order event. */
    const fulfillment = fulfillmentFrom(order)

    const saved = await saveOrder(env, {
      square_order_id: orderId,
      square_payment_id: payment.id as string | undefined,
      user_id: metadata.user_id || null,
      email,
      status: effectiveStatus ?? String(order.state ?? "UNKNOWN"),
      total_cents: totals.amount ?? 0,
      currency: totals.currency ?? "USD",
      items: order.line_items ?? [],
      referral_code: metadata.referral_code || null,
      ...(fulfillment ?? {}),
    })
    if (!saved) return c.json({ error: "Could not save order" }, 500)

    if (needsShippedAt(fulfillment)) await stampShippedAt(env, orderId)

    /* The welcome code is spent by a paid order, not by opening a checkout -
       most checkouts are abandoned, and that must not burn the customer's code.
       Idempotent, so every redelivery can safely repeat it. */
    if (paymentStatus === "COMPLETED" && metadata.discount_code) {
      await markDiscountCodeUsed(env, metadata.discount_code, orderId)
    }

    // Commission only on a completed payment, and only once. The null check is a
    // cheap skip for the common redelivery; the claim is what actually guarantees
    // a single report when two deliveries land at the same moment.
    if (paymentStatus === "COMPLETED" && saved.referral_code && !saved.referral_reported_at) {
      if (await claimOrderJob(env, String(saved.id), "referral_reported_at")) {
        const reported = await reportReferral(env, {
          id: String(saved.id),
          totalCents: Number(saved.total_cents),
          email: (saved.email as string | null) ?? null,
          referralCode: String(saved.referral_code),
        })
        // Nothing was credited, so let a retry try again rather than marking it done.
        if (!reported) await releaseOrderJob(env, String(saved.id), "referral_reported_at")
      }
    }

    /* Branded confirmation, on the same once-only footing as the commission —
       one real payment produced five deliveries in testing, and Square's own
       receipt already covers the legal side, so a duplicate here is pure spam.
       Skipped silently when Square gave us no buyer email. */
    /* The column is absent from the returned row, rather than null, until
       0003_order_confirmation_email.sql has been run. Checking for the key means
       an un-migrated database sends nothing at all, instead of sending one email
       per redelivery because the marker can never be written. */
    const canTrackEmail = "confirmation_emailed_at" in saved
    if (!canTrackEmail) {
      console.warn("Skipping confirmation email: run supabase/migrations/0003_order_confirmation_email.sql")
    }

    if (canTrackEmail && paymentStatus === "COMPLETED" && saved.email && !saved.confirmation_emailed_at) {
      if (await claimOrderJob(env, String(saved.id), "confirmation_emailed_at")) {
        const netAmounts = (order.net_amounts ?? {}) as {
          service_charge_money?: { amount?: number }
          tax_money?: { amount?: number }
          discount_money?: { amount?: number }
        }
        const discountCents = netAmounts.discount_money?.amount ?? 0
        const lines = (order.line_items ?? []) as OrderEmailLine[]
        const downloads = downloadsForLineItems(lines)
        const shippingCents = netAmounts.service_charge_money?.amount ?? 0
        const sent = await sendOrderConfirmationEmail(env, {
          email: String(saved.email),
          reference: orderId,
          currency: String(saved.currency ?? "USD"),
          totalCents: Number(saved.total_cents ?? 0),
          lines,
          // shipping_fee reaches the order as a service charge.
          shippingCents,
          taxCents: netAmounts.tax_money?.amount ?? 0,
          // The welcome code is the only discount the site applies.
          ...(discountCents > 0
            ? { discount: { label: metadata.discount_code ? `Discount (${metadata.discount_code})` : "Discount", cents: discountCents } }
            : {}),
          // This email is the delivery for anything digital in the order.
          downloads,
          /* A SHIPMENT fulfilment is the tell that something is actually being
             posted. Testing for *any* fulfilment was wrong: Square attaches a
             DIGITAL one to orders with nothing to ship, which put a shipping
             line on emails for orders that had none. */
          hasPhysicalItems: fulfillment !== null,
          ...preorderTiming(lines),
        })
        // The customer got nothing, so do not leave the order marked as emailed.
        if (!sent) await releaseOrderJob(env, String(saved.id), "confirmation_emailed_at")
      }
    }

    return c.json({ ok: true, orderId, status: paymentStatus })
  })
}
