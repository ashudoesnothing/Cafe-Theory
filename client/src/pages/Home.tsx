import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Flame,
  Coffee,
  Tag,
} from 'lucide-react';
import { toast } from 'sonner';
import { productApi, offerApi } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Offer, Product } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { OfferCard } from '../components/products/OfferCard';

const CATEGORY_SHORTCUTS = [
  {
    name: 'Beverages',
    subtitle: 'Espressos, lattes, milkshakes and refreshing drinks.',
    to: '/menu?category=hot-coffee',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Snacks',
    subtitle: 'Fries, momos and savoury bites.',
    to: '/menu?category=snacks',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Desserts',
    subtitle: 'Brownies, cupcakes and sweet treats.',
    to: '/menu?category=desserts',
    image:
      'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=500&auto=format&fit=crop&q=80',
  },
];

const CAFE_GALLERY = [
  {
    title: 'Morning Espresso Bar',
    caption: 'Dialed-in single-origin extractions every morning.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&auto=format&fit=crop&q=80',
  },
  {
    title: '20-Hour Cold Brew',
    caption: 'Slow-steeped for natural cocoa sweetness and clarity.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=700&auto=format&fit=crop&q=80',
  },
  {
    title: 'Warm Café Atmosphere',
    caption: 'Built for unhurried conversations and quiet focus.',
    image:
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&auto=format&fit=crop&q=80',
  },
];

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="card-brutal overflow-hidden bg-white animate-pulse"
        >
          <div className="aspect-[4/3] bg-soft-lavender/60 border-b-2 border-deep-espresso/20" />
          <div className="p-4 space-y-3">
            <div className="h-5 w-2/3 bg-soft-lavender rounded" />
            <div className="h-3 w-full bg-warm-ivory rounded" />
            <div className="h-3 w-4/5 bg-warm-ivory rounded" />
            <div className="pt-2 flex justify-between items-center">
              <div className="h-6 w-14 bg-soft-lavender rounded" />
              <div className="h-8 w-24 bg-soft-lavender rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function OffersSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          className="card-brutal h-44 bg-white animate-pulse flex overflow-hidden"
        >
          <div className="w-40 bg-soft-lavender/60 border-r-2 border-deep-espresso/20" />
          <div className="flex-1 p-5 space-y-3">
            <div className="h-6 w-1/2 bg-soft-lavender rounded" />
            <div className="h-3 w-full bg-warm-ivory rounded" />
            <div className="h-8 w-28 bg-soft-lavender rounded-lg mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}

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
        setFeatured(featuredData.slice(0, 4));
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
    <div className="space-y-14">
      {/* 1. Brand Hero — Visual Centerpiece */}
      <section className="relative overflow-hidden bg-soft-lavender border-3 border-deep-espresso rounded-2xl shadow-brutal-lg p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-caramel border-2 border-deep-espresso rounded-lg shadow-brutal-sm text-xs font-extrabold uppercase tracking-wider text-deep-espresso">
              <Sparkles className="w-3.5 h-3.5" />
              Specialty Coffee House
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-deep-espresso leading-[1.06] tracking-tight">
              Good Coffee.
              <span className="block text-rich-plum mt-1">Better Mood.</span>
            </h1>

            <p className="font-sans text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-muted-brown">
              SIP • RELAX • REPEAT
            </p>

            <p className="font-sans text-sm sm:text-base text-deep-espresso/85 max-w-lg leading-relaxed">
              Small-batch single-origin espressos, 20-hour cold brews, and warm
              artisan bakes — crafted with patience and served fresh at Cup Theory.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="btn-primary px-7 py-3.5 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-espresso"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              <Link
                to="/orders"
                className="btn-secondary px-6 py-3.5 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum"
              >
                Track Orders
              </Link>
            </div>
          </div>

          {/* Hero Coffee Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square max-h-[380px] w-full rounded-2xl border-3 border-deep-espresso shadow-brutal overflow-hidden bg-caramel/20 group">
              {!heroImgError ? (
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop&q=85"
                  alt="Artisan latte art at Cup Theory"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-caramel/30 font-display text-2xl font-bold text-deep-espresso">
                  CUP THEORY
                </div>
              )}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-warm-ivory/92 backdrop-blur-[2px] border-2 border-deep-espresso rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-brown">
                    House Signature
                  </p>
                  <p className="font-display text-sm font-bold text-deep-espresso">
                    100% Arabica Single-Origin
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-rich-plum text-white text-[10px] font-extrabold rounded border border-deep-espresso">
                  FRESH
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Browse by Craving — Category Showcase */}
      <section aria-label="Browse by Category" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-brown mb-1">
              Curated Chapters
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-espresso">
              Browse by Craving
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-xs sm:text-sm font-bold text-rich-plum hover:underline inline-flex items-center gap-1"
          >
            All categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory sm:grid sm:grid-cols-3 gap-4 pb-2 sm:pb-0">
          {CATEGORY_SHORTCUTS.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="min-w-[250px] sm:min-w-0 snap-start bg-white border-2 border-deep-espresso rounded-xl shadow-brutal-sm hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-[2px] active:translate-y-[2px] active:shadow-brutal-active transition-all p-4 flex items-center gap-4 group h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum"
            >
              <div className="w-20 h-20 rounded-xl border-2 border-deep-espresso overflow-hidden bg-soft-lavender shrink-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold text-deep-espresso group-hover:text-rich-plum transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted-brown line-clamp-2 mt-1 leading-snug">
                  {cat.subtitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-deep-espresso shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. The Good Stuff — Curated Catalogue Picks */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rich-plum mb-1">
              <Flame className="w-4 h-4" />
              Barista&apos;s Selection
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-deep-espresso">
              The Good Stuff
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-sm font-bold text-rich-plum hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1"
          >
            View Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <ProductGridSkeleton />
        ) : featured.length === 0 ? (
          <div className="card-brutal p-8 text-center bg-white space-y-3">
            <Coffee className="w-8 h-8 text-rich-plum mx-auto" />
            <p className="font-display text-xl font-bold text-deep-espresso">
              No featured items right now
            </p>
            <Link to="/menu" className="btn-primary px-5 py-2.5 text-sm">
              Explore Full Menu
            </Link>
          </div>
        ) : (
          <div className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-2 sm:pb-0">
            {featured.map((product) => (
              <div
                key={product.id}
                className="min-w-[270px] sm:min-w-0 snap-start flex"
              >
                <div className="w-full">
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddProduct}
                    onSelectProduct={setSelectedProduct}
                    isBestSeller={Boolean(product.isBestSeller)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Offers & Combos */}
      <section className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-caramel mb-1">
            <Sparkles className="w-4 h-4" />
            Curated Pairings
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-deep-espresso">
            Offers &amp; Combos
          </h2>
        </div>

        {isLoading ? (
          <OffersSkeleton />
        ) : offers.length === 0 ? (
          <div className="bg-white border-2 border-deep-espresso rounded-xl shadow-brutal-sm p-8 text-center space-y-2">
            <Tag className="w-7 h-7 text-caramel mx-auto" />
            <p className="font-display text-xl font-bold text-deep-espresso">
              No active offers at the moment
            </p>
            <p className="text-xs text-muted-brown">
              Check back soon or browse our full menu for freshly brewed picks.
            </p>
          </div>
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

      {/* 5. Brand Story — Our Coffee Philosophy */}
      <section
        aria-label="Our Coffee Philosophy"
        className="bg-deep-espresso text-warm-ivory border-3 border-deep-espresso rounded-2xl shadow-brutal p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-block px-3 py-1 rounded-md bg-caramel text-deep-espresso text-xs font-extrabold uppercase tracking-widest">
            Our Coffee Philosophy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black leading-tight">
            Slow-Roasted Craft,
            <span className="block text-soft-lavender">Served Without Shortcuts.</span>
          </h2>
          <p className="text-sm sm:text-base text-warm-ivory/80 leading-relaxed max-w-xl">
            Every cup at Cup Theory starts with ethically sourced single-origin
            Arabica beans, dialed in each morning for sweetness and balance. No
            syrup-heavy shortcuts — just honest espresso, cold-steeped patience,
            and warm kitchen pairings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {[
              { title: 'Single-Origin', desc: '100% Arabica roasted fresh' },
              { title: '20-Hour Steep', desc: 'Smooth, low-acid cold brew' },
              { title: 'Made to Order', desc: 'Prepared fresh per ticket' },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="p-3.5 rounded-xl border border-warm-ivory/20 bg-white/5"
              >
                <p className="font-display font-bold text-caramel text-base">
                  {pillar.title}
                </p>
                <p className="text-xs text-warm-ivory/75 mt-1">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-2xl border-2 border-caramel overflow-hidden bg-warm-ivory/10">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&auto=format&fit=crop&q=80"
              alt="Pour-over and espresso craft at Cup Theory"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Café Experience Gallery */}
      <section aria-label="The Cup Theory Experience" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-brown mb-1">
              Inside the Café
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-espresso">
              The Cup Theory Experience
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-sm font-bold text-rich-plum hover:underline inline-flex items-center gap-1"
          >
            Order from the bar <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAFE_GALLERY.map((card) => (
            <article
              key={card.title}
              className="bg-white border-2 border-deep-espresso rounded-xl shadow-brutal-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] border-b-2 border-deep-espresso overflow-hidden bg-soft-lavender/30">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-bold text-deep-espresso">
                  {card.title}
                </h3>
                <p className="text-xs text-muted-brown mt-1 leading-relaxed">
                  {card.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddProduct}
      />
    </div>
  );
}
