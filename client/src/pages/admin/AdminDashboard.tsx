import { useOutletContext } from 'react-router-dom';
import { CalendarDays, Activity, RefreshCw } from 'lucide-react';
import type { AdminOutletContext } from '../../components/admin/AdminLayout';
import { AdminKpiCards } from '../../components/admin/AdminKpiCards';
import { RevenueTrendChart } from '../../components/admin/RevenueTrendChart';
import { WeekdaySalesChart } from '../../components/admin/WeekdaySalesChart';
import { ProductRevenueDonut } from '../../components/admin/ProductRevenueDonut';
import { PeakHoursHeatmap } from '../../components/admin/PeakHoursHeatmap';
import { TopProductsAndOrders } from '../../components/admin/TopProductsAndOrders';
import { LowStockAndInsights } from '../../components/admin/LowStockAndInsights';

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-36 bg-white border-2 border-espresso-brown/30 rounded-xl"
          />
        ))}
      </div>
      <div className="h-96 bg-white border-2 border-espresso-brown/30 rounded-xl" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-80 bg-white border-2 border-espresso-brown/30 rounded-xl" />
        <div className="h-80 bg-white border-2 border-espresso-brown/30 rounded-xl" />
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const {
    dashboard,
    isLoading,
    error,
    granularity,
    setGranularity,
    refresh,
  } = useOutletContext<AdminOutletContext>();

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-8">
      {/* Editorial Dashboard Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-espresso-brown/20">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-espresso-brown tracking-tight">
            Good morning, Admin.
          </h2>
          <p className="text-sm sm:text-base font-medium text-espresso-brown/75 mt-1.5">
            Here&apos;s what&apos;s brewing at Cup Theory today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {dashboard?.meta.isDemoData && (
            <span
              title="Simulated demo cost & operating expense estimates are active"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-admin-caramel/35 border-2 border-espresso-brown rounded-lg text-xs font-extrabold uppercase tracking-wider text-espresso-brown"
            >
              Simulated Demo Data
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold text-espresso-brown">
            <CalendarDays className="w-3.5 h-3.5 text-admin-caramel" />
            {todayLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted-sage/25 border-2 border-espresso-brown rounded-lg text-xs font-extrabold text-espresso-brown">
            <Activity className="w-3.5 h-3.5 text-emerald-700" />
            Live PostgreSQL
          </span>
        </div>
      </section>

      {error && !dashboard ? (
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-8 text-center space-y-4">
          <p className="text-sm font-bold text-red-700">{error}</p>
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso-brown text-warm-cream rounded-lg border-2 border-espresso-brown shadow-admin-sm text-xs font-bold cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      ) : isLoading && !dashboard ? (
        <DashboardSkeleton />
      ) : dashboard ? (
        <div className="space-y-8">
          {/* 5 KPI Cards */}
          <AdminKpiCards kpis={dashboard.kpis} />

          {/* Main Dominant Revenue Trend Chart */}
          <RevenueTrendChart
            data={dashboard.revenueTrend}
            granularity={granularity}
            onGranularityChange={setGranularity}
          />

          {/* Weekday Sales + Revenue by Product Donut */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <WeekdaySalesChart
              days={dashboard.weekdaySales.days}
              busiest={dashboard.weekdaySales.busiest}
              slowest={dashboard.weekdaySales.slowest}
            />
            <ProductRevenueDonut slices={dashboard.revenueByProduct} />
          </div>

          {/* Peak Hours Heatmap */}
          <PeakHoursHeatmap peakHours={dashboard.peakHours} />

          {/* Top 5 Products + Recent Orders */}
          <TopProductsAndOrders
            topProducts={dashboard.topProducts}
            recentOrders={dashboard.recentOrders}
          />

          {/* Low Stock Alerts + Quick Business Insights */}
          <LowStockAndInsights
            lowStockAlerts={dashboard.lowStockAlerts}
            insights={dashboard.insights}
          />
        </div>
      ) : null}
    </div>
  );
}
