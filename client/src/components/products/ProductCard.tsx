import { useState } from 'react';
import { Heart, Plus, Coffee } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import type { Product } from '../../types';
import { useFavoriteStore } from '../../store/favoriteStore';
import { formatPrice } from '../../utils/format';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => Promise<void> | void;
  onSelectProduct?: (product: Product) => void;
  showFavourite?: boolean;
  isBestSeller?: boolean;
}

export function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
  showFavourite = true,
  isBestSeller = false,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const favoriteIds = useFavoriteStore((s) => s.favoriteIds);
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);
  const isFavourited = favoriteIds.includes(product.id);

  const handleAdd = async () => {
    if (!product.isAvailable || isAdding) return;
    setIsAdding(true);
    try {
      await onAddToCart(product);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article
      className={clsx(
        'card-brutal flex flex-col overflow-hidden bg-white',
        product.isAvailable
          ? 'hover:-translate-y-1 hover:shadow-brutal-hover'
          : 'opacity-80 bg-warm-ivory'
      )}
    >
      {/* Image Container */}
      <div
        onClick={() => onSelectProduct?.(product)}
        className={clsx(
          'relative aspect-[4/3] w-full overflow-hidden border-b-2 border-deep-espresso bg-soft-lavender/40',
          onSelectProduct && 'cursor-pointer'
        )}
      >
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className={clsx(
              'w-full h-full object-cover transition-transform duration-300',
              product.isAvailable && 'hover:scale-105',
              !product.isAvailable && 'grayscale'
            )}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-soft-lavender">
            <Coffee className="w-12 h-12 text-rich-plum/60" />
          </div>
        )}

        {/* Top-left Category & Best Seller Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.category && (
            <Badge variant="default" className="shadow-brutal-sm">
              {product.category.name}
            </Badge>
          )}
          {isBestSeller && product.isAvailable && (
            <Badge variant="caramel" className="shadow-brutal-sm">
              Best Seller
            </Badge>
          )}
        </div>

        {/* Top-right Favourite or Unavailable */}
        {!product.isAvailable ? (
          <div className="absolute top-3 right-3">
            <Badge variant="danger" className="shadow-brutal-sm">
              Unavailable
            </Badge>
          </div>
        ) : (
          showFavourite && (
            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                try {
                  const favorited = await toggleFavorite(product.id);
                  toast.success(
                    favorited
                      ? `${product.name} saved to favourites`
                      : `${product.name} removed from favourites`
                  );
                } catch {
                  toast.error('Please sign in to save favourites');
                }
              }}
              aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
              className={clsx(
                'absolute top-3 right-3 w-9 h-9 rounded-lg border-2 border-deep-espresso flex items-center justify-center transition-all shadow-brutal-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum',
                isFavourited
                  ? 'bg-rich-plum text-white'
                  : 'bg-white text-deep-espresso hover:bg-soft-lavender'
              )}
            >
              <Heart className={clsx('w-4 h-4', isFavourited && 'fill-current')} />
            </button>
          )
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3
            onClick={() => onSelectProduct?.(product)}
            className={clsx(
              'font-display text-lg font-bold text-deep-espresso leading-snug',
              onSelectProduct && 'cursor-pointer hover:text-rich-plum transition-colors'
            )}
          >
            {product.name}
          </h3>
          {product.description && (
            <p className="text-xs text-muted-brown mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-deep-espresso/10">
          <div>
            <span className="font-sans text-xl font-extrabold text-deep-espresso block leading-none">
              {formatPrice(product.price)}
            </span>
            <span
              className={clsx(
                'text-[10px] font-bold uppercase tracking-wider mt-1 block',
                product.isAvailable ? 'text-emerald-700' : 'text-red-700'
              )}
            >
              {product.isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
          <Button
            variant={product.isAvailable ? 'primary' : 'secondary'}
            size="sm"
            disabled={!product.isAvailable}
            isLoading={isAdding}
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4" />
            {product.isAvailable ? 'Add to Cart' : 'Sold Out'}
          </Button>
        </div>
      </div>
    </article>
  );
}
