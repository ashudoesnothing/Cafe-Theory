import {
  IndianRupee,
  ShoppingBag,
  Receipt,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import type { AdminDashboardData } from '../../types/admin';

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data || data.length < 2) {
    return <div className="h-8 w-20 border-b-2 border-dashed border-espresso-brown/20" />;
  }

  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const width = 84;
  const height = 32;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / span) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible shrink-0"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

function TrendBadge({ changePercent }: { changePercent: number | null }) {
  if (changePercent === null) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-espresso-brown/65">
        <Minus className="w-3.5 h-3.5" />
        No prior data
      </span>
    );
  }

  const isPositive = changePercent > 0;
  const isNeutral = changePercent === 0;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 text-xs font-extrabold',
        isPositive
          ? 'text-emerald-800'
          : isNeutral
          ? 'text-espresso-brown/70'
          : 'text-red-700'
      )}
    >
      {isPositive ? (
        <TrendingUp className="w-3.5 h-3.5" />
      ) : isNeutral ? (
        <Minus className="w-3.5 h-3.5" />
      ) : (
        <TrendingDown className="w-3.5 h-3.5" />
      )}
      {isPositive ? '+' : ''}
      {changePercent}% vs previous period
    </span>
  );
}

export function AdminKpiCards({ kpis }: { kpis: AdminDashboardData['kpis'] }) {
  return (
    <section
      aria-label="Key Performance Indicators"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4"
    >
      {/* 1. Total Revenue */}
      <article className="bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-xl shadow-[5px_5px_0px_#B9855B] p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-admin-caramel">
            Total Revenue
          </span>
          <div className="w-8 h-8 rounded-lg bg-admin-caramel text-espresso-brown flex items-center justify-center border border-warm-cream/20">
            <IndianRupee className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-end justify-between gap-2">
          <p className="font-display text-3xl font-black tracking-tight">
            ₹{kpis.totalRevenue.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <Sparkline data={kpis.totalRevenue.sparkline} color="#B9855B" />
        </div>
        <div className="pt-2 border-t border-white/15">
          {kpis.totalRevenue.changePercent === null ? (
            <span className="text-xs font-semibold text-warm-cream/70">
              No prior period orders
            </span>
          ) : (
            <span className="text-xs font-bold text-warm-cream/90">
              {kpis.totalRevenue.changePercent >= 0 ? '+' : ''}
              {kpis.totalRevenue.changePercent}% vs previous period
            </span>
          )}
        </div>
      </article>

      {/* 2. Total Orders */}
      <article className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
            Total Orders
          </span>
          <div className="w-8 h-8 rounded-lg bg-warm-cream border-2 border-espresso-brown flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-espresso-brown" />
          </div>
        </div>
        <div className="flex items-end justify-between gap-2">
          <p className="font-display text-3xl font-black text-espresso-brown">
            {kpis.totalOrders.value.toLocaleString('en-IN')}
          </p>
          <Sparkline data={kpis.totalOrders.sparkline} color="#38271F" />
        </div>
        <div className="pt-2 border-t border-espresso-brown/15">
          <TrendBadge changePercent={kpis.totalOrders.changePercent} />
        </div>
      </article>

      {/* 3. Average Order Value */}
      <article className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
            Avg Order Value
          </span>
          <div className="w-8 h-8 rounded-lg bg-muted-sage/25 border-2 border-espresso-brown flex items-center justify-center">
            <Receipt className="w-4 h-4 text-espresso-brown" />
          </div>
        </div>
        <div className="flex items-end justify-between gap-2">
          <p className="font-display text-3xl font-black text-espresso-brown">
            ₹{kpis.averageOrderValue.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <Sparkline data={kpis.averageOrderValue.sparkline} color="#87917A" />
        </div>
        <div className="pt-2 border-t border-espresso-brown/15">
          <TrendBadge changePercent={kpis.averageOrderValue.changePercent} />
        </div>
      </article>

      {/* 4. Gross Profit */}
      {kpis.grossProfit.available ? (
        <article className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              Gross Profit
            </span>
            <span className="px-2 py-0.5 rounded bg-muted-sage/25 border border-espresso-brown text-[10px] font-extrabold text-espresso-brown">
              {kpis.grossProfit.marginPercent}% margin
            </span>
          </div>
          <div className="flex items-end justify-between gap-2">
            <p className="font-display text-3xl font-black text-espresso-brown">
              ₹{kpis.grossProfit.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
            <Sparkline data={kpis.grossProfit.sparkline} color="#87917A" />
          </div>
          <div className="pt-2 border-t border-espresso-brown/15">
            <TrendBadge changePercent={kpis.grossProfit.changePercent} />
          </div>
        </article>
      ) : (
        <article className="bg-warm-cream/60 border-2 border-dashed border-espresso-brown rounded-xl shadow-admin-sm p-5 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              Gross Profit
            </span>
            <AlertCircle className="w-4 h-4 text-admin-caramel" />
          </div>
          <div>
            <span className="inline-block px-2.5 py-1 rounded-md bg-white border-2 border-espresso-brown text-xs font-extrabold uppercase tracking-wider text-espresso-brown">
              Unavailable
            </span>
          </div>
          <p className="text-[11px] font-medium text-espresso-brown/75 leading-snug">
            {kpis.grossProfit.reason}
          </p>
        </article>
      )}

      {/* 5. Net Profit */}
      {kpis.netProfit.available ? (
        <article className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              Net Profit
            </span>
            <span
              className={clsx(
                'px-2 py-0.5 rounded border border-espresso-brown text-[10px] font-extrabold',
                kpis.netProfit.value >= 0
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-red-100 text-red-900'
              )}
            >
              {kpis.netProfit.marginPercent}% margin
            </span>
          </div>
          <div className="flex items-end justify-between gap-2">
            <p
              className={clsx(
                'font-display text-3xl font-black',
                kpis.netProfit.value >= 0 ? 'text-espresso-brown' : 'text-red-700'
              )}
            >
              {kpis.netProfit.value < 0 ? '-' : ''}₹
              {Math.abs(kpis.netProfit.value).toLocaleString('en-IN', {
                maximumFractionDigits: 0,
              })}
            </p>
            <Sparkline
              data={kpis.netProfit.sparkline}
              color={kpis.netProfit.value >= 0 ? '#38271F' : '#b91c1c'}
            />
          </div>
          <div className="pt-2 border-t border-espresso-brown/15">
            <TrendBadge changePercent={kpis.netProfit.changePercent} />
          </div>
        </article>
      ) : (
        <article className="bg-warm-cream/60 border-2 border-dashed border-espresso-brown rounded-xl shadow-admin-sm p-5 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              Net Profit
            </span>
            <AlertCircle className="w-4 h-4 text-admin-caramel" />
          </div>
          <div>
            <span className="inline-block px-2.5 py-1 rounded-md bg-white border-2 border-espresso-brown text-xs font-extrabold uppercase tracking-wider text-espresso-brown">
              Unavailable
            </span>
          </div>
          <p className="text-[11px] font-medium text-espresso-brown/75 leading-snug">
            {kpis.netProfit.reason}
          </p>
        </article>
      )}
    </section>
  );
}
