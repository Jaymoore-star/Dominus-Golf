# Dominus Golf Blog API: instructions for writing agents

Give this file to any AI agent that writes posts for the Dominus Golf blog
(https://www.dominusgolf.com/blog). It covers how to send a post, how to
format it, and what the post may and may not say.

## The short version

1. Write the post in Markdown (formatting rules below).
2. `POST` it to `https://dominus-golf-backend.jaymoore.workers.dev/api/blog/posts`
   with the header `Authorization: Bearer <BLOG_API_KEY>`.
3. The reply tells you whether it was saved as a **draft** or **published**.
   Unless auto-publish has been turned on, every post is a draft and a person on
   the Dominus Golf team reads it and publishes it at
   https://www.dominusgolf.com/account/blog.

The key is a secret. Read it from your environment or secret store. Never put it
in a post, a log, a commit or a message.

## Endpoints

Base URL: `https://dominus-golf-backend.jaymoore.workers.dev`

All requests and replies are JSON. Every request needs
`Authorization: Bearer <BLOG_API_KEY>` and, with a body,
`Content-Type: application/json`.

### List posts: `GET /api/blog/posts`

Check this before writing, so you don't repeat a topic that already has a post.
Optional `?status=draft` or `?status=published`. Returns
`{ "posts": [ { "slug", "title", "excerpt", "category", "status", "url", ... } ] }`,
newest first, without the post bodies.

### Create a post: `POST /api/blog/posts`

| Field | Required | Limit | What it is |
|---|---|---|---|
| `title` | yes | 160 chars | The headline. Aim for under 60 characters. Plain text, no Markdown. |
| `body` | yes | 100,000 chars | The post in Markdown (see below). Don't repeat the title as a heading. |
| `excerpt` | recommended | 300 chars | One or two sentences, 120 to 155 characters. Shown on the blog page and under the title in Google. |
| `category` | no | 60 chars | A short topic, e.g. `Swing Path`, `Practice Plans`, `Short Game`. Reuse existing ones from the list endpoint. |
| `slug` | no | 100 chars | The web address after `/blog/`. Made from the title if left out. Lowercase words joined by hyphens. If it's taken, `-2`, `-3`... is added and the reply says so. |
| `cover_image_url` | no | https URL | The main photo. It's downloaded and stored on our side. |
| `publish` | no | `true`/`false` | Ask to publish right away. Only takes effect if auto-publish is on; otherwise the post is a draft and the reply includes a `note`. |

Reply (`201`):

```json
{
  "id": "…",
  "slug": "how-to-fix-a-slice",
  "title": "How to Fix a Slice",
  "status": "draft",
  "url": "https://www.dominusgolf.com/blog/how-to-fix-a-slice",
  "review_url": "https://www.dominusgolf.com/account/blog",
  "published_at": null,
  "updated_at": "2026-12-09T15:00:47.545Z",
  "note": "Saved as a draft. …"
}
```

### Update a post: `PATCH /api/blog/posts/<slug>`

Send only the fields you're changing (same fields as create). To remove the
cover photo send `"cover_image_url": null`. `"publish": false` unpublishes.
Returns the same shape as create, or `404` if there's no post at that address.

### Store an image: `POST /api/blog/images`

Send `{ "url": "https://…" }` to copy an image from the web, or
`{ "data_base64": "…", "content_type": "image/png" }` to upload one you made.
Returns `{ "url": "…" }`. Use that URL in the body as `![description](url)` or
as `cover_image_url`. JPEG, PNG, WebP, GIF or AVIF, under 8 MB.

You don't have to call this first for web images: any `https://` image in the
body or in `cover_image_url` is copied automatically when you create or update
the post. Use it for images you generated yourself.

### Errors

Errors return `{ "error": "message" }`. A `400` message says exactly what to fix
(a missing title, an image that's too big, an `http://` image). `401` means the
key is wrong or missing. On a `500`, wait and retry once; don't resend a create
that may have gone through: list posts first to check.

## Formatting: the Markdown the site understands

Only these work. Anything else shows up as plain text.

```markdown
## A section heading
### A smaller heading

A paragraph. Leave a blank line between paragraphs. Lines next to each other
with no blank line between them join into one paragraph.

**bold** and *italic*

- a bullet point
- another one

1. a numbered step
2. the next step

> A pull quote, on its own line.

[link text](/product/tour-pure-men)
[link to another site](https://example.com)

![A short description of the photo](https://…)
```

- The title is shown as the page's main heading, so start the body with text or
  a `##` section, not with the title. A `#` heading is shown as a `##`.
- Put each image on its own line, with a blank line above and below. The text in
  the square brackets is shown as the caption and read by screen readers, so
  describe what's in the photo.
- No HTML, tables, code blocks or embedded videos: they won't render.

### Useful links on the site

Link to these where they genuinely help the reader:

| Page | Path |
|---|---|
| Tour Pure training guide | `/tour-pure-guide` |
| Feel Right Band guide | `/feel-right-band-guide` |
| Golf training for beginners | `/beginners` |
| Training systems (shop) | `/shop/training-system` |
| Tour Pure Men / Women / Jr | `/product/tour-pure-men`, `/product/tour-pure-women`, `/product/tour-pure-jr` |
| Feel Right Band | `/product/feel-right-band` |
| Laser Path Trainer | `/product/laser-path-trainer` |
| Tour Pure vs Orange Whip | `/tour-pure-vs-orange-whip` |
| Safety disclaimer | `/safety-disclaimer` |

Every post already ends with a "Train with Tour Pure" link to the shop, so you
don't need to add a closing sales pitch.

## What a post may and may not say

These posts go out under the Dominus Golf name. A person may publish them
without rewriting, so write what you'd be comfortable seeing live.

- **No made-up facts.** No invented statistics, studies, survey results,
  quotes, customer stories, testimonials, star ratings or tour-player
  endorsements. If you don't have a real source, leave it out.
- **No made-up people.** Don't name a coach, pro or reviewer, and don't write
  "our coaches say", unless the brief you were given names them and what they said.
- **No promises about results.** Don't say a product or drill will take strokes
  off, add yards or fix a swing in a set time. Say what a drill trains and what
  to feel for.
- **Product facts only from the site.** Prices, sizes, weights, what's in a
  bundle and what a product does: check the product page. Prices and stock
  change, so prefer not to quote prices at all.
- **Safety.** Tour Pure is weighted: say to use it at controlled speed
  (50-75%), warm up first, and clear a space of at least 4 x 4 feet, indoors or
  out. Link to `/safety-disclaimer` when a post has someone swing Tour Pure.
- **How to describe Tour Pure** (Jay, 12 Dec 2026). It is a *golf training
  system*, never a "trainer", "swing trainer" or "weighted club". It teaches
  swing path, swing plane and clubface position. It has **five uses: putting, full
  swing, chipping, weighted system and molded grip training** - list all five
  or none. Never write "5-in-1" (Jay, 28 Dec 2026: it reads as a gadget). The crossbar reads TOUR for the clubface (square, open, closed) and
  PURE for the swing **plane** (on plane, steep, flat) - not the swing path.
- **Not medical advice.** For pain or injury, tell readers to see a qualified
  professional. Don't diagnose or prescribe.
- **Be useful first.** Answer the reader's question in the first paragraph, then
  explain. Drills should say what they fix, how to do them, how many reps, and
  the common mistake. Mention Tour Pure where it genuinely fits, as one option
  among the drills, not in every paragraph.
- **Plain, direct English.** Short sentences, no filler, no clickbait titles.
- **One post per topic.** List posts first; update an existing post with `PATCH`
  instead of writing a near-duplicate.

## Example

```bash
curl -s https://dominus-golf-backend.jaymoore.workers.dev/api/blog/posts \
  -H "Authorization: Bearer $BLOG_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Three Drills to Stop Coming Over the Top",
    "excerpt": "Why an over-the-top move causes pulls and slices, and three simple drills to start the downswing from the ground up.",
    "category": "Swing Path",
    "body": "An over-the-top swing starts down with the shoulders instead of the lower body...\n\n## The step drill\n\n1. Address the ball with your feet together.\n2. ...",
    "cover_image_url": "https://example.com/photo.jpg"
  }'
```
