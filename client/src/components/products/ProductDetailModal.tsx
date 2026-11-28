import { useState, useEffect } from 'react';
import { X, Minus, Plus, Coffee, ShoppingCart } from 'lucide-react';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/format';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => Promise<void> | void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = async () => {
    if (!product.isAvailable || isAdding) return;
    setIsAdding(true);
    try {
      await onAddToCart(product, quantity);
      onClose();
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-espresso/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border-3 border-deep-espresso rounded-2xl shadow-brutal-lg overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] md:aspect-auto bg-soft-lavender/50 border-b-2 md:border-b-0 md:border-r-2 border-deep-espresso">
          {product.image && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center min-h-[220px]">
              <Coffee className="w-14 h-14 text-rich-plum/60" />
            </div>
          )}
          {product.category && (
            <div className="absolute top-3 left-3">
              <Badge variant="default" className="shadow-brutal-sm">
                {product.category.name}
              </Badge>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h2
                id="product-modal-title"
                className="font-display text-2xl font-bold text-deep-espresso"
              >
                {product.name}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="p-1.5 rounded-lg border-2 border-deep-espresso hover:bg-soft-lavender transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-2.5">
              <span className="font-sans text-2xl font-extrabold text-rich-plum">
                {formatPrice(product.price)}
              </span>
              <Badge variant={product.isAvailable ? 'success' : 'danger'}>
                {product.isAvailable ? 'Available' : 'Sold Out'}
              </Badge>
            </div>

            <p className="mt-4 text-sm text-muted-brown leading-relaxed">
              {product.description || 'Freshly prepared to order at Cup Theory.'}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t-2 border-deep-espresso/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-brown">
                Quantity
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-lg border-2 border-deep-espresso bg-warm-ivory hover:bg-soft-lavender flex items-center justify-center disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[28px] text-center font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  disabled={!product.isAvailable || quantity >= 20}
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-lg border-2 border-deep-espresso bg-warm-ivory hover:bg-soft-lavender flex items-center justify-center disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!product.isAvailable}
              isLoading={isAdding}
              onClick={handleAdd}
            >
              <ShoppingCart className="w-4 h-4" />
              {product.isAvailable
                ? `Add to Cart • ${formatPrice(product.price * quantity)}`
                : 'Currently Unavailable'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
