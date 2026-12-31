import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import {
  HeroRange,
  TrustLine,
  TrainAtHome,
  ShopTourPure,
  WhereStarting,
  ComingSoonBand,
  // TruImpactBand,  // unpublished - TruImpact hidden until its reveal
  // ShortGameBand,  // unpublished - TruImpact hidden until its reveal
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
        {/* Order from the Nike comparison (Jay, 31 Dec 2026): a line, a person swinging, the
            winners, the attitude, then the products. The Open/Closed/Steep/Flat lesson came off
            this page; it lives on the Tour Pure page and /tour-pure-readings. */}
        <SeeFeelRepeat />
        <ChampionsCompact />
        <RefuseToLoseCalm />
        <TrainAtHome />
        <ShopTourPure />
        <WhereStarting />
        <TaughtBackwards />
        <ComingSoonBand />
        {/* unpublished - TruImpact hidden until its reveal:
        <ShortGameBand />
        <TruImpactBand /> */}
        <MyCoachBand />
        <WearIt />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
