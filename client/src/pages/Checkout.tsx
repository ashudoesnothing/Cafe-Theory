import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { z } from 'zod';
import {
  UtensilsCrossed,
  ShoppingBag,
  Banknote,
  CreditCard,
  Smartphone,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { orderApi } from '../services/api';
import { formatPriceExact } from '../utils/format';
import type { OrderType, PaymentMethod } from '../types';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().trim().email('Please enter a valid email'),
  customerPhone: z.string().trim().max(20).optional(),
  orderType: z.enum(['dine-in', 'takeaway']),
  paymentMethod: z.enum(['cash', 'card', 'upi']),
});

export default function Checkout() {
  const navigate = useNavigate();
  const customer = useAuthStore((s) => s.customer);
  const { cart, isLoading, fetchCart, resetLocalCart } = useCartStore();

  const [customerName, setCustomerName] = useState(customer?.name || '');
  const [customerEmail, setCustomerEmail] = useState(customer?.email || '');
  const [customerPhone, setCustomerPhone] = useState(customer?.phone || '');
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    if (customer) {
      setCustomerName((prev) => prev || customer.name);
      setCustomerEmail((prev) => prev || customer.email);
      setCustomerPhone((prev) => prev || customer.phone || '');
    }
  }, [customer]);

  if (isLoading && !cart) {
    return <LoadingSpinner label="Preparing checkout..." />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="card-brutal p-8 text-center max-w-md mx-auto my-12 bg-white space-y-4">
        <h2 className="font-display text-2xl font-bold text-deep-espresso">
          Your cart is empty
        </h2>
        <p className="text-sm text-muted-brown">
          Add items to your cart before checking out.
        </p>
        <Link to="/menu" className="btn-primary px-6 py-3">
          Browse Menu
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = checkoutSchema.safeParse({
      customerName,
      customerEmail,
      customerPhone,
      orderType,
      paymentMethod,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const order = await orderApi.create(parsed.data);
      resetLocalCart();
      toast.success(`Order ${order.orderNumber} placed!`);
      navigate(`/orders/${order.id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/cart"
          className="btn-secondary px-3.5 py-2 text-sm"
          aria-label="Back to cart"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
            Checkout
          </h1>
          <p className="text-sm text-muted-brown">
            Confirm your details and choose how you&apos;d like your order.
          </p>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
      >
        {/* Left Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <div className="card-brutal p-6 bg-white space-y-4">
            <h2 className="font-display text-xl font-bold text-deep-espresso">
              Customer Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                error={errors.customerName}
                placeholder="Your name"
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                error={errors.customerEmail}
                placeholder="you@example.com"
                required
              />
            </div>
            <Input
              label="Phone Number (Optional)"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              error={errors.customerPhone}
              placeholder="+91 98765 43210"
            />
          </div>

          {/* Order Type */}
          <div className="card-brutal p-6 bg-white space-y-4">
            <h2 className="font-display text-xl font-bold text-deep-espresso">
              Order Type
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(
                [
                  {
                    value: 'dine-in',
                    label: 'Dine In',
                    desc: 'Enjoy at our café tables',
                    icon: UtensilsCrossed,
                  },
                  {
                    value: 'takeaway',
                    label: 'Takeaway',
                    desc: 'Packed fresh for pickup',
                    icon: ShoppingBag,
                  },
                ] as const
              ).map((option) => {
                const Icon = option.icon;
                const active = orderType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setOrderType(option.value)}
                    className={clsx(
                      'p-4 rounded-xl border-2 border-deep-espresso text-left flex items-center gap-3.5 transition-all cursor-pointer',
                      active
                        ? 'bg-soft-lavender border-rich-plum shadow-brutal-sm'
                        : 'bg-warm-ivory/60 hover:bg-soft-lavender/40'
                    )}
                  >
                    <div
                      className={clsx(
                        'w-11 h-11 rounded-lg border-2 border-deep-espresso flex items-center justify-center shrink-0',
                        active ? 'bg-rich-plum text-white' : 'bg-white text-deep-espresso'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-deep-espresso">{option.label}</p>
                      <p className="text-xs text-muted-brown">{option.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <div className="card-brutal p-6 bg-white space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-deep-espresso">
                Payment Method
              </h2>
              <p className="text-xs text-muted-brown mt-1">
                Payment is recorded as pending and collected at the café counter
                upon pickup/service.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(
                [
                  { value: 'upi', label: 'UPI', icon: Smartphone },
                  { value: 'card', label: 'Card', icon: CreditCard },
                  { value: 'cash', label: 'Cash', icon: Banknote },
                ] as const
              ).map((pm) => {
                const Icon = pm.icon;
                const active = paymentMethod === pm.value;
                return (
                  <button
                    key={pm.value}
                    type="button"
                    onClick={() => setPaymentMethod(pm.value)}
                    className={clsx(
                      'p-4 rounded-xl border-2 border-deep-espresso flex items-center gap-3 transition-all cursor-pointer',
                      active
                        ? 'bg-soft-lavender border-rich-plum shadow-brutal-sm'
                        : 'bg-warm-ivory/60 hover:bg-soft-lavender/40'
                    )}
                  >
                    <Icon
                      className={clsx(
                        'w-5 h-5',
                        active ? 'text-rich-plum' : 'text-deep-espresso'
                      )}
                    />
                    <span className="font-bold text-sm text-deep-espresso">
                      {pm.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Summary */}
        <aside className="card-brutal p-6 bg-white sticky top-24 space-y-5">
          <h2 className="font-display text-2xl font-bold text-deep-espresso">
            Order Summary
          </h2>

          <ul className="divide-y divide-deep-espresso/10 max-h-72 overflow-y-auto pr-1">
            {cart.items.map((item) => (
              <li
                key={item.id}
                className="py-3 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-deep-espresso truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-brown">
                    Qty {item.quantity} × {formatPriceExact(item.product.price)}
                  </p>
                </div>
                <span className="font-bold text-deep-espresso shrink-0">
                  {formatPriceExact(item.product.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t-2 border-deep-espresso/15 pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-muted-brown">
              <span>Subtotal</span>
              <span className="font-bold text-deep-espresso">
                {formatPriceExact(cart.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-muted-brown">
              <span>Tax (5%)</span>
              <span className="font-bold text-deep-espresso">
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
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isSubmitting}
          >
            <CheckCircle2 className="w-5 h-5" />
            Place Order
          </Button>
        </aside>
      </form>
    </div>
  );
}
