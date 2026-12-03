import { Navbar } from '../components/layout/Navbar';
import { HomeVideo } from '../components/home/new/HomeVideo';
import { WhySection } from '../components/home/new/WhySection';
import { SystemSection } from '../components/home/new/SystemSection';
import { PrincipleSection } from '../components/home/new/PrincipleSection';
import { ResultsSection } from '../components/home/new/ResultsSection';
import { RefuseToLoseSection } from '../components/home/new/RefuseToLoseSection';
import { AffiliateSection } from '../components/home/new/AffiliateSection';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';

export function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* The "Your at-home and on-range golf workout" hero block came off the
            page (Jay, 3 Dec 2026); NewHeroSection.tsx is kept for a restore.
            Its headline stays as a visually hidden H1: the page still needs
            one for search engines and screen readers, and changing it would
            be an SEO change on its own (docs/SEO.md). */}
        <h1 className="sr-only">Your at-home and on-range golf workout</h1>
        <HomeVideo
          priority
          poster="/images/swing-sequence-poster.webp"
          small="/videos/swing-sequence-v2-480.mp4"
          large="/videos/swing-sequence-v2.mp4"
          label="Golfer's swing sequence, from address through the finish"
        />
        <HomeVideo
          poster="/images/tour-pure-swing-poster.webp"
          small="/videos/tour-pure-swing-480.mp4"
          large="/videos/tour-pure-swing.mp4"
          label="Golfer swinging through impact inside a ring of light"
        />
        <WhySection />
        <SystemSection />
        <PrincipleSection />
        <ResultsSection />
        {/* Affiliate sits here, not last: the page now closes on the
            full-bleed "Refuse to Lose" photo band, and two dark bands in a row
            above the footer would merge into one block. */}
        <AffiliateSection />
        <RefuseToLoseSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
