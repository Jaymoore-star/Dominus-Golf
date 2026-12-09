import { Link } from '@tanstack/react-router';
import { href } from '../../lib/routerLinks';
import { EmailSignupForm } from '../marketing/EmailSignupForm';

/*
 * The guide and directory links below are here for a concrete reason, not to
 * pad the footer.
 *
 * A crawl of the rendered site on 17 Sep 2026 found `/beginners` and `/pros`
 * with **zero** inbound internal links anywhere — orphan pages. Both are in
 * `sitemap.xml` and both are indexable, and `/beginners` is one of the pages
 * docs/SEO.md §3 names as winnable. An orphan gets almost no crawl priority and
 * inherits no internal authority, which is very likely part of the 8 URLs
 * sitting in Search Console's "currently not indexed".
 *
 * They were not missing from the nav — the Navbar has them under a mega-menu.
 * But that menu only renders once it is opened, so the links exist in no
 * rendered HTML and a crawler never sees them. The footer renders on every
 * page, which is what makes it the right home for them.
 *
 * Deliberately folded into the existing groups rather than added as a sixth
 * "Learn" column: the grid below is sized for exactly five, and a sixth would
 * orphan one group on its own row at lg.
 */
const footerLinks = {
  'Training Systems': [
    { label: 'Tour Pure Men', href: '/product/tour-pure-men' },
    { label: 'Tour Pure Women', href: '/product/tour-pure-women' },
    { label: 'Tour Pure Jr', href: '/product/tour-pure-jr' },
    { label: 'Pro Path Bundle', href: '/product/tour-pure-pro-path-bundle-men' },
    { label: 'Shop All Systems', href: '/shop/training-system' },
    // /shop/all had no inbound link anywhere on the site (audit, 1 Oct 2026) -
    // the sitemap was the only way a crawler found it.
    { label: 'Shop All Products', href: '/shop/all' },
    { label: 'Tour Pure Training Guide', href: '/tour-pure-guide' },
    { label: 'Training for Beginners', href: '/beginners' },
    { label: 'Blog', href: '/blog' },
  ],
  'Apparel': [
    { label: "Men's Tees", href: '/shop/mens-gear' },
    // Pointed at the DOMINUS HER page while it was published; back to the
    // women's listing, which mirrors Men's Tees, while that page is
    // unpublished pending legal review.
    { label: "Women's Tees", href: '/shop/womens-gear' },
    { label: 'Shop All Apparel', href: '/shop/apparel' },
  ],
  'Accessories': [
    { label: 'Feel Right Band', href: '/product/feel-right-band' },
    { label: 'Laser Path Trainer', href: '/product/laser-path-trainer' },
    { label: 'Dominus Golf Towel', href: '/product/dominus-towel' },
    { label: 'The Ultimate Guide (Book)', href: '/product/mastering-the-game-book' },
    { label: 'Shop All Accessories', href: '/shop/accessories' },
    { label: 'Feel Right Band Guide', href: '/feel-right-band-guide' },
  ],
  Company: [
    { label: 'About Dominus Golf', href: '/about' },
    { label: 'Team Dominus Golf', href: '/about/team' },
    { label: 'Contact Us', href: '/about/contact' },
    { label: 'Careers', href: '/about/careers' },
    // { label: 'Development Grant', href: '/grant' },  // unpublished - hidden from customers
    // { label: 'DOMINUS HER', href: '/dominus-her' },  // unpublished pending legal review
    { label: 'Affiliate Program', href: '/affiliates' },
    { label: 'Sustainability', href: '/about/sustainability' },
    { label: 'Practice With Pros', href: '/pros' },
  ],
  Legal: [
    { label: 'Safety Disclaimer', href: '/safety-disclaimer' },
    { label: 'Shipping Policy', href: '/shipping-policy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
  ],
};

// Simple SVG social icons
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

function TwitterXIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="band-dark bg-primary text-primary-foreground">
      {/* Email list. First in the footer so it is the one thing on every page
          that asks a browsing visitor to stay in touch. */}
      <div className="border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="min-w-0">
            <h2 className="font-serif text-xl font-bold text-white">Get 10% off your first order</h2>
            <p className="mt-1.5 font-sans text-sm text-white/60">
              Join the list for new gear, training tips and members-only offers.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <EmailSignupForm source="footer" tone="dark" />
          </div>
        </div>
      </div>

      {/* Main Links Grid */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* 5 groups, so 5 columns at lg — a 4-col grid orphans Legal on its own row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              {/* h3, not h4. The page outline ran h1 -> h2 -> ... -> h4 here,
                  skipping a level, which an SEO audit flagged on 17 Sep 2026:
                  a broken outline is what Google reads to understand structure
                  and to pick featured-snippet content. The preceding heading is
                  always an h2 from the page body, so h3 is the correct rung.
                  Purely semantic - the size comes from the classes, so nothing
                  moves visually. */}
              <h3 className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-white mb-5">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={href(link.href)}
                      className="font-sans text-sm text-white/60 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand Statement */}
        <div className="mt-14 pt-10 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            {/* Logo + tagline */}
            <div>
              <div className="font-serif font-bold tracking-[0.22em] text-xl text-white mb-2">
                DOMINUS GOLF
              </div>
              <p className="font-sans text-xs text-white/40 max-w-xs leading-relaxed">
                Dominus Golf - premium equipment engineered for serious players.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { icon: <FacebookIcon />, label: 'Facebook', href: 'https://www.facebook.com/DominusGolf' },
                { icon: <InstagramIcon />, label: 'Instagram', href: 'https://www.instagram.com/dominus_golf/' },
                { icon: <YoutubeIcon />, label: 'YouTube', href: 'https://www.youtube.com/@DominusGolf' },
                { icon: <TwitterXIcon />, label: 'X / Twitter', href: 'https://x.com/GolfDominus' },
              ].map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white transition-colors duration-150"
                  >
                    {social.icon}
                  </a>
                ) : (
                  <button
                    key={social.label}
                    aria-label={social.label}
                    className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white transition-colors duration-150"
                  >
                    {social.icon}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Policy links live in the Legal column above. The buttons that used to sit
              here went nowhere — there is no privacy or cookie page to point them at. */}
          <p className="font-sans text-[11px] text-white/40 text-center sm:text-left">
            &copy; 2026 Dominus Golf. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
