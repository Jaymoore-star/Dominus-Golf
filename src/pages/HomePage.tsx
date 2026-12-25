import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import {
  HeroRange,
  TrustLine,
  SeeItReadings,
  ShopTourPure,
  WhereStarting,
  ComingSoonBand,
  // TruImpactBand,  // unpublished - TruImpact hidden until 8 Jan 2027
  // ShortGameBand,  // unpublished - TruImpact hidden until 8 Jan 2027
  TaughtBackwards,
  SeeFeelRepeat,
  ChampionsCompact,
  MyCoachBand,
  WearIt,
  RefuseToLoseCalm,
} from '../components/home/v2/HomeSections';

/*
 * Homepage rebuilt from the approved design (Jay, 22 Dec 2026). Section order
 * and rules are in the header of components/home/v2/HomeSections.tsx.
 * The previous sections (home/new/*) are kept, unused, in case one comes back.
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroRange />
        <TrustLine />
        <SeeItReadings />
        <ShopTourPure />
        <WhereStarting />
        <TaughtBackwards />
        <ComingSoonBand />
        {/* unpublished - TruImpact hidden until 8 Jan 2027:
        <ShortGameBand />
        <TruImpactBand /> */}
        <SeeFeelRepeat />
        <ChampionsCompact />
        <MyCoachBand />
        <WearIt />
        <RefuseToLoseCalm />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
