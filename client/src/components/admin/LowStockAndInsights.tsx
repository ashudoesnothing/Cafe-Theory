import { Link } from 'react-router-dom';
import { Boxes, Lightbulb, ArrowRight, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import type { AdminDashboardData } from '../../types/admin';

export function LowStockAndInsights({
  lowStockAlerts,
  insights,
}: {
  lowStockAlerts: AdminDashboardData['lowStockAlerts'];
  insights: AdminDashboardData['insights'];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Low Stock Alerts */}
      <section className="lg:col-span-5 bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Boxes className="w-5 h-5 text-admin-caramel" />
            <h2 className="font-display text-xl font-bold text-espresso-brown">
              Low Stock Alerts
            </h2>
          </div>
          <Link
            to="/admin/inventory"
            className="text-xs font-bold text-espresso-brown hover:text-admin-caramel inline-flex items-center gap-1"
          >
            Inventory <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {!lowStockAlerts.configured || lowStockAlerts.items.length === 0 ? (
          <div className="p-5 rounded-xl border-2 border-dashed border-espresso-brown/35 bg-warm-cream/60 space-y-2">
            <p className="text-sm font-bold text-espresso-brown">
              Inventory tracking is not configured yet
            </p>
            <p className="text-xs text-espresso-brown/75 leading-relaxed">
              Add ingredients and minimum stock thresholds in the{' '}
              <Link
                to="/admin/inventory"
                className="font-bold underline text-espresso-brown"
              >
                Inventory
              </Link>{' '}
              section to monitor live stock levels and reorder alerts.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {lowStockAlerts.items.map((item) => (
              <li
                key={item.id}
                className="p-3 rounded-xl border-2 border-espresso-brown bg-warm-cream/50 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <p className="font-bold text-espresso-brown">{item.name}</p>
                  <p className="text-espresso-brown/75">
                    {item.availableQty} {item.unit} left (min {item.minStockLevel}{' '}
                    {item.unit}) • ~{item.daysRemaining}d remaining
                  </p>
                </div>
                <span
                  className={clsx(
                    'px-2 py-1 rounded-md border border-espresso-brown font-extrabold uppercase inline-flex items-center gap-1',
                    item.status === 'critical'
                      ? 'bg-red-100 text-red-900'
                      : 'bg-amber-100 text-amber-900'
                  )}
                >
                  <AlertTriangle className="w-3 h-3" />
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Quick Business Insights */}
      <section className="lg:col-span-7 bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-admin-caramel" />
            <h2 className="font-display text-lg font-black uppercase tracking-wider text-espresso-brown">
              A Little Business Intelligence
            </h2>
          </div>
          <Link
            to="/admin/insights"
            className="text-xs font-bold text-espresso-brown hover:text-admin-caramel inline-flex items-center gap-1"
          >
            Smart Insights <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {insights.length === 0 ? (
          <div className="p-5 rounded-xl border-2 border-dashed border-espresso-brown/35 bg-warm-cream/60 text-xs font-semibold text-espresso-brown/75">
            Not enough order data in the selected date range to generate automated insights.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insights.map((ins) => (
              <article
                key={ins.id}
                className="p-4 rounded-xl border-2 border-espresso-brown bg-warm-cream/70 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-admin-caramel">
                    {ins.title}
                  </h3>
                  <p className="font-display text-base font-bold text-espresso-brown leading-snug">
                    {ins.metric}
                  </p>
                  <p className="text-[11px] font-medium text-espresso-brown/75">
                    {ins.comparison}
                  </p>
                </div>
                <Link
                  to={ins.linkTo}
                  className="text-xs font-extrabold text-espresso-brown hover:underline inline-flex items-center gap-1 pt-2 border-t border-espresso-brown/15"
                >
                  {ins.linkLabel} <ArrowRight className="w-3 h-3" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
