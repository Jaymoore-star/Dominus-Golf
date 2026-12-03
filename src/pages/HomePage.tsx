import { Navbar } from '../components/layout/Navbar';
import { NewHeroSection } from '../components/home/new/NewHeroSection';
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
        <NewHeroSection />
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
