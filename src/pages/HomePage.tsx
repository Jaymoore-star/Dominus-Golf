import { Navbar } from '../components/layout/Navbar';
import { HomeVideo } from '../components/home/new/HomeVideo';
import { WhySection } from '../components/home/new/WhySection';
import { SystemSection } from '../components/home/new/SystemSection';
import { PrincipleSection } from '../components/home/new/PrincipleSection';
import { ResultsSection } from '../components/home/new/ResultsSection';
import { ChampionsSection } from '../components/home/new/ChampionsSection';
import { RefuseToLoseSection } from '../components/home/new/RefuseToLoseSection';
import { AffiliateSection } from '../components/home/new/AffiliateSection';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';

export function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* The page's one H1 is now VISIBLE and carries the positioning line
            (Jay, 12 Dec 2026): "Tour Pure: the 5-in-1 golf training system that also teaches path, plane
            and clubface position." It sits at the top of WhySection, the first
            text band under the video. The old sr-only H1 ("Your at-home and
            on-range golf workout") was hidden text that shared no words with
            the title - see docs/SEO.md §3f. */}
        <HomeVideo
          priority
          poster="/images/swing-sequence-poster.webp"
          small="/videos/swing-sequence-v3-480.mp4"
          large="/videos/swing-sequence-v3.mp4"
          label="Golfer's swing sequence, from address through the finish"
          captions={['See it.', 'Feel it.', 'Repeat it.']}
        />
        <WhySection />
        <SystemSection />
        <PrincipleSection />
        <ResultsSection />
        <ChampionsSection />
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
