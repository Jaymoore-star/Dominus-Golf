import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import {
  HeroRange,
  TrustLine,
  SeeItReadings,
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
        {/* The pain ("Stop guessing."), then the future they want in golfers' own words, then
            how they get there. Jay, 28 Dec 2026. */}
        <ChampionsCompact />
        <SeeItReadings />
        <TrainAtHome />
        <ShopTourPure />
        <WhereStarting />
        <TaughtBackwards />
        <ComingSoonBand />
        {/* unpublished - TruImpact hidden until its reveal:
        <ShortGameBand />
        <TruImpactBand /> */}
        <SeeFeelRepeat />
        <MyCoachBand />
        <WearIt />
        <RefuseToLoseCalm />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
