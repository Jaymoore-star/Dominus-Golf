/**
 * Blog API for the AI agents that write Dominus Golf blog posts.
 *
 * Agents send posts here with a secret key instead of signing in to the site.
 * People review and publish them at /account/blog (src/pages/account/AccountBlogPage.tsx).
 * Table, bucket and RLS: supabase/migrations/0012_blog.sql. How to call it:
 * docs/BLOG-API.md - give that file to the agents.
 *
 *   GET   /api/blog/posts           list posts (to avoid duplicates)
 *   POST  /api/blog/posts           create a post
 *   PATCH /api/blog/posts/:slug     update a post
 *   POST  /api/blog/images          store an image, get back its URL
 *
 * Secrets on dominus-golf-backend (`npx wrangler secret put NAME -c wrangler.backend.toml`):
 *   BLOG_API_KEY            required. Every request sends `Authorization: Bearer <key>`.
 *                           Unset = every request refused, so the API is closed by default.
 *   BLOG_API_AUTO_PUBLISH   optional. "true" lets `publish: true` put a post live
 *                           straight away. Anything else: agent posts are always drafts
 *                           and a person clicks Publish. Drafts are the default on
 *                           purpose: the posts go out under the brand, unread.
 *
 * Writes use the service-role key, which bypasses RLS, so everything an agent
 * sends is validated here against the same limits the table enforces.
 */
import type { Context, Hono } from "hono"
import { SITE_URL, hasSupabase, serviceHeaders } from "./email"

type Env = Record<string, string>

const BUCKET = "blog-images"
const MAX_IMAGE_BYTES = 8 * 1024 * 1024
const MAX_BODY_IMAGES = 20
const COLUMNS = "id,slug,title,excerpt,category,cover_image,body,published,published_at,updated_at"

/** Constant-time `Authorization: Bearer` check against BLOG_API_KEY. */
function authorized(env: Env, header: string | undefined): boolean {
  const expected = env.BLOG_API_KEY
  if (!expected || !header?.startsWith("Bearer ")) return false
  const given = header.slice("Bearer ".length)
  if (given.length !== expected.length) return false
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i)
  return diff === 0
}

/** Same rules as slugify() in src/data/blog.ts and the check in the migration. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-+$/, "")
}

class BadRequest extends Error {}

function str(value: unknown, field: string, max: number, required = false): string | undefined {
  if (value === undefined || value === null) {
    if (required) throw new BadRequest(`"${field}" is required.`)
    return undefined
  }
  if (typeof value !== "string") throw new BadRequest(`"${field}" must be a string.`)
  const trimmed = value.trim()
  if (required && !trimmed) throw new BadRequest(`"${field}" is required.`)
  if (trimmed.length > max) throw new BadRequest(`"${field}" must be ${max} characters or fewer.`)
  return trimmed
}

function publicUrl(env: Env, path: string): string {
  return `${env.SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`
}

function isOurImage(env: Env, url: string): boolean {
  return url.startsWith(`${env.SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`)
}

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
}

async function storeImage(env: Env, bytes: ArrayBuffer, contentType: string): Promise<string> {
  const type = contentType.split(";")[0].trim().toLowerCase()
  if (!EXT[type]) throw new BadRequest(`Images must be JPEG, PNG, WebP, GIF or AVIF (got "${type || "unknown"}").`)
  if (bytes.byteLength === 0) throw new BadRequest("The image is empty.")
  if (bytes.byteLength > MAX_IMAGE_BYTES) throw new BadRequest("Images must be under 8 MB.")
  const path = `agents/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${EXT[type]}`
  const res = await fetch(`${env.SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": type,
      "Cache-Control": "max-age=31536000",
    },
    body: bytes,
  })
  if (!res.ok) throw new Error(`Image storage returned ${res.status}: ${await res.text()}`)
  return publicUrl(env, path)
}

/** Downloads an https image and stores a copy, so posts never hotlink other sites. */
async function copyImage(env: Env, url: string): Promise<string> {
  if (isOurImage(env, url)) return url
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    throw new BadRequest(`Not a valid image URL: ${url}`)
  }
  if (parsed.protocol !== "https:") throw new BadRequest(`Image URLs must start with https:// (${url}).`)
  const res = await fetch(parsed.toString(), {
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) throw new BadRequest(`Could not download image (${res.status}): ${url}`)
  const declared = Number(res.headers.get("content-length") ?? 0)
  if (declared > MAX_IMAGE_BYTES) throw new BadRequest("Images must be under 8 MB.")
  return storeImage(env, await res.arrayBuffer(), res.headers.get("content-type") ?? "")
}

