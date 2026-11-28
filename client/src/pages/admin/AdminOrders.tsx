import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '../../services/adminApi';
import type { Order } from '../../types';
import { formatDateTime, formatPriceExact } from '../../utils/format';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

export function AdminOrdersList() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getOrders()
      .then(setOrders)
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <LoadingSpinner label="Loading orders..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold text-espresso-brown">
            Orders &amp; Sales
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-1">
            All orders stored in SQLite ({orders.length} total)
          </p>
        </div>
        <Link
          to="/admin"
          className="px-4 py-2 bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold text-espresso-brown"
        >
          Back to Dashboard
        </Link>
      </div>

      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b-2 border-espresso-brown text-xs font-extrabold uppercase tracking-wider text-espresso-brown/75">
              <th className="py-3 pr-3">Order ID</th>
              <th className="py-3 px-3">Customer</th>
              <th className="py-3 px-3">Type</th>
              <th className="py-3 px-3">Items</th>
              <th className="py-3 px-3">Total</th>
              <th className="py-3 px-3">Payment</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 pl-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso-brown/15 text-xs">
            {orders.map((o) => (
              <tr
                key={o.id}
                onClick={() => navigate(`/admin/orders/${o.id}`)}
                className="hover:bg-warm-cream/70 cursor-pointer"
              >
                <td className="py-3 pr-3 font-mono font-extrabold">
                  <span className="inline-flex items-center gap-1">
                    {o.orderNumber}
                    <ExternalLink className="w-3 h-3 opacity-40" />
                  </span>
                </td>
                <td className="py-3 px-3 font-semibold">
                  {o.customerName || 'Guest'}
                </td>
                <td className="py-3 px-3 capitalize">{o.orderType}</td>
                <td className="py-3 px-3">
                  {o.items.reduce((s, i) => s + i.quantity, 0)} items
                </td>
                <td className="py-3 px-3 font-extrabold">
                  {formatPriceExact(o.total)}
                </td>
                <td className="py-3 px-3 uppercase">
                  {o.paymentMethod} ({o.paymentStatus})
                </td>
                <td className="py-3 px-3 uppercase font-bold">{o.status}</td>
                <td className="py-3 pl-3 text-espresso-brown/70">
                  {formatDateTime(o.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    adminApi
      .getOrderById(id)
      .then(setOrder)
      .catch(() => toast.error('Could not load order details'))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <LoadingSpinner label="Loading order..." />;
  if (!order) {
    return (
      <div className="bg-white border-2 border-espresso-brown rounded-xl p-8 text-center">
        <p className="font-bold">Order not found</p>
        <Link to="/admin/orders" className="text-xs underline mt-2 inline-block">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Dashboard
        </Link>
        <div>
          <h2 className="font-mono text-2xl font-extrabold text-espresso-brown">
            {order.orderNumber}
          </h2>
          <p className="text-xs text-espresso-brown/70">
            {formatDateTime(order.createdAt)} • {order.customerName} (
            {order.customerEmail})
          </p>
        </div>
      </div>

      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-espresso-brown">
          Order Items
        </h3>
        <div className="divide-y divide-espresso-brown/15 text-sm">
          {order.items.map((item) => (
            <div key={item.id} className="py-3 flex justify-between">
              <span>
                <strong>{item.quantity}×</strong> {item.productName} (
                {formatPriceExact(item.unitPrice)})
              </span>
              <span className="font-extrabold">
                {formatPriceExact(item.subtotal)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-espresso-brown pt-3 space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPriceExact(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>{formatPriceExact(order.tax)}</span>
          </div>
          <div className="flex justify-between font-extrabold text-lg pt-1">
            <span>Total</span>
            <span>{formatPriceExact(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
