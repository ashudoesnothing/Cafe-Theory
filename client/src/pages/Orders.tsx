import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Eye,
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { orderApi } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Order, OrderStatus } from '../types';
import { formatDateTime, formatPriceExact } from '../utils/format';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';

const CURRENT_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
];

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

export default function Orders() {
  const navigate = useNavigate();
  const fetchCart = useCartStore((s) => s.fetchCart);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'current' | 'previous'>('current');
  const [isLoading, setIsLoading] = useState(true);
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  useEffect(() => {
    orderApi
      .getAll()
      .then(setOrders)
      .catch(() => toast.error('Failed to load your orders'))
      .finally(() => setIsLoading(false));
  }, []);

  const currentOrders = orders.filter((o) => CURRENT_STATUSES.includes(o.status));
  const previousOrders = orders.filter((o) => !CURRENT_STATUSES.includes(o.status));
  const displayedOrders = activeTab === 'current' ? currentOrders : previousOrders;

  const handleReorder = async (orderId: string) => {
    setReorderingId(orderId);
    try {
      const result = await orderApi.reorder(orderId);
      await fetchCart();
      if (result.added > 0) {
        toast.success(`Added ${result.added} item(s) to your cart`);
      }
      if (result.unavailable.length > 0) {
        toast.warning(
          `Unavailable: ${result.unavailable.join(', ')}`
        );
      }
      navigate('/cart');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to reorder');
    } finally {
      setReorderingId(null);
    }
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading your orders..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-espresso">
          My Orders
        </h1>
        <p className="text-sm text-muted-brown mt-1">
          Track active brews and revisit your past café favourites.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('current')}
          className={clsx(
            'px-5 py-2.5 rounded-lg border-2 border-deep-espresso font-sans text-sm font-bold flex items-center gap-2 transition-all cursor-pointer',
            activeTab === 'current'
              ? 'bg-rich-plum text-white shadow-brutal-sm'
              : 'bg-white text-deep-espresso hover:bg-soft-lavender'
          )}
        >
          <Clock className="w-4 h-4" />
          Current Orders ({currentOrders.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('previous')}
          className={clsx(
            'px-5 py-2.5 rounded-lg border-2 border-deep-espresso font-sans text-sm font-bold flex items-center gap-2 transition-all cursor-pointer',
            activeTab === 'previous'
              ? 'bg-rich-plum text-white shadow-brutal-sm'
              : 'bg-white text-deep-espresso hover:bg-soft-lavender'
          )}
        >
          <CheckCircle2 className="w-4 h-4" />
          Previous Orders ({previousOrders.length})
        </button>
      </div>

      {/* Orders List */}
      {displayedOrders.length === 0 ? (
        <EmptyState
          icon={activeTab === 'current' ? ClipboardList : XCircle}
          title={
            activeTab === 'current'
              ? 'No current orders'
              : 'No previous orders yet'
          }
          description={
            activeTab === 'current'
              ? 'Ready for a fresh espresso or snack? Head to the menu to place an order.'
              : 'Your completed and cancelled orders will appear here.'
          }
          actionLabel="Explore Menu"
          onAction={() => navigate('/menu')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedOrders.map((order) => {
            const previewItems = order.items.slice(0, 3);
            const extraCount = order.items.length - previewItems.length;

            return (
              <article
                key={order.id}
                className="card-brutal p-5 bg-white flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-base font-extrabold text-deep-espresso">
                        {order.orderNumber}
                      </span>
                      <p className="text-xs text-muted-brown mt-0.5">
                        {formatDateTime(order.createdAt)}
                      </p>
                    </div>
                    {getStatusBadge(order.status)}
                  </div>

                  <div className="border-t-2 border-deep-espresso/10 pt-3 space-y-1.5">
                    {previewItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm text-deep-espresso"
                      >
                        <span>
                          <span className="font-bold">{item.quantity}×</span>{' '}
                          {item.productName}
                        </span>
                        <span className="font-semibold text-muted-brown">
                          {formatPriceExact(item.subtotal)}
                        </span>
                      </div>
                    ))}
                    {extraCount > 0 && (
                      <p className="text-xs font-semibold text-rich-plum">
                        +{extraCount} more {extraCount === 1 ? 'item' : 'items'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t-2 border-deep-espresso/10 pt-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs uppercase font-bold text-muted-brown block">
                      Total ({order.orderType})
                    </span>
                    <span className="font-sans text-xl font-extrabold text-deep-espresso">
                      {formatPriceExact(order.total)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/orders/${order.id}`)}
                    >
                      <Eye className="w-4 h-4" />
                      Details
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      isLoading={reorderingId === order.id}
                      onClick={() => handleReorder(order.id)}
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reorder
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
