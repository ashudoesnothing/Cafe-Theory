import { useState } from 'react';
import { Sparkles, Plus, Coffee } from 'lucide-react';
import type { Offer } from '../../types';
import { formatPrice } from '../../utils/format';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export interface OfferCardProps {
  offer: Offer;
  onAddToCart: (offer: Offer) => Promise<void> | void;
}

export function OfferCard({ offer, onAddToCart }: OfferCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const savings = Math.max(0, offer.originalPrice - offer.discountedPrice);
  const discountPercent =
    offer.originalPrice > 0
      ? Math.round((savings / offer.originalPrice) * 100)
      : 0;

  const handleAdd = async () => {
    if (isAdding) return;
    setIsAdding(true);
    try {
      await onAddToCart(offer);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article className="card-brutal-hover bg-soft-lavender/45 border-3 border-deep-espresso flex flex-col sm:flex-row overflow-hidden">
      {/* Offer Image */}
      <div className="relative sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 border-b-2 sm:border-b-0 sm:border-r-2 border-deep-espresso bg-warm-ivory">
        {offer.image && !imgError ? (
          <img
            src={offer.image}
            alt={offer.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-soft-lavender">
            <Coffee className="w-10 h-10 text-rich-plum" />
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-3 left-3">
            <Badge variant="caramel" className="shadow-brutal-sm">
              <Sparkles className="w-3 h-3" />
              SAVE {discountPercent}%
            </Badge>
          </div>
        )}
      </div>

      {/* Offer Body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4 bg-white">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-deep-espresso">
              {offer.name}
            </h3>
            {savings > 0 && (
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-soft-lavender border border-deep-espresso text-deep-espresso">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>
          {offer.description && (
            <p className="text-sm text-muted-brown mt-1.5 leading-relaxed">
              {offer.description}
            </p>
          )}
          {offer.validUntil && (
            <p className="text-[11px] font-semibold text-muted-brown mt-2">
              Valid until{' '}
              {new Date(offer.validUntil).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-deep-espresso/10">
          <div className="flex items-baseline gap-2.5">
            <span className="font-sans text-2xl font-extrabold text-deep-espresso">
              {formatPrice(offer.discountedPrice)}
            </span>
            <span className="font-sans text-sm font-medium text-muted-brown line-through">
              {formatPrice(offer.originalPrice)}
            </span>
          </div>
          <Button
            variant="caramel"
            size="sm"
            isLoading={isAdding}
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4" />
            Add Combo
          </Button>
        </div>
      </div>
    </article>
  );
}
