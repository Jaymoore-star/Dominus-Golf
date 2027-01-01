import { waitlistModel } from '../../../lib/waitlist';
import React from 'react';
import { Link } from '@tanstack/react-router';
import { href } from '../../../lib/routerLinks';
import { Star, Minus, Plus, Loader2, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Product } from '../../../data/products';
import { useWishlist } from '../../../store/wishlistStore';
import { useProductReviews } from '../../../hooks/useProductReviews';
import { displayProductName } from '../../../lib/productName';

/** Which /waitlist list an out-of-stock Tour Pure model or bundle belongs to (null: neither). */

interface ProductInfoProps {
  product: Product;
  quantity: number;
  setQuantity: (q: number) => void;
  selectedVariant: string;
  setSelectedVariant: (v: string) => void;
  handleAddToCart: () => void;
  handleBuyNow: () => void;
  isBuyingNow: boolean;
  addedEffect: boolean;
  scrollToReviews: (e: React.MouseEvent) => void;
}

export function ProductInfo({
  product,
  quantity,
  setQuantity,
  selectedVariant,
  setSelectedVariant,
  handleAddToCart,
  handleBuyNow,
  isBuyingNow,
  addedEffect,
  scrollToReviews,
}: ProductInfoProps) {
  const { isWishlisted, toggle } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  // Tour Pure models and bundles (all physical; the free PDF comes with each).
  const isTrainingSystem = product.category === 'training-system';

  /* Tour Pure Men (Jay, 28 Dec 2026): the guarantee sits under the price, and the badge and
     Key Features box are left out because the page below says the same things once. */
  const isTourPureMen = product.id === 'tour-pure-men';

  const { summary } = useProductReviews(product.id);
  const ratingValue = summary?.average;
  const ratingCount = summary?.count ?? 0;

  const handleToggleWishlist = () => {
    toggle(product.id);
    toast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: '♥',
    });
  };

  return (
    <div className="lg:pt-2">
      {product.badge && (
        <div className="inline-block mb-3 px-3 py-1 bg-accent text-neutral-900 font-sans font-semibold text-[10px] tracking-widest uppercase">
          {product.badge}
        </div>
      )}

      {product.subcategory && (
        <p className="font-sans text-[11px] font-medium tracking-widest uppercase text-muted-foreground mb-2">
          {product.subcategory}
        </p>
      )}

      {/* The h1 uses `seoTitle` where a product has one — it is the heading
          Google weights most, and `name` alone carries none of the terms anyone
          searches for. Still run through displayProductName(), which strips the
          trailing "(Men's)" / "(Women's)": `subcategory` renders directly above
          this line, so the suffix would only repeat what is already on screen.
          The <title> tag keeps it, since there it is the only thing separating
          the two versions of the same shirt at the same price. */}
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
        {displayProductName(product.seoTitle ?? product.name)}
      </h1>

      {/* Rating, from real customer reviews only — nothing shows until someone
          writes one. Shares its query with the review section below, so the two
          can never disagree. */}
      {ratingValue !== undefined && ratingCount > 0 && (
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(ratingValue)
                    ? 'fill-accent text-accent'
                    : 'text-border fill-border'
                }
              />
            ))}
          </div>
          <a
            href="#reviews"
            onClick={scrollToReviews}
            className="font-sans text-sm text-muted-foreground hover:text-accent transition-colors underline underline-offset-4"
          >
            {ratingValue} ({ratingCount.toLocaleString()}{' '}
            {ratingCount === 1 ? 'review' : 'reviews'})
          </a>
        </div>
      )}

      {/* Price */}
      <div className={`flex items-baseline gap-3 ${isTrainingSystem ? 'mb-3' : 'mb-6 pb-6 border-b border-border'}`}>
        <span className="font-sans text-2xl font-bold text-foreground">
          ${product.price.toFixed(2)}
        </span>
        {product.compareAtPrice && (
          <span className="font-sans text-sm text-muted-foreground line-through">
            ${product.compareAtPrice.toFixed(2)}
          </span>
        )}
        {product.compareAtPrice && (
          <span className="font-sans text-xs font-semibold text-destructive">
            Save ${(product.compareAtPrice - product.price).toFixed(2)}
          </span>
        )}
        {product.separatePrice && (
          <span className="font-sans text-sm text-muted-foreground">
            ${product.separatePrice.toFixed(2)} if bought separately
          </span>
        )}
      </div>

      {/* Every Tour Pure and bundle that can be bought today (the guarantee covers them all,
          see ShippingPolicyPage). Added to the bundle 31 Dec 2026. */}
      {isTrainingSystem && product.inStock !== false && (
        <p className="font-sans text-base font-semibold text-foreground mb-2">30-day money-back guarantee</p>
      )}

      {/* A user test (12 Dec 2026) asked "is this in person or not in person?" -
          "training system" can read as coaching. Say plainly it is a product
          that ships, right under the price. */}
      {isTrainingSystem && (
        <p className="font-sans text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
          Physical product · Ships to your door · Free 90-day PDF guide included
        </p>
      )}

      {/* Variants - new shape: { label, options[] } */}
      {product.variants && product.variants.length > 0 && (
        <div className="mb-6">
          {product.variants.map((variant) => (
            <div key={variant.label} className="mb-4">
              <p className="font-sans text-xs font-semibold tracking-widest uppercase text-foreground mb-3">
                {variant.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {variant.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariant(opt)}
                    className={`px-4 py-2 font-sans text-sm border transition-colors ${
                      selectedVariant === opt
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border text-foreground hover:border-foreground'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quantity */}
      <div className="mb-6">
        <p className="font-sans text-xs font-semibold tracking-widest uppercase text-foreground mb-3">
          Quantity
        </p>
        <div className="flex items-center border border-border w-fit">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-11 h-11 flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="w-12 h-11 flex items-center justify-center font-sans font-semibold text-sm border-x border-border">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-11 h-11 flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Pre-order: payment is taken at checkout, so the page says so before
          the button rather than in the fine print. */}
      {product.inStock && (product.preorder || product.shipsIn) && (
        <div className="mb-4 border-l-4 border-accent bg-accent/5 px-4 py-3">
          <p className="font-sans text-sm font-semibold text-foreground">
            {product.preorder ? 'Pre-order' : `Ships within ${product.shipsIn}`}
          </p>
          <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
            {!product.preorder
              ? 'This one takes a little longer to ship than our other products.'
              : product.shipsIn
              ? `Order now and it ships within ${product.shipsIn}.`
              : 'Order now and we will ship as soon as stock arrives.'}{' '}
            Payment is taken at checkout.
          </p>
        </div>
      )}

      {/* Add to Cart */}
      <div className="space-y-4">
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-4 font-sans font-semibold text-sm tracking-widest uppercase transition-colors duration-200 ${
            addedEffect
              ? 'bg-accent text-accent-foreground'
              : product.inStock
              ? 'btn-primary-black'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {!product.inStock
            ? (product.badge?.startsWith('Coming') ? product.badge : 'Out of Stock')
            : addedEffect
            ? 'Added to Bag'
            : 'Add to Bag'}
        </button>

        {/* Out of stock: point Tour Pure shoppers at the restock waitlist
            instead of a dead end. ?model= preselects the matching list. */}
        {!product.inStock && waitlistModel(product.id) && (
          <Link
            to={href(`/waitlist?model=${waitlistModel(product.id)}`)}
            className="block w-full py-4 font-sans font-semibold text-sm tracking-widest uppercase text-center btn-outline-dark transition-colors duration-200"
          >
            Join the Waitlist
          </Link>
        )}

        {product.inStock && (
          <button
            onClick={handleBuyNow}
            disabled={isBuyingNow}
            className="block w-full py-4 font-sans font-semibold text-sm tracking-widest uppercase text-center btn-outline-dark transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isBuyingNow ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Preparing…
              </>
            ) : (
              product.preorder ? 'Pre-Order Now' : 'Buy Now'
            )}
          </button>
        )}

        <button
          onClick={handleToggleWishlist}
          aria-pressed={wishlisted}
          className={`w-full py-4 font-sans font-semibold text-sm tracking-widest uppercase transition-colors duration-200 flex items-center justify-center gap-2 border ${
            wishlisted
              ? 'border-accent text-accent hover:bg-accent/10'
              // Hovering an unsaved one previews the gold saved state, so the
              // hover doubles as a hint at what the click does.
              : 'border-border text-foreground hover:border-accent hover:text-accent hover:bg-accent/10'
          }`}
        >
          <Heart
            size={14}
            className={wishlisted ? 'fill-accent text-accent' : ''}
          />
          {wishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
        </button>

        {/* Shopify-style Trust Info */}
        {!isTourPureMen && <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Star size={14} className="fill-accent" />
            </div>
            <span className="font-sans text-[10px] font-semibold tracking-wider uppercase text-muted-foreground">
              Premium Quality
            </span>
          </div>
          
        </div>}
      </div>

      {/* Feature Highlights */}
      {isTourPureMen ? <div className="mb-8" /> : <div className="mb-8 p-5 bg-muted">
        <p className="font-sans text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-3">
          Key Features
        </p>
        <ul className="space-y-2">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-center gap-2.5">
              <span className="w-1 h-1 bg-accent shrink-0" />
              <span className="font-sans text-sm text-foreground">{feat}</span>
            </li>
          ))}
        </ul>
      </div>}
    </div>
  );
}
