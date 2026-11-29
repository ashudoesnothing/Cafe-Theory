import { Link, useOutletContext } from 'react-router-dom';
import {
  Lightbulb,
  TrendingUp,
  Boxes,
  FileSpreadsheet,
  Download,
  Settings,
  Store,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { toast } from 'sonner';
import type { AdminOutletContext } from '../../components/admin/AdminLayout';
import { adminApi } from '../../services/adminApi';

export function AdminInsightsPage() {
  const { dashboard } = useOutletContext<AdminOutletContext>();
  const insights = dashboard?.insights || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-espresso-brown">
          Smart Insights
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-1">
          Automatically calculated from live PostgreSQL order &amp; product records
        </p>
      </div>

      {insights.length === 0 ? (
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-8 text-sm font-semibold text-espresso-brown/70">
          Not enough order data in the selected date range to compute insights.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((ins) => (
            <article
              key={ins.id}
              className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-warm-cream border-2 border-espresso-brown flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-admin-caramel" />
                </div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-admin-caramel">
                  {ins.title}
                </h3>
                <p className="font-display text-xl font-bold text-espresso-brown">
                  {ins.metric}
                </p>
                <p className="text-xs text-espresso-brown/75">{ins.comparison}</p>
              </div>
              <Link
                to={ins.linkTo}
                className="text-xs font-extrabold text-espresso-brown hover:underline inline-flex items-center gap-1 pt-3 border-t border-espresso-brown/15"
              >
                {ins.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminForecastingPage() {
  const { dashboard } = useOutletContext<AdminOutletContext>();
  const trend = dashboard?.revenueTrend || [];
  const activeDays = trend.filter((t) => t.orders > 0);
  const avgDailyRev =
    activeDays.length > 0
      ? activeDays.reduce((s, t) => s + t.revenue, 0) / activeDays.length
      : 0;
  const avgDailyOrders =
    activeDays.length > 0
      ? activeDays.reduce((s, t) => s + t.orders, 0) / activeDays.length
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-espresso-brown">
          Sales Forecasting
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-1">
          Simple moving-average projection derived from {activeDays.length}{' '}
          active period(s) in PostgreSQL
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-2">
          <TrendingUp className="w-5 h-5 text-admin-caramel" />
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Projected Next 7 Days Revenue
          </p>
          <p className="font-display text-3xl font-black text-espresso-brown">
            ₹{(avgDailyRev * 7).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-espresso-brown/70">
            Based on ₹{avgDailyRev.toFixed(0)}/active day average
          </p>
        </div>

        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-2">
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Projected Next 30 Days Revenue
          </p>
          <p className="font-display text-3xl font-black text-espresso-brown">
            ₹{(avgDailyRev * 30).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-espresso-brown/70">
            Run-rate estimate from current period
          </p>
        </div>

        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-2">
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Projected Weekly Volume
          </p>
          <p className="font-display text-3xl font-black text-espresso-brown">
            {Math.round(avgDailyOrders * 7)} orders
          </p>
          <p className="text-xs text-espresso-brown/70">
            ~{avgDailyOrders.toFixed(1)} orders per active day
          </p>
        </div>
      </div>
    </div>
  );
}

export function AdminInventoryPage() {
  return (
    <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-8 max-w-2xl space-y-4">
      <div className="w-12 h-12 rounded-xl bg-warm-cream border-2 border-espresso-brown flex items-center justify-center">
        <Boxes className="w-6 h-6 text-admin-caramel" />
      </div>
      <h2 className="font-display text-3xl font-bold text-espresso-brown">
        Inventory Management
      </h2>
      <p className="text-sm text-espresso-brown/80 leading-relaxed">
        Ingredient-level stock tracking is not yet configured in the Prisma
        database schema. Once an <code>Ingredient</code> model and minimum
        stock thresholds are added, live low-stock alerts will automatically
        appear here and on the Dashboard Overview.
      </p>
    </div>
  );
}

export function AdminFinancialsPage() {
  const { dashboard } = useOutletContext<AdminOutletContext>();
  const fin = dashboard?.financials;
  const trend = dashboard?.revenueTrend || [];

  if (!fin) {
    return (
      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-8 text-sm font-semibold">
        Loading financial summary...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-bold text-espresso-brown">
            Financials &amp; Profitability
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-1">
            Revenue, COGS, Gross Profit, Operating Expenses, and Net Profit for
            the selected date range
          </p>
        </div>

        {fin.isDemoData && (
          <span className="px-3 py-1.5 bg-admin-caramel/35 border-2 border-espresso-brown rounded-lg text-xs font-extrabold uppercase tracking-wider text-espresso-brown">
            Simulated Demo Estimates
          </span>
        )}
      </div>

      {/* 7 Core Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue', value: `₹${fin.revenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
          { label: 'COGS', value: `₹${fin.cogs.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
          { label: 'Gross Profit', value: `₹${fin.grossProfit.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
          { label: 'Gross Profit Margin', value: `${fin.grossMargin}%` },
          { label: 'Operating Expenses', value: `₹${fin.operatingExpenses.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
          {
            label: 'Net Profit',
            value: `${fin.netProfit < 0 ? '-' : ''}₹${Math.abs(fin.netProfit).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
          },
          { label: 'Net Profit Margin', value: `${fin.netMargin}%` },
        ].map((m) => (
          <div
            key={m.label}
            className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm p-5 space-y-1.5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              {m.label}
            </p>
            <p className="font-display text-2xl font-black text-espresso-brown">
              {m.value}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue vs COGS & Gross/Net Profit Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-espresso-brown">
            Revenue vs COGS
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend}>
                <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }} />
                <YAxis tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }} tickFormatter={(v: number) => `₹${v}`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #38271F',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #38271F',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 700 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#38271F" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cogs" name="COGS" fill="#B9855B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-espresso-brown">
            Gross &amp; Net Profit Trend
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" />
                <XAxis dataKey="label" tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }} />
                <YAxis tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }} tickFormatter={(v: number) => `₹${v}`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #38271F',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #38271F',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 700 }} />
                <Line type="monotone" dataKey="grossProfit" name="Gross Profit" stroke="#87917A" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="netProfit" name="Net Profit" stroke="#38271F" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Expense Breakdown */}
      <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-espresso-brown">
          Operating Expense Breakdown
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fin.expenseBreakdown} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }} tickFormatter={(v: number) => `₹${v}`} />
                <YAxis type="category" dataKey="category" width={130} tick={{ fill: '#38271F', fontSize: 11, fontWeight: 700 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #38271F',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #38271F',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="amount" name="Expense" fill="#B9855B" stroke="#38271F" strokeWidth={1.5} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-2 text-xs">
            {fin.expenseBreakdown.map((e) => (
              <li
                key={e.category}
                className="flex justify-between p-2.5 rounded-lg border border-espresso-brown/20 bg-warm-cream/60"
              >
                <span className="font-bold text-espresso-brown">{e.category}</span>
                <span className="font-extrabold text-espresso-brown">
                  ₹{e.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })} ({e.percentage}%)
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export function AdminReportsPage() {
  const downloadOrdersCsv = async () => {
    try {
      const orders = await adminApi.getOrders();
      const rows = [
        ['OrderNumber', 'Customer', 'OrderType', 'PaymentMethod', 'PaymentStatus', 'Status', 'Total', 'CreatedAt'],
        ...orders.map((o) => [
          o.orderNumber,
          o.customerName || 'Guest',
          o.orderType,
          o.paymentMethod,
          o.paymentStatus,
          o.status,
          o.total.toFixed(2),
          o.createdAt,
        ]),
      ];
      const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cup-theory-orders-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Orders CSV downloaded');
    } catch {
      toast.error('Failed to export orders CSV');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-espresso-brown">
          One-Click Reports
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-1">
          Export live PostgreSQL records to CSV
        </p>
      </div>

      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 max-w-lg space-y-4">
        <div className="flex items-center gap-3">
          <FileSpreadsheet className="w-6 h-6 text-admin-caramel" />
          <div>
            <h3 className="font-display text-xl font-bold text-espresso-brown">
              Complete Orders Export
            </h3>
            <p className="text-xs text-espresso-brown/75">
              Includes order number, customer, totals, payment status, and
              timestamps.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={downloadOrdersCsv}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Orders CSV
        </button>
      </div>
    </div>
  );
}

export function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-espresso-brown">
          Settings
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-1">
          Cup Theory Store &amp; Portal Configuration
        </p>
      </div>

      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-6 space-y-4 text-sm">
        <div className="flex items-center gap-2 font-display text-xl font-bold text-espresso-brown">
          <Settings className="w-5 h-5 text-admin-caramel" />
          Store Defaults
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <dt className="text-xs font-bold uppercase text-espresso-brown/65">
              Café Name
            </dt>
            <dd className="font-bold">Cup Theory</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-espresso-brown/65">
              Currency
            </dt>
            <dd className="font-bold">INR (₹)</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-espresso-brown/65">
              Tax / GST Rate
            </dt>
            <dd className="font-bold">5%</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-espresso-brown/65">
              Database
            </dt>
            <dd className="font-bold font-mono text-xs">prisma/cup-theory.db</dd>
          </div>
        </dl>

        <div className="pt-4 border-t border-espresso-brown/15">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold text-espresso-brown"
          >
            <Store className="w-4 h-4 text-admin-caramel" />
            Switch to Customer Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
