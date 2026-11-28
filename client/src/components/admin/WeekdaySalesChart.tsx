import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import type { WeekdaySalePoint } from '../../types/admin';

export interface WeekdaySalesChartProps {
  days: WeekdaySalePoint[];
  busiest: WeekdaySalePoint | null;
  slowest: WeekdaySalePoint | null;
}

export function WeekdaySalesChart({
  days,
  busiest,
  slowest,
}: WeekdaySalesChartProps) {
  const hasSales = days.some((d) => d.orders > 0);

  return (
    <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso-brown">
            Sales by Weekday
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-0.5">
            Revenue, order volume, and average ticket size across the week
          </p>
        </div>

        {hasSales && (
          <div className="flex flex-wrap gap-2">
            {busiest && (
              <span className="px-2.5 py-1 rounded-md bg-espresso-brown text-warm-cream text-[11px] font-bold">
                Busiest: {busiest.weekday} (₹{busiest.revenue.toFixed(0)})
              </span>
            )}
            {slowest && (
              <span className="px-2.5 py-1 rounded-md bg-muted-sage/25 border border-espresso-brown text-espresso-brown text-[11px] font-bold">
                Slowest: {slowest.weekday} (₹{slowest.revenue.toFixed(0)})
              </span>
            )}
          </div>
        )}
      </div>

      {!hasSales ? (
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-espresso-brown/30 rounded-xl bg-warm-cream/40 text-xs font-semibold text-espresso-brown/70">
          No weekday sales recorded in the selected period.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={days}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="4 4" stroke="#38271F20" vertical={false} />
              <XAxis
                dataKey="weekday"
                tick={{ fill: '#38271F', fontSize: 12, fontWeight: 700 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#38271F', fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: '#38271F', strokeWidth: 2 }}
                tickLine={false}
                tickFormatter={(v: number) => `₹${v}`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const d = payload[0].payload as WeekdaySalePoint;
                  return (
                    <div className="bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm p-3 text-xs space-y-1">
                      <p className="font-extrabold text-espresso-brown">
                        {d.fullName}
                      </p>
                      <p>Revenue: ₹{d.revenue.toLocaleString('en-IN')}</p>
                      <p>Orders: {d.orders}</p>
                      <p>Avg Order Value: ₹{d.aov.toFixed(0)}</p>
                    </div>
                  );
                }}
              />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]} stroke="#38271F" strokeWidth={2}>
                {days.map((entry) => {
                  let fill = '#B9855B';
                  if (busiest && entry.weekday === busiest.weekday) {
                    fill = '#38271F';
                  } else if (slowest && entry.weekday === slowest.weekday) {
                    fill = '#87917A';
                  }
                  return <Cell key={entry.weekday} fill={fill} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
