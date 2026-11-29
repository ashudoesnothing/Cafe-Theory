import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { toast } from 'sonner';
import { adminApi, type AdminAnalyticsData } from '../../services/adminApi';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

export default function AdminAnalytics() {
  const [data, setData] = useState<AdminAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getAnalytics()
      .then(setData)
      .catch(() => toast.error('Failed to load analytics'))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <LoadingSpinner label="Analyzing café metrics..." />;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-espresso-brown">
          Analytics
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-1">
          All-time category, order type, and payment channel distribution from
          PostgreSQL
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${data.totalRevenue.toLocaleString('en-IN')}` },
          { label: 'Active Orders', value: String(data.totalOrders) },
          { label: 'Registered Customers', value: String(data.totalCustomers) },
          { label: 'GST Collected (5%)', value: `₹${data.totalTax.toLocaleString('en-IN')}` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm p-5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              {stat.label}
            </p>
            <p className="font-display text-2xl font-black text-espresso-brown mt-1">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Category Revenue Bar Chart */}
      <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-espresso-brown">
          Revenue by Category
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.categoryBreakdown}>
              <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#38271F', fontSize: 11, fontWeight: 700 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
              />
              <YAxis
                tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
                tickFormatter={(v: number) => `₹${v}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #38271F',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0px #38271F',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="revenue" fill="#B9855B" stroke="#38271F" strokeWidth={2} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Order Type & Payment Splits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-3">
          <h3 className="font-display text-xl font-bold text-espresso-brown">
            Order Type Split
          </h3>
          <ul className="space-y-2.5 text-sm">
            {data.orderTypeSplit.map((o) => (
              <li
                key={o.type}
                className="p-3 rounded-lg border-2 border-espresso-brown/20 bg-warm-cream/60 flex justify-between"
              >
                <span className="font-bold capitalize">{o.type}</span>
                <span>
                  {o.count} orders •{' '}
                  <strong>₹{o.revenue.toLocaleString('en-IN')}</strong>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-3">
          <h3 className="font-display text-xl font-bold text-espresso-brown">
            Payment Method Split
          </h3>
          <ul className="space-y-2.5 text-sm">
            {data.paymentMethodSplit.map((p) => (
              <li
                key={p.method}
                className="p-3 rounded-lg border-2 border-espresso-brown/20 bg-warm-cream/60 flex justify-between"
              >
                <span className="font-bold uppercase">{p.method}</span>
                <span>
                  {p.count} orders •{' '}
                  <strong>₹{p.revenue.toLocaleString('en-IN')}</strong>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Product Profitability Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-espresso-brown">
            Most Profitable Products
          </h3>
          <ul className="space-y-2 text-xs">
            {data.mostProfitableProducts.map((p) => (
              <li key={p.productName} className="p-2.5 rounded-lg border border-espresso-brown/20 bg-warm-cream/50 flex justify-between">
                <span className="font-bold">{p.productName}</span>
                <span className="font-extrabold">₹{p.grossProfit.toFixed(0)} ({p.marginPercent}%)</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-espresso-brown">
            Highest-Margin Products
          </h3>
          <ul className="space-y-2 text-xs">
            {data.highestMarginProducts.map((p) => (
              <li key={p.productName} className="p-2.5 rounded-lg border border-espresso-brown/20 bg-warm-cream/50 flex justify-between">
                <span className="font-bold">{p.productName}</span>
                <span className="font-extrabold">{p.marginPercent}% (₹{p.grossProfit.toFixed(0)})</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-espresso-brown">
            High-Volume, Lower-Margin
          </h3>
          <ul className="space-y-2 text-xs">
            {data.highVolumeLowMargin.map((p) => (
              <li key={p.productName} className="p-2.5 rounded-lg border border-espresso-brown/20 bg-warm-cream/50 flex justify-between">
                <span className="font-bold">{p.productName} ({p.units} sold)</span>
                <span className="font-extrabold">{p.marginPercent}%</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