/**
 * Copies every external image in the Markdown body into our bucket and points
 * the body at the copies. Links and site-relative images are left alone.
 */
async function copyBodyImages(env: Env, body: string): Promise<string> {
  const pattern = /!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g
  const urls = [...new Set([...body.matchAll(pattern)].map((m) => m[2]))].filter((u) => !isOurImage(env, u))
  if (urls.length > MAX_BODY_IMAGES) throw new BadRequest(`A post can include at most ${MAX_BODY_IMAGES} images.`)
  let out = body
  for (const url of urls) {
    const copy = await copyImage(env, url)
    out = out.split(`](${url})`).join(`](${copy})`)
  }
  return out
}

async function rest(env: Env, path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: { ...serviceHeaders(env), Prefer: "return=representation", ...(init.headers ?? {}) },
  })
}

async function slugTaken(env: Env, slug: string): Promise<boolean> {
  const res = await rest(env, `blog_posts?select=id&slug=eq.${encodeURIComponent(slug)}`)
  if (!res.ok) throw new Error(`Supabase returned ${res.status}`)
  return ((await res.json()) as unknown[]).length > 0
}

/** "my-post", then "my-post-2", "my-post-3"... */
async function freeSlug(env: Env, base: string): Promise<string> {
  for (let n = 1; n < 50; n++) {
    const candidate = n === 1 ? base : `${base.slice(0, 95)}-${n}`
    if (!(await slugTaken(env, candidate))) return candidate
  }
  throw new BadRequest("Could not find a free web address for this title. Send a \"slug\".")
}

function describe(row: Record<string, unknown>, note?: string) {
  const slug = String(row.slug)
  return {
    id: row.id,
    slug,
    title: row.title,
    status: row.published ? "published" : "draft",
    url: `${SITE_URL}/blog/${slug}`,
    review_url: `${SITE_URL}/account/blog`,
    published_at: row.published_at,
    updated_at: row.updated_at,
    ...(note ? { note } : {}),
  }
}

function canPublish(env: Env): boolean {
  return env.BLOG_API_AUTO_PUBLISH === "true"
}

const DRAFT_NOTE =
  "Saved as a draft. A person reviews and publishes it at /account/blog (auto-publish is off)."

