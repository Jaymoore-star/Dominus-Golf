import { Link } from '@tanstack/react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { FaqList } from '../components/FaqList';
import { FAQS } from '../data/faqs';

export function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="band-dark bg-primary text-primary-foreground py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.35em] uppercase text-accent mb-4">
            Help
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="font-sans text-sm text-white/55 mt-5 max-w-xl mx-auto leading-relaxed">
            Tour Pure, sizing, shipping and returns.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <FaqList items={FAQS} />
        <p className="mt-12 text-center font-sans text-sm text-muted-foreground">
          Still have a question?{' '}
          <Link to="/about/contact" className="font-semibold text-accent hover:underline">
            Contact us
          </Link>
          {' '}and we will reply within 1 business day.
        </p>
      </div>

      <Footer />
      <CartDrawer />
    </div>
  );
}
