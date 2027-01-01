import { emailShellHtml, escapeHtml, hasSupabase, sendEmail, serviceHeaders } from "./email"

/**
 * Tells Jay when someone joins the MyCoach / MyCaddie beta (he asked 1 Jan 2027),
 * so he can send them a tester code.
 *
 * The sign-up form writes straight to Supabase, so this runs on a timer instead
 * of on the request: every 30 minutes it emails one list of whoever is new. That
 * also caps it at 48 emails a day however many bots find the form - Resend's
 * free plan is 100 a day, and order confirmations share it.
 *
 * Needs supabase/migrations/0015_beta_signup_alerts.sql.
 */

type Env = Record<string, string>
type Signup = { id: string; email: string; created_at: string }

/** Must match the cron in wrangler.backend.toml; index.ts tells the two apart by it. */
export const BETA_ALERT_CRON = "*/30 * * * *"

const ALERT_TO = "jaymoore@dominusgolf.com"
const MAX_PER_EMAIL = 50

function when(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    timeZone: "America/Phoenix",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

async function mark(env: Env, ids: string[], claimed: boolean): Promise<Signup[] | null> {
  const filter = `id=in.(${ids.join(",")})${claimed ? "&alerted_at=is.null" : ""}`
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/beta_signups?${filter}&select=id,email,created_at`, {
    method: "PATCH",
    headers: { ...serviceHeaders(env), Prefer: "return=representation" },
    body: JSON.stringify({ alerted_at: claimed ? new Date().toISOString() : null }),
  })
  if (!res.ok) {
    console.error("Beta alert: marking sign-ups failed:", res.status, await res.text())
    return null
  }
  return (await res.json()) as Signup[]
}

export async function runBetaAlerts(env: Env): Promise<number> {
  if (!hasSupabase(env)) return 0
  const res = await fetch(
    `${env.SUPABASE_URL}/rest/v1/beta_signups?select=id&product=eq.mycoach&alerted_at=is.null&order=created_at.asc&limit=${MAX_PER_EMAIL}`,
    { headers: serviceHeaders(env) },
  )
  if (!res.ok) {
    console.error("Beta alert: query failed (run 0015_beta_signup_alerts.sql?):", res.status, await res.text())
    return 0
  }
  const ids = ((await res.json()) as { id: string }[]).map((r) => r.id)
  if (ids.length === 0) return 0

  // Claim first, so two overlapping runs cannot both announce the same person.
  const people = await mark(env, ids, true)
  if (!people || people.length === 0) return 0
  people.sort((a, b) => a.created_at.localeCompare(b.created_at))

  const count = people.length === 1 ? "1 new beta tester" : `${people.length} new beta testers`
  const rows = people
    .map((p) => `<p style="margin:0 0 10px;"><strong>${escapeHtml(p.email)}</strong><br>${escapeHtml(when(p.created_at))}</p>`)
    .join("")
  const sent = await sendEmail(env, {
    to: ALERT_TO,
    subject: `MyCoach / MyCaddie: ${count}`,
    tag: "Beta alert",
    html: emailShellHtml({
      eyebrow: "MyCoach / MyCaddie beta",
      body: `<tr><td style="padding:22px 40px 30px;font-family:Georgia,serif;color:#1a1a1a;font-size:16px;line-height:1.6;">
          <p style="margin:0 0 18px;">${count}. Email each person their tester code.</p>
          ${rows}
        </td></tr>`,
      footer: "Sent when someone joins the beta at dominusgolf.com/mycoach. Replying to this email does not reach the tester.",
    }),
    text: [`${count}. Email each person their tester code.`, "", ...people.map((p) => `${p.email} (${when(p.created_at)})`)].join("\n"),
  })
  if (!sent) {
    // Not delivered: put them back so the next run tries again.
    await mark(env, people.map((p) => p.id), false)
    return 0
  }
  return people.length
}