export function registerBlogRoutes(app: Hono) {
  // Every route: key first, then configuration, then the work.
  app.use("/api/blog/*", async (c, next) => {
    const env = c.env as Env
    if (!authorized(env, c.req.header("authorization"))) return c.json({ error: "Unauthorized" }, 401)
    if (!hasSupabase(env)) return c.json({ error: "Blog storage is not configured." }, 503)
    await next()
  })

  /* Hono catches a handler's error itself before middleware sees it, so each
     handler is wrapped: a BadRequest becomes a 400 with its message, which is
     what lets an agent fix its request; anything else is a logged 500. */
  const handle =
    (fn: (c: Context) => Promise<Response>) =>
    async (c: Context): Promise<Response> => {
      try {
        return await fn(c)
      } catch (err) {
        if (err instanceof BadRequest) return c.json({ error: err.message }, 400)
        console.error("[blog]", err instanceof Error ? err.message : String(err))
        return c.json({ error: "Something went wrong saving the post. Try again." }, 500)
      }
    }

  // GET /api/blog/posts?status=draft|published - newest first, no bodies.
  app.get("/api/blog/posts", handle(async (c) => {
    const env = c.env as Env
    const status = c.req.query("status")
    const filter = status === "draft" ? "&published=eq.false" : status === "published" ? "&published=eq.true" : ""
    const res = await rest(
      env,
      `blog_posts?select=id,slug,title,excerpt,category,published,published_at,updated_at${filter}&order=updated_at.desc&limit=200`,
    )
    if (!res.ok) throw new Error(`Supabase returned ${res.status}`)
    const rows = (await res.json()) as Record<string, unknown>[]
    return c.json({ posts: rows.map((r) => ({ ...describe(r), excerpt: r.excerpt, category: r.category })) })
  }))

  // POST /api/blog/posts - create.
  app.post("/api/blog/posts", handle(async (c) => {
    const env = c.env as Env
    const input = (await c.req.json().catch(() => null)) as Record<string, unknown> | null
    if (!input || typeof input !== "object") throw new BadRequest("Send a JSON object.")

    const title = str(input.title, "title", 160, true)!
    let body = str(input.body, "body", 100000, true)!
    const excerpt = str(input.excerpt, "excerpt", 300) ?? ""
    const category = str(input.category, "category", 60) ?? ""
    const requestedSlug = str(input.slug, "slug", 100)
    const coverUrl = str(input.cover_image_url, "cover_image_url", 2000)
    const wantsPublish = input.publish === true

    const base = slugify(requestedSlug || title)
    if (!base) throw new BadRequest("Could not make a web address from the title. Send a \"slug\".")
    const slug = await freeSlug(env, base)

    body = await copyBodyImages(env, body)
    const cover_image = coverUrl ? await copyImage(env, coverUrl) : null
    const published = wantsPublish && canPublish(env)

    const res = await rest(env, `blog_posts?select=${COLUMNS}`, {
      method: "POST",
      body: JSON.stringify({ slug, title, excerpt, category, cover_image, body, published }),
    })
    if (!res.ok) throw new Error(`Supabase returned ${res.status}: ${await res.text()}`)
    const [row] = (await res.json()) as Record<string, unknown>[]
    const notes = [
      wantsPublish && !published ? DRAFT_NOTE : !published ? "Saved as a draft." : "",
      slug !== base ? `The address "${base}" was taken, so this post is at "${slug}".` : "",
    ].filter(Boolean)
    return c.json(describe(row, notes.join(" ") || undefined), 201)
  }))

  // PATCH /api/blog/posts/:slug - update any of the create fields.
  app.patch("/api/blog/posts/:slug", handle(async (c) => {
    const env = c.env as Env
    const current = c.req.param("slug") ?? ""
    const input = (await c.req.json().catch(() => null)) as Record<string, unknown> | null
    if (!input || typeof input !== "object") throw new BadRequest("Send a JSON object.")

    const patch: Record<string, unknown> = {}
    const title = str(input.title, "title", 160)
    if (title !== undefined) {
      if (!title) throw new BadRequest('"title" cannot be empty.')
      patch.title = title
    }
    const body = str(input.body, "body", 100000)
    if (body !== undefined) {
      if (!body) throw new BadRequest('"body" cannot be empty.')
      patch.body = await copyBodyImages(env, body)
    }
    const excerpt = str(input.excerpt, "excerpt", 300)
    if (excerpt !== undefined) patch.excerpt = excerpt
    const category = str(input.category, "category", 60)
    if (category !== undefined) patch.category = category
    if (input.cover_image_url === null) patch.cover_image = null
    const coverUrl = str(input.cover_image_url, "cover_image_url", 2000)
    if (coverUrl) patch.cover_image = await copyImage(env, coverUrl)

    let note: string | undefined
    if (input.publish === true) {
      if (canPublish(env)) patch.published = true
      else note = "Not published: auto-publish is off, so a person publishes it at /account/blog."
    } else if (input.publish === false) {
      patch.published = false
    }
    if (Object.keys(patch).length === 0) throw new BadRequest("Nothing to update.")

    const res = await rest(env, `blog_posts?slug=eq.${encodeURIComponent(current)}&select=${COLUMNS}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    })
    if (!res.ok) throw new Error(`Supabase returned ${res.status}: ${await res.text()}`)
    const rows = (await res.json()) as Record<string, unknown>[]
    if (rows.length === 0) return c.json({ error: `No post at "${current}".` }, 404)
    return c.json(describe(rows[0], note))
  }))

  // POST /api/blog/images - JSON { "url": "https://..." } or
  // { "data_base64": "...", "content_type": "image/png" }. Returns { url } to
  // use in the body as ![description](url) or as cover_image_url.
  app.post("/api/blog/images", handle(async (c) => {
    const env = c.env as Env
    const input = (await c.req.json().catch(() => null)) as Record<string, unknown> | null
    if (!input || typeof input !== "object") throw new BadRequest("Send a JSON object.")
    if (typeof input.url === "string") return c.json({ url: await copyImage(env, input.url) }, 201)
    if (typeof input.data_base64 === "string" && typeof input.content_type === "string") {
      if (input.data_base64.length > Math.ceil((MAX_IMAGE_BYTES * 4) / 3) + 4) {
        throw new BadRequest("Images must be under 8 MB.")
      }
      let bytes: Uint8Array
      try {
        const raw = atob(input.data_base64.replace(/^data:[^,]*,/, "").replace(/\s/g, ""))
        bytes = Uint8Array.from(raw, (ch) => ch.charCodeAt(0))
      } catch {
        throw new BadRequest('"data_base64" is not valid base64.')
      }
      return c.json({ url: await storeImage(env, bytes.buffer as ArrayBuffer, input.content_type) }, 201)
    }
    throw new BadRequest('Send "url", or "data_base64" with "content_type".')
  }))
}
