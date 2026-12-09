import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { products } from './src/data/products';
import { blogPosts } from './src/data/blog';
import { PAGE_SEO, SHOP_CATEGORIES, routeSourceFiles } from './src/lib/pageSeo';
import { SITE } from './src/lib/seo';
import { FILE_DATES } from './src/data/fileDates.generated';
import { buildMerchantFeed } from './src/lib/merchantFeed';

/**
 * Generates sitemap.xml from the live catalog, so a new product is listed for
 * search engines the moment it ships - no separate file to remember to update.
 *
 * Pages marked noindex in PAGE_SEO are excluded: listing a page in the sitemap
 * while telling robots not to index it sends Google contradictory signals.
 */
function sitemapPlugin(): Plugin {
  const buildDate = new Date().toISOString().slice(0, 10);

  /**
   * Last-changed date of the files backing a route, as YYYY-MM-DD.
   *
   * Stamping every URL with the build date - which is what this did - tells
   * Google all 36 pages changed on every deploy. Identical dates that all move
   * together are exactly the pattern Google treats as noise and ignores, so the
   * signal was worth nothing. Real per-page dates make it worth something.
   *
   * Read from the committed snapshot in data/fileDates.generated.ts rather than
   * by calling git here. Workers Builds clones shallowly, so a `git log` at
   * build time returns nothing in CI and every URL quietly fell back to the
   * build date - which shipped once before this was caught.
   *
   * Still falls back to the build date for a file with no entry yet, e.g. a
   * page added since the last `npm run seo:dates`.
   */
  const lastChanged = (files: string[]): string => {
    const dates = files
      .map((file) => FILE_DATES[file])
      .filter((date): date is string => Boolean(date));

    // A category page lists several catalog files; the newest edit is the one
    // that changed what a visitor sees.
    return dates.length ? dates.sort().at(-1)! : buildDate;
  };

  const build = () => {
    const urls: Array<{ loc: string; priority: string; lastmod: string }> = [];

    const add = (routePath: string, priority: string) => {
      urls.push({
        loc: `${SITE.url}${routePath}`,
        priority,
        lastmod: lastChanged(routeSourceFiles(routePath)),
      });
    };

    for (const [routePath, meta] of Object.entries(PAGE_SEO)) {
      if ('noindex' in meta && meta.noindex) continue;
      add(routePath, routePath === '/' ? '1.0' : '0.7');
    }

    for (const category of Object.keys(SHOP_CATEGORIES)) {
      add(`/shop/${category}`, '0.8');
    }

    for (const product of products) {
      add(`/product/${product.id}`, '0.9');
    }

    // A post carries its own date, which is more accurate than the file's:
    // blog.ts holds every post, so its git date moves whenever any one changes.
    for (const post of blogPosts) {
      urls.push({
        loc: `${SITE.url}/blog/${post.slug}`,
        priority: '0.7',
        lastmod: post.updated ?? post.published,
      });
    }

    const body = urls
      .map(
        ({ loc, priority, lastmod }) =>
          `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
      )
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  };

  return {
    name: 'dominus-sitemap',

    // Serve it in dev too, so the output can be checked without a full build.
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== '/sitemap.xml') return next();
        res.setHeader('Content-Type', 'application/xml');
        res.end(build());
      });
    },

    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(outDir)) return;
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), build(), 'utf8');
      console.log('  \x1b[32m✓\x1b[0m sitemap.xml generated');
    },
  };
}

/**
 * Writes the Google Merchant Center feed, so the catalogue can appear in
 * Shopping's free listings. Same reasoning as the sitemap: generated from the
 * live product data, so there is no separate file to keep in step.
 */
function merchantFeedPlugin(): Plugin {
  return {
    name: 'dominus-merchant-feed',

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== '/google-merchant.xml') return next();
        res.setHeader('Content-Type', 'application/xml');
        res.end(buildMerchantFeed());
      });
    },

    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(outDir)) return;
      fs.writeFileSync(path.join(outDir, 'google-merchant.xml'), buildMerchantFeed(), 'utf8');
      console.log('  \x1b[32m✓\x1b[0m google-merchant.xml generated');
    },
  };
}


/**
 * Writes one static HTML file per route, with that route's real title, meta,
 * Open Graph and JSON-LD baked into the <head>.
 *
 * Why this exists: the app is client-rendered, so its per-route SEO only appears
 * after JavaScript runs. Google executes JS, but social link unfurlers do not -
 * Facebook, WhatsApp, LinkedIn and iMessage read the raw HTML and stop. Before
 * this, every shared link showed the same generic sitewide card no matter which
 * product it pointed at.
 *
 * This is deliberately NOT server-side rendering. Only the <head> is generated;
 * the <body> stays the empty #root div and the app boots normally. That keeps it
 * to a build step with no runtime behaviour change, and avoids auditing every
 * component for SSR safety (Three.js, framer-motion and the localStorage-backed
 * cart would all need work). Unfurlers only ever read the head, so they get
 * everything they need; users get the identical app they had before.
 *
 * Runs in closeBundle, after Vite has written dist/index.html, so each route
 * inherits the real hashed asset tags by copying that file rather than
 * reconstructing it.
 */
/**
 * `npm run build` runs this config TWICE:
 *
 *   1. the client build     -> dist/
 *   2. `--ssr src/entry-ssr.tsx` -> .ssr-build/, which scripts/prerender.mjs
 *      then imports to render each route's <body> into dist/
 *
 * Hence the `isSsrBuild` branching. Both plugins below emit files into dist/
 * and belong to pass 1 only; running them in pass 2 would either fail (no
 * dist/index.html yet) or overwrite good output with a half-built copy.
 */
export default defineConfig(({ isSsrBuild }) => ({
  plugins: isSsrBuild ? [react()] : [react(), sitemapPlugin(), merchantFeedPlugin()],
  build: {
    // The SSR bundle is a build-time tool, never deployed. Copying public/ into
    // it duplicated 2.6 MB of images on every build for nothing.
    copyPublicDir: !isSsrBuild,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    strictPort: true,
    host: true,
    allowedHosts: true,
  },
}));
