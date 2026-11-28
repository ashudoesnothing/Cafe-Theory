import { useState, useCallback, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { AdminSidebar } from './AdminSidebar';
import { ADMIN_NAV_ITEMS } from './adminNavItems';
import { AdminTopNav } from './AdminTopNav';
import { adminApi } from '../../services/adminApi';
import type {
  AdminDashboardData,
  DateRangePreset,
  TrendGranularity,
} from '../../types/admin';

export interface AdminOutletContext {
  dashboard: AdminDashboardData | null;
  isLoading: boolean;
  error: string | null;
  range: DateRangePreset;
  granularity: TrendGranularity;
  setGranularity: (g: TrendGranularity) => void;
  refresh: () => void;
}

function toInputDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function AdminLayout() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [range, setRange] = useState<DateRangePreset>('30d');
  const [granularity, setGranularity] = useState<TrendGranularity>('daily');
  const [customStart, setCustomStart] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14);
    return toInputDate(d);
  });
  const [customEnd, setCustomEnd] = useState<string>(() => toInputDate(new Date()));

  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await adminApi.getDashboard({
        range,
        granularity,
        startDate: customStart,
        endDate: customEnd,
      });
      setDashboard(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load dashboard';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [range, granularity, customStart, customEnd]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const currentNav = ADMIN_NAV_ITEMS.find((item) =>
    item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );
  const pageTitle = currentNav?.label || 'Dashboard';

  return (
    <div className="min-h-screen flex bg-warm-cream text-espresso-brown">
      <AdminSidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((c) => !c)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopNav
          pageTitle={pageTitle}
          range={range}
          onRangeChange={setRange}
          customStart={customStart}
          customEnd={customEnd}
          onCustomDatesChange={(s, e) => {
            setCustomStart(s);
            setCustomEnd(e);
          }}
          onRefresh={loadDashboard}
          isRefreshing={isLoading}
          lastUpdated={dashboard?.meta.lastUpdated || null}
          recentOrders={dashboard?.recentOrders || []}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          <Outlet
            context={
              {
                dashboard,
                isLoading,
                error,
                range,
                granularity,
                setGranularity,
                refresh: loadDashboard,
              } satisfies AdminOutletContext
            }
          />
        </main>
      </div>
    </div>
  );
}
