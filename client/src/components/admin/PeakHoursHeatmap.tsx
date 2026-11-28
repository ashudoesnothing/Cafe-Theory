import { useState } from 'react';
import { clsx } from 'clsx';
import type { AdminDashboardData, HeatmapCell } from '../../types/admin';

export function PeakHoursHeatmap({
  peakHours,
}: {
  peakHours: AdminDashboardData['peakHours'];
}) {
  const [hovered, setHovered] = useState<HeatmapCell | null>(null);

  const maxOrders = Math.max(
    1,
    ...peakHours.cells.map((c) => c.orders)
  );
  const hasActivity = peakHours.cells.some((c) => c.orders > 0);

  const getCellStyle = (orders: number) => {
    if (orders === 0) return 'bg-warm-cream/60 text-espresso-brown/40';
    const ratio = orders / maxOrders;
    if (ratio >= 0.75) return 'bg-espresso-brown text-warm-cream font-extrabold';
    if (ratio >= 0.45) return 'bg-admin-caramel text-espresso-brown font-bold';
    return 'bg-admin-caramel/40 text-espresso-brown font-semibold';
  };

  return (
    <section className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-espresso-brown">
            Peak Hours Heatmap
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-0.5">
            Order activity by day of week and time interval from actual timestamps
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px] font-bold">
          {peakHours.peak && (
            <span className="px-2.5 py-1 rounded-md bg-espresso-brown text-warm-cream">
              Peak: {peakHours.peak.day} {peakHours.peak.slotLabel} (
              {peakHours.peak.orders})
            </span>
          )}
          {peakHours.quietest && (
            <span className="px-2.5 py-1 rounded-md bg-muted-sage/25 border border-espresso-brown text-espresso-brown">
              Quietest: {peakHours.quietest.day} {peakHours.quietest.slotLabel} (
              {peakHours.quietest.orders})
            </span>
          )}
        </div>
      </div>

      {/* Hover readout bar */}
      <div className="min-h-[28px] px-3 py-1.5 rounded-lg bg-warm-cream border border-espresso-brown/30 text-xs font-semibold text-espresso-brown flex items-center justify-between">
        {hovered ? (
          <span>
            <strong>{hovered.fullDay}</strong> • {hovered.slotLabel} —{' '}
            <strong>{hovered.orders}</strong>{' '}
            {hovered.orders === 1 ? 'order' : 'orders'} (₹
            {hovered.revenue.toLocaleString('en-IN')})
          </span>
        ) : (
          <span className="text-espresso-brown/65">
            {hasActivity
              ? 'Hover any cell to inspect order count and revenue.'
              : 'No order timestamps recorded in this period.'}
          </span>
        )}
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[540px]">
          {/* Column Headers */}
          <div className="grid grid-cols-8 gap-1.5 mb-1.5 text-[11px] font-bold text-espresso-brown/75 text-center">
            <div />
            {peakHours.slots.map((slot) => (
              <div key={slot.key} className="py-1 truncate">
                {slot.label}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="space-y-1.5">
            {peakHours.days.map((day) => (
              <div key={day} className="grid grid-cols-8 gap-1.5 items-center">
                <div className="text-xs font-extrabold text-espresso-brown pr-2">
                  {day}
                </div>
                {peakHours.slots.map((slot) => {
                  const cell = peakHours.cells.find(
                    (c) => c.day === day && c.slotKey === slot.key
                  )!;
                  return (
                    <button
                      key={`${day}-${slot.key}`}
                      type="button"
                      onMouseEnter={() => setHovered(cell)}
                      onFocus={() => setHovered(cell)}
                      onMouseLeave={() => setHovered(null)}
                      className={clsx(
                        'h-9 rounded-md border border-espresso-brown/30 text-xs transition-transform hover:scale-105 hover:border-espresso-brown cursor-default flex items-center justify-center',
                        getCellStyle(cell.orders)
                      )}
                      aria-label={`${cell.fullDay} ${cell.slotLabel}: ${cell.orders} orders, ₹${cell.revenue}`}
                    >
                      {cell.orders > 0 ? cell.orders : '·'}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
