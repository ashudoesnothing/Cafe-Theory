import { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { clsx } from 'clsx';
import type { RevenueTrendPoint, TrendGranularity } from '../../types/admin';

type MetricMode = 'revenue' | 'grossProfit' | 'netProfit' | 'orders' | 'aov';

export interface RevenueTrendChartProps {
  data: RevenueTrendPoint[];
  granularity: TrendGranularity;
  onGranularityChange: (g: TrendGranularity) => void;
}

export function RevenueTrendChart({
  data,
  granularity,
  onGranularityChange,
}: RevenueTrendChartProps) {
  const [metric, setMetric] = useState<MetricMode>('revenue');

  const currentKey =
    metric === 'revenue'
      ? 'revenue'
      : metric === 'grossProfit'
      ? 'grossProfit'
      : metric === 'netProfit'
      ? 'netProfit'
      : metric === 'orders'
      ? 'orders'
      : 'aov';
  const prevKey =
    metric === 'revenue'
      ? 'prevRevenue'
      : metric === 'grossProfit'
      ? 'prevGrossProfit'
      : metric === 'netProfit'
      ? 'prevNetProfit'
      : metric === 'orders'
      ? 'prevOrders'
      : 'prevAov';

  const metricLabel =
    metric === 'revenue'
      ? 'Revenue (₹)'
      : metric === 'grossProfit'
      ? 'Gross Profit (₹)'
      : metric === 'netProfit'
      ? 'Net Profit (₹)'
      : metric === 'orders'
      ? 'Orders'
      : 'Avg Order Value (₹)';

  const hasAnyData = data.some(
    (d) => d[currentKey] > 0 || d[prevKey] > 0
  );

  return (
    <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-espresso-brown">
            Revenue &amp; Performance Trend
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-0.5">
            Current period vs. equivalent previous period ({metricLabel})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Metric Switcher */}
          <div className="inline-flex rounded-lg border-2 border-espresso-brown overflow-hidden bg-warm-cream">
            {(
              [
                { id: 'revenue', label: 'Revenue' },
                { id: 'grossProfit', label: 'Gross Profit' },
                { id: 'netProfit', label: 'Net Profit' },
                { id: 'orders', label: 'Orders' },
                { id: 'aov', label: 'AOV' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetric(m.id)}
                className={clsx(
                  'px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer',
                  metric === m.id
                    ? 'bg-espresso-brown text-warm-cream'
                    : 'text-espresso-brown hover:bg-white'
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Granularity Switcher */}
          <div className="inline-flex rounded-lg border-2 border-espresso-brown overflow-hidden bg-warm-cream">
            {(['daily', 'weekly', 'monthly'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onGranularityChange(g)}
                className={clsx(
                  'px-3 py-1.5 text-xs font-bold capitalize transition-colors cursor-pointer',
                  granularity === g
                    ? 'bg-admin-caramel text-espresso-brown'
                    : 'text-espresso-brown hover:bg-white'
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!hasAnyData ? (
        <div className="h-72 flex flex-col items-center justify-center border-2 border-dashed border-espresso-brown/30 rounded-xl bg-warm-cream/40 text-center p-6">
          <p className="font-display text-lg font-bold text-espresso-brown">
            No order activity in this period
          </p>
          <p className="text-xs text-espresso-brown/70 mt-1">
            Try switching to a broader date range such as Last 30 Days.
          </p>
        </div>
      ) : (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" />
              <XAxis
                dataKey="label"
                tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
                tickLine={false}
                tickFormatter={(val: number) =>
                  metric === 'orders' ? `${val}` : `₹${val}`
                }
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #38271F',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0px #38271F',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                formatter={(value: unknown, name: unknown) => {
                  const num = Number(value ?? 0);
                  const formatted =
                    metric === 'orders'
                      ? `${num} orders`
                      : `₹${num.toLocaleString('en-IN')}`;
                  return [formatted, String(name)];
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 700 }} />
              <Line
                type="monotone"
                dataKey={currentKey}
                name="Current Period"
                stroke="#38271F"
                strokeWidth={3}
                dot={{ r: 3.5, fill: '#38271F', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#B9855B', stroke: '#38271F', strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey={prevKey}
                name="Previous Period"
                stroke="#B9855B"
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
