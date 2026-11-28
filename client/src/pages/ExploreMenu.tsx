import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Coffee, X } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { productApi } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Category, Product } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';

export default function ExploreMenu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState<string>(initialSearch);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addItem = useCartStore((s) => s.addItem);

  // Sync URL ?search= updates from Header
  const paramSearch = searchParams.get('search') || '';
  useEffect(() => {
    setSearchQuery(paramSearch);
    setDebouncedSearch(paramSearch);
  }, [paramSearch]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load categories
  useEffect(() => {
    productApi
      .getCategories()
      .then(setCategories)
      .catch(() => toast.error('Failed to load categories'));
  }, []);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await productApi.getAll({
        search: debouncedSearch || undefined,
        category: selectedCategory || undefined,
      });
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load menu');
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug) {
      next.set('category', slug);
    } else {
      next.delete('category');
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setDebouncedSearch('');
    setSelectedCategory('');
    setSearchParams({}, { replace: true });
  };

  const handleAddToCart = async (product: Product, quantity = 1) => {
    try {
      await addItem(product.id, quantity);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add to cart');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
            Explore Our Menu
          </h1>
          <p className="text-sm text-muted-brown mt-1">
            Handcrafted brews, teas, snacks, and combos — freshly prepared to order.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted-brown absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coffees, teas, snacks..."
            aria-label="Search menu"
            className="input-brutal pl-10 pr-9 py-2.5 text-sm shadow-brutal-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-brown hover:text-deep-espresso cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-hide pb-2">
        <button
          type="button"
          onClick={() => handleCategoryChange('')}
          className={clsx(
            'px-4 py-2 rounded-lg border-2 border-deep-espresso text-sm font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0',
            selectedCategory === ''
              ? 'bg-rich-plum text-white shadow-brutal-sm'
              : 'bg-white text-deep-espresso hover:bg-soft-lavender'
          )}
        >
          All Items
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategoryChange(cat.slug)}
            className={clsx(
              'px-4 py-2 rounded-lg border-2 border-deep-espresso text-sm font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0',
              selectedCategory === cat.slug
                ? 'bg-rich-plum text-white shadow-brutal-sm'
                : 'bg-white text-deep-espresso hover:bg-soft-lavender'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSpinner label="Brewing menu..." />
      ) : error ? (
        <div className="card-brutal p-8 text-center bg-white space-y-4">
          <p className="text-red-600 font-semibold">{error}</p>
          <Button variant="primary" onClick={fetchProducts}>
            Try Again
          </Button>
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          icon={Coffee}
          title="No matching brews found"
          description="Try adjusting your search or switching to another category."
          actionLabel="Reset Filters"
          onAction={handleClearFilters}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onSelectProduct={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
