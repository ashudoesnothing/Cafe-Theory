import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import type { ProductRevenueSlice } from '../../types/admin';

const DONUT_COLORS = [
  '#38271F',
  '#B9855B',
  '#87917A',
  '#6B4E3D',
  '#D4A984',
  '#5A6350',
];

export function ProductRevenueDonut({
  slices,
}: {
  slices: ProductRevenueSlice[];
}) {
  return (
    <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
      <div>
        <h2 className="font-display text-xl font-bold text-espresso-brown">
          Revenue by Product
        </h2>
        <p className="text-xs text-espresso-brown/70 mt-0.5">
          Share of item revenue across top-earning menu items
        </p>
      </div>

      {slices.length === 0 ? (
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-espresso-brown/30 rounded-xl bg-warm-cream/40 text-xs font-semibold text-espresso-brown/70">
          No product sales recorded in this date range.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="revenue"
                  nameKey="productName"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={86}
                  paddingAngle={2}
                  stroke="#38271F"
                  strokeWidth={2}
                >
                  {slices.map((s, idx) => (
                    <Cell
                      key={s.productName}
                      fill={DONUT_COLORS[idx % DONUT_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const item = payload[0].payload as ProductRevenueSlice;
                    return (
                      <div className="bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm p-2.5 text-xs space-y-0.5">
                        <p className="font-extrabold text-espresso-brown">
                          {item.productName}
                        </p>
                        <p>Revenue: ₹{item.revenue.toLocaleString('en-IN')}</p>
                        <p>Share: {item.percentage}% ({item.units} sold)</p>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="space-y-2.5">
            {slices.map((s, idx) => (
              <li
                key={s.productName}
                className="flex items-center justify-between gap-2 text-xs border-b border-espresso-brown/10 pb-2 last:border-b-0"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-3 h-3 rounded-sm border border-espresso-brown shrink-0"
                    style={{
                      backgroundColor: DONUT_COLORS[idx % DONUT_COLORS.length],
                    }}
                  />
                  <span className="font-bold text-espresso-brown truncate">
                    {s.productName}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-extrabold text-espresso-brown">
                    ₹{s.revenue.toFixed(0)}
                  </span>
                  <span className="text-espresso-brown/65 ml-1.5">
                    ({s.percentage}%)
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
