import { Link, useNavigate } from 'react-router-dom';
import { Coffee, ArrowRight, ExternalLink } from 'lucide-react';
import { clsx } from 'clsx';
import type { AdminRecentOrder, TopProductItem } from '../../types/admin';

function statusBadgeClass(status: string) {
  switch (status) {
    case 'pending':
      return 'bg-amber-100 text-amber-900 border-espresso-brown';
    case 'confirmed':
      return 'bg-sky-100 text-sky-900 border-espresso-brown';
    case 'preparing':
      return 'bg-admin-caramel/40 text-espresso-brown border-espresso-brown';
    case 'ready':
      return 'bg-emerald-100 text-emerald-900 border-espresso-brown';
    case 'completed':
      return 'bg-muted-sage/30 text-espresso-brown border-espresso-brown';
    case 'cancelled':
      return 'bg-red-100 text-red-900 border-espresso-brown';
    default:
      return 'bg-warm-cream text-espresso-brown border-espresso-brown';
  }
}

export function TopProductsAndOrders({
  topProducts,
  recentOrders,
}: {
  topProducts: TopProductItem[];
  recentOrders: AdminRecentOrder[];
}) {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Top 5 Best-Selling Products */}
      <section className="xl:col-span-5 bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-espresso-brown">
              Top 5 Best-Sellers
            </h2>
            <p className="text-xs text-espresso-brown/70">
              Ranked by actual units sold
            </p>
          </div>
          <Link
            to="/admin/menu"
            className="text-xs font-bold text-espresso-brown hover:text-admin-caramel inline-flex items-center gap-1"
          >
            Menu &amp; Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {topProducts.length === 0 ? (
          <div className="py-10 text-center border-2 border-dashed border-espresso-brown/30 rounded-xl bg-warm-cream/40 text-xs font-semibold text-espresso-brown/70">
            No product sales in the selected period.
          </div>
        ) : (
          <ul className="space-y-3">
            {topProducts.map((p, index) => (
              <li
                key={p.productName}
                className="flex items-center gap-3.5 p-3 rounded-xl border-2 border-espresso-brown/20 bg-warm-cream/40"
              >
                <span className="w-6 h-6 rounded-md bg-espresso-brown text-warm-cream text-xs font-extrabold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>

                <div className="w-11 h-11 rounded-lg border-2 border-espresso-brown overflow-hidden bg-white shrink-0 flex items-center justify-center">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.productName}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <Coffee className="w-5 h-5 text-espresso-brown/60" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm text-espresso-brown truncate">
                    {p.productName}
                  </p>
                  <p className="text-xs text-espresso-brown/70">
                    {p.unitsSold} units • {p.percentageOfSales}% of sales
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-extrabold text-sm text-espresso-brown">
                    ₹{p.revenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Recent Orders Table */}
      <section className="xl:col-span-7 bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-espresso-brown">
              Recent Orders
            </h2>
            <p className="text-xs text-espresso-brown/70">
              Latest orders from PostgreSQL — click a row for full details
            </p>
          </div>
          <Link
            to="/admin/orders"
            className="text-xs font-bold text-espresso-brown hover:text-admin-caramel inline-flex items-center gap-1"
          >
            View All Orders <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-10 text-center border-2 border-dashed border-espresso-brown/30 rounded-xl bg-warm-cream/40 text-xs font-semibold text-espresso-brown/70">
            No orders have been placed yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b-2 border-espresso-brown text-[11px] font-extrabold uppercase tracking-wider text-espresso-brown/75">
                  <th className="py-2.5 pr-3">Order ID</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Items</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3">Total</th>
                  <th className="py-2.5 px-3">Payment</th>
                  <th className="py-2.5 pl-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso-brown/15 text-xs">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => navigate(`/admin/orders/${order.id}`)}
                    className="hover:bg-warm-cream/70 transition-colors cursor-pointer"
                  >
                    <td className="py-3 pr-3 font-mono font-extrabold text-espresso-brown whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        {order.orderNumber}
                        <ExternalLink className="w-3 h-3 opacity-40" />
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-espresso-brown">
                      {order.customerName}
                    </td>
                    <td className="py-3 px-3 text-espresso-brown/80 max-w-[180px] truncate">
                      {order.itemsSummary}
                      {order.extraItemsCount > 0 && ` +${order.extraItemsCount}`}
                    </td>
                    <td className="py-3 px-3 text-espresso-brown/70 whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 px-3 font-extrabold text-espresso-brown whitespace-nowrap">
                      ₹{order.total.toFixed(0)}
                    </td>
                    <td className="py-3 px-3 uppercase font-bold text-espresso-brown/80">
                      {order.paymentStatus}
                    </td>
                    <td className="py-3 pl-3">
                      <span
                        className={clsx(
                          'inline-block px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase whitespace-nowrap',
                          statusBadgeClass(order.status)
                        )}
                      >
                        {order.status === 'ready' ? 'Ready for Pickup' : order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
