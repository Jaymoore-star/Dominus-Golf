import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { FeelRightBandOverview } from '../features/product/components/FeelRightBandOverview';
import { Link } from '@tanstack/react-router';
import { YouTubeCta } from '../components/YouTubeCta';

export function FeelRightBandGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <Link 
              to="/product/$id" 
              params={{ id: 'feel-right-band' }}
              className="font-sans text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
            >
              ← Back to Feel Right Band
            </Link>
          </div>

          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Golf Arm Connection and Wrist Drills: The Feel Right Band Guide
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Feel the position. See the fault. Where to wear the band for each check, and the setup that makes it read true.
            </p>
          </div>
          
          <FeelRightBandOverview />

          <YouTubeCta
            title="Watch the Feel Right Band drills"
            body="See where to wear the band for each check, and the towel-drill connection swing, on the Dominus Golf YouTube channel."
          />
        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
