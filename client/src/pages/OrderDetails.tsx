import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Clock,
  Receipt,
} from 'lucide-react';
import { toast } from 'sonner';
import { orderApi } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Order, OrderStatus } from '../types';
import { formatDateTime, formatPriceExact } from '../utils/format';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

function getStatusBadge(status: OrderStatus) {
  switch (status) {
    case 'pending':
      return <Badge variant="warning">Pending</Badge>;
    case 'confirmed':
      return <Badge variant="info">Confirmed</Badge>;
    case 'preparing':
      return <Badge variant="caramel">Preparing</Badge>;
    case 'ready':
      return <Badge variant="success">Ready for Pickup</Badge>;
    case 'completed':
      return <Badge variant="success">Completed</Badge>;
    case 'cancelled':
      return <Badge variant="danger">Cancelled</Badge>;
  }
}

export default function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const fetchCart = useCartStore((s) => s.fetchCart);

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isReordering, setIsReordering] = useState(false);

  useEffect(() => {
    if (!id) return;
    orderApi
      .getById(id)
      .then(setOrder)
      .catch(() => toast.error('Could not load order details'))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleReorder = async () => {
    if (!order) return;
    setIsReordering(true);
    try {
      const result = await orderApi.reorder(order.id);
      await fetchCart();
      if (result.added > 0) {
        toast.success(`Added ${result.added} item(s) to your cart`);
      }
      if (result.unavailable.length > 0) {
        toast.warning(`Unavailable: ${result.unavailable.join(', ')}`);
      }
      navigate('/cart');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to reorder');
    } finally {
      setIsReordering(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading order details..." />;
  }

  if (!order) {
    return (
      <div className="card-brutal p-8 text-center max-w-md mx-auto my-12 bg-white space-y-4">
        <h2 className="font-display text-2xl font-bold text-deep-espresso">
          Order not found
        </h2>
        <Link to="/orders" className="btn-primary px-6 py-3">
          Back to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/orders" className="btn-secondary px-3.5 py-2 text-sm">
            <ArrowLeft className="w-4 h-4" />
            My Orders
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-mono text-2xl sm:text-3xl font-extrabold text-deep-espresso">
                {order.orderNumber}
              </h1>
              {getStatusBadge(order.status)}
            </div>
            <p className="text-xs text-muted-brown mt-1">
              Placed on {formatDateTime(order.createdAt)}
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          isLoading={isReordering}
          onClick={handleReorder}
        >
          <RotateCcw className="w-4 h-4" />
          Reorder Items
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Items & Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <div className="card-brutal p-6 bg-white space-y-4">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-rich-plum" />
              <h2 className="font-display text-xl font-bold text-deep-espresso">
                Ordered Items
              </h2>
            </div>

            <div className="divide-y-2 divide-deep-espresso/10">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-deep-espresso">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-brown">
                      {item.quantity} × {formatPriceExact(item.unitPrice)}
                    </p>
                  </div>
                  <span className="font-sans font-extrabold text-deep-espresso">
                    {formatPriceExact(item.subtotal)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Status Timeline */}
          <div className="card-brutal p-6 bg-white space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-rich-plum" />
              <h2 className="font-display text-xl font-bold text-deep-espresso">
                Order Timeline
              </h2>
            </div>

            <ol className="space-y-4 border-l-2 border-deep-espresso ml-2.5 pl-5">
              {order.statusHistory.map((entry, idx) => {
                const isLatest = idx === order.statusHistory.length - 1;
                return (
                  <li key={entry.id} className="relative">
                    <span
                      className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 border-deep-espresso ${
                        isLatest ? 'bg-rich-plum' : 'bg-caramel'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-sm uppercase tracking-wide text-deep-espresso">
                        {entry.status}
                      </span>
                      <span className="text-xs text-muted-brown">
                        {formatDateTime(entry.createdAt)}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-xs text-muted-brown mt-0.5">
                        {entry.note}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Right: Payment & Totals */}
        <aside className="card-brutal p-6 bg-white space-y-5">
          <h2 className="font-display text-xl font-bold text-deep-espresso">
            Payment &amp; Details
          </h2>

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-brown">Order Type</span>
              <span className="font-bold capitalize text-deep-espresso">
                {order.orderType}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-brown">Payment Method</span>
              <span className="font-bold uppercase text-deep-espresso">
                {order.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-brown">Payment Status</span>
              <Badge
                variant={order.paymentStatus === 'paid' ? 'success' : 'warning'}
              >
                {order.paymentStatus === 'paid' ? (
                  <>
                    <CheckCircle2 className="w-3 h-3" /> Paid
                  </>
                ) : (
                  'Pending at Counter'
                )}
              </Badge>
            </div>
          </div>

          <div className="border-t-2 border-deep-espresso/15 pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-muted-brown">
              <span>Subtotal</span>
              <span className="font-bold text-deep-espresso">
                {formatPriceExact(order.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-muted-brown">
              <span>Tax (5%)</span>
              <span className="font-bold text-deep-espresso">
                {formatPriceExact(order.tax)}
              </span>
            </div>
            <div className="border-t-2 border-deep-espresso pt-3 flex justify-between items-baseline">
              <span className="font-display text-lg font-bold text-deep-espresso">
                Total
              </span>
              <span className="font-sans text-2xl font-extrabold text-rich-plum">
                {formatPriceExact(order.total)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
