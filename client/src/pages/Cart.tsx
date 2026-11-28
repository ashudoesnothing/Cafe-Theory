import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Coffee,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '../store/cartStore';
import { formatPrice, formatPriceExact } from '../utils/format';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, isLoading, fetchCart, updateItem, removeItem, clearCart } =
    useCartStore();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleQuantityChange = async (
    itemId: string,
    currentQty: number,
    delta: number
  ) => {
    const nextQty = currentQty + delta;
    setBusyId(itemId);
    try {
      if (nextQty <= 0) {
        await removeItem(itemId);
        toast.success('Item removed from cart');
      } else {
        await updateItem(itemId, nextQty);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update cart');
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (itemId: string) => {
    setBusyId(itemId);
    try {
      await removeItem(itemId);
      toast.success('Item removed from cart');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to remove item');
    } finally {
      setBusyId(null);
    }
  };

  const handleClear = async () => {
    try {
      await clearCart();
      setConfirmClear(false);
      toast.success('Cart cleared');
    } catch {
      toast.error('Failed to clear cart');
    }
  };

  if (isLoading && !cart) {
    return <LoadingSpinner label="Loading your cart..." />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
          My Cart
        </h1>
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Looks like you haven't added any freshly brewed drinks or snacks yet."
          actionLabel="Explore Menu"
          onAction={() => navigate('/menu')}
        />
      </div>
    );
  }

  const hasUnavailable = cart.items.some((item) => !item.product.isAvailable);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
            My Cart
          </h1>
          <span className="badge-brutal bg-soft-lavender text-deep-espresso">
            {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>

        {confirmClear ? (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-red-700">Clear all items?</span>
            <Button variant="danger" size="sm" onClick={handleClear}>
              Confirm
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmClear(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => setConfirmClear(true)}>
            <Trash2 className="w-4 h-4" />
            Clear Cart
          </Button>
        )}
      </div>

      {hasUnavailable && (
        <div className="p-4 bg-amber-100 border-2 border-deep-espresso rounded-xl shadow-brutal-sm flex items-center gap-3 text-sm font-semibold text-deep-espresso">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
          <span>
            Some items in your cart are currently unavailable. Please remove them
            before proceeding to checkout.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => {
            const isBusy = busyId === item.id;
            const lineSubtotal = item.product.price * item.quantity;

            return (
              <div
                key={item.id}
                className="card-brutal p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl border-2 border-deep-espresso overflow-hidden bg-soft-lavender shrink-0">
                    {item.product.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Coffee className="w-7 h-7 text-rich-plum" />
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-deep-espresso">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-muted-brown">
                      {formatPrice(item.product.price)} each
                    </p>
                    {!item.product.isAvailable && (
                      <span className="inline-block mt-1 text-xs font-bold text-red-600">
                        Currently Unavailable
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-deep-espresso/10">
                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity, -1)
                      }
                      aria-label="Decrease quantity"
                      className="w-9 h-9 rounded-lg border-2 border-deep-espresso bg-warm-ivory hover:bg-soft-lavender flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="min-w-[32px] text-center font-sans font-bold text-base">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={isBusy || !item.product.isAvailable}
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity, 1)
                      }
                      aria-label="Increase quantity"
                      className="w-9 h-9 rounded-lg border-2 border-deep-espresso bg-warm-ivory hover:bg-soft-lavender flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Line Subtotal */}
                  <span className="font-sans font-extrabold text-lg text-deep-espresso min-w-[72px] text-right">
                    {formatPrice(lineSubtotal)}
                  </span>

                  {/* Remove */}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.product.name}`}
                    className="p-2 rounded-lg border-2 border-transparent hover:border-red-600 hover:bg-red-50 text-muted-brown hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <aside className="card-brutal p-6 bg-white sticky top-24 space-y-5">
          <h2 className="font-display text-2xl font-bold text-deep-espresso">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-muted-brown font-medium">
              <span>Subtotal ({cart.itemCount} items)</span>
              <span className="text-deep-espresso font-bold">
                {formatPriceExact(cart.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-muted-brown font-medium">
              <span>GST &amp; Café Charges (5%)</span>
              <span className="text-deep-espresso font-bold">
                {formatPriceExact(cart.tax)}
              </span>
            </div>
            <div className="border-t-2 border-deep-espresso pt-3 flex justify-between items-baseline">
              <span className="font-display text-lg font-bold text-deep-espresso">
                Total Payable
              </span>
              <span className="font-sans text-2xl font-extrabold text-rich-plum">
                {formatPriceExact(cart.total)}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={hasUnavailable}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
            <ArrowRight className="w-5 h-5" />
          </Button>

          <Link
            to="/menu"
            className="block text-center text-sm font-semibold text-rich-plum hover:underline"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
