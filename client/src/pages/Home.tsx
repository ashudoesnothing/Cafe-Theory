import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Flame } from 'lucide-react';
import { toast } from 'sonner';
import { productApi, offerApi } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Offer, Product } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { OfferCard } from '../components/products/OfferCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    let active = true;
    Promise.all([productApi.getFeatured(), offerApi.getAll()])
      .then(([featuredData, offersData]) => {
        if (!active) return;
        setFeatured(featuredData);
        setOffers(offersData);
      })
      .catch(() => {
        if (active) toast.error('Could not load featured menu items');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAddProduct = async (product: Product, quantity = 1) => {
    try {
      await addItem(product.id, quantity);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add to cart');
    }
  };

  const handleAddOffer = async (offer: Offer) => {
    if (!offer.productId) {
      toast.info('Explore our Combos in the menu to order this deal!');
      return;
    }
    try {
      await addItem(offer.productId, 1);
      toast.success(`${offer.name} added to cart!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add combo');
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-soft-lavender border-3 border-deep-espresso rounded-2xl shadow-brutal-lg p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-caramel border-2 border-deep-espresso rounded-lg shadow-brutal-sm text-xs font-extrabold uppercase tracking-wider text-deep-espresso">
              <Sparkles className="w-3.5 h-3.5" />
              Freshly Roasted Daily
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-deep-espresso leading-[1.08] tracking-tight">
              Good Coffee.
              <span className="block text-rich-plum mt-1">Better Mood.</span>
            </h1>

            <p className="font-sans text-sm sm:text-base font-bold tracking-[0.28em] uppercase text-muted-brown">
              SIP • RELAX • REPEAT
            </p>

            <p className="font-sans text-sm sm:text-base text-deep-espresso/85 max-w-lg leading-relaxed">
              Crafted single-origin espressos, slow-steeped cold brews, and warm
              artisan bakes — made to order at Cup Theory.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/menu" className="btn-primary px-7 py-3.5 text-base">
                Explore Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/orders" className="btn-secondary px-6 py-3.5 text-base">
                Track Orders
              </Link>
            </div>
          </div>

          {/* Hero Coffee Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl border-3 border-deep-espresso shadow-brutal overflow-hidden bg-caramel/20">
              {!heroImgError ? (
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop&q=85"
                  alt="Artisan latte art at Cup Theory"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-caramel/30 font-display text-2xl font-bold text-deep-espresso">
                  CUP THEORY
                </div>
              )}
              <div className="absolute bottom-4 left-4 right-4 bg-warm-ivory/95 border-2 border-deep-espresso rounded-xl p-3 shadow-brutal-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-brown">
                    House Signature
                  </p>
                  <p className="font-display font-bold text-deep-espresso">
                    100% Arabica Single-Origin
                  </p>
                </div>
                <span className="px-2.5 py-1 bg-rich-plum text-white text-xs font-extrabold rounded-md border border-deep-espresso">
                  FRESH
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers — The Good Stuff */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rich-plum mb-1">
              <Flame className="w-4 h-4" />
              Customer Favourites
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
              The Good Stuff
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-sm font-bold text-rich-plum hover:underline inline-flex items-center gap-1"
          >
            View full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <LoadingSpinner label="Loading best sellers..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddProduct}
                onSelectProduct={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Offers & Combos */}
      <section className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-caramel mb-1">
            <Sparkles className="w-4 h-4" />
            Curated Pairings
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
            Offers &amp; Combos
          </h2>
        </div>

        {isLoading ? (
          <LoadingSpinner label="Loading offers..." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                onAddToCart={handleAddOffer}
              />
            ))}
          </div>
        )}
      </section>
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddProduct}
      />
    </div>
  );
}
