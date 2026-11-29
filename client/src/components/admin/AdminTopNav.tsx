import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  RefreshCw,
  Calendar,
  ChevronDown,
  Store,
  Clock,
  LogOut,
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { useAdminAuthStore } from '../../store/adminAuthStore';
import type { DateRangePreset, AdminRecentOrder } from '../../types/admin';

const DATE_RANGE_OPTIONS: Array<{ value: DateRangePreset; label: string }> = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: 'this_month', label: 'This Month' },
  { value: 'last_month', label: 'Last Month' },
  { value: 'custom', label: 'Custom Range' },
];

export interface AdminTopNavProps {
  pageTitle: string;
  range: DateRangePreset;
  onRangeChange: (range: DateRangePreset) => void;
  customStart: string;
  customEnd: string;
  onCustomDatesChange: (start: string, end: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated: string | null;
  recentOrders: AdminRecentOrder[];
}

export function AdminTopNav({
  pageTitle,
  range,
  onRangeChange,
  customStart,
  customEnd,
  onCustomDatesChange,
  onRefresh,
  isRefreshing,
  lastUpdated,
  recentOrders,
}: AdminTopNavProps) {
  const navigate = useNavigate();
  const { admin, logout } = useAdminAuthStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const handleAdminLogout = async () => {
    setProfileOpen(false);
    await logout();
    toast.success('Signed out of Admin Portal');
    navigate('/admin/login');
  };

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const pendingCount = recentOrders.filter((o) =>
    ['pending', 'confirmed', 'preparing'].includes(o.status)
  ).length;

  return (
    <header className="sticky top-0 z-20 bg-warm-cream/95 backdrop-blur-sm border-b-2 border-espresso-brown px-4 sm:px-6 lg:px-8 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Page Heading & Welcome */}
        <div>
          <h1 className="font-display text-2xl font-extrabold text-espresso-brown leading-tight">
            {pageTitle}
          </h1>
          <p className="text-xs font-medium text-espresso-brown/70">
            Welcome back to Cup Theory Command Centre
          </p>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Date Range Selector */}
          <div className="flex items-center gap-2 bg-white border-2 border-espresso-brown rounded-lg px-3 py-1.5 shadow-admin-sm">
            <Calendar className="w-4 h-4 text-admin-caramel shrink-0" />
            <select
              aria-label="Select date range"
              value={range}
              onChange={(e) => onRangeChange(e.target.value as DateRangePreset)}
              className="bg-transparent text-xs sm:text-sm font-bold text-espresso-brown focus:outline-none cursor-pointer"
            >
              {DATE_RANGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Date Inputs */}
          {range === 'custom' && (
            <div className="flex items-center gap-1.5 bg-white border-2 border-espresso-brown rounded-lg px-2.5 py-1 shadow-admin-sm">
              <input
                type="date"
                aria-label="Custom start date"
                value={customStart}
                onChange={(e) => onCustomDatesChange(e.target.value, customEnd)}
                className="text-xs font-semibold text-espresso-brown bg-transparent focus:outline-none"
              />
              <span className="text-xs text-espresso-brown/60">to</span>
              <input
                type="date"
                aria-label="Custom end date"
                value={customEnd}
                onChange={(e) => onCustomDatesChange(customStart, e.target.value)}
                className="text-xs font-semibold text-espresso-brown bg-transparent focus:outline-none"
              />
            </div>
          )}

          {/* Refresh Indicator + Timestamp */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            title={
              lastUpdated
                ? `Last updated: ${new Date(lastUpdated).toLocaleTimeString('en-IN')}`
                : 'Refresh dashboard'
            }
            className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-espresso-brown rounded-lg shadow-admin-sm hover:bg-warm-cream text-xs font-bold text-espresso-brown transition-all active:translate-x-[1px] active:translate-y-[1px] cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={clsx('w-3.5 h-3.5', isRefreshing && 'animate-spin')}
            />
            <span className="hidden md:inline">
              {lastUpdated
                ? `Updated ${new Date(lastUpdated).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}`
                : 'Refresh'}
            </span>
          </button>

          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-lg bg-white border-2 border-espresso-brown shadow-admin-sm flex items-center justify-center hover:bg-warm-cream transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4 text-espresso-brown" />
              {pendingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-md bg-admin-caramel text-espresso-brown border border-espresso-brown text-[10px] font-extrabold flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white border-2 border-espresso-brown rounded-xl shadow-admin py-2 z-50">
                <div className="px-4 py-2 border-b border-espresso-brown/15 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-espresso-brown">
                    Activity Alerts
                  </span>
                  <span className="text-[11px] font-bold text-admin-caramel">
                    {pendingCount} active
                  </span>
                </div>
                {recentOrders.length === 0 ? (
                  <p className="px-4 py-4 text-xs text-espresso-brown/70">
                    No recent order notifications.
                  </p>
                ) : (
                  <ul className="divide-y divide-espresso-brown/10 max-h-60 overflow-y-auto">
                    {recentOrders.slice(0, 4).map((o) => (
                      <li key={o.id} className="px-4 py-2.5 text-xs">
                        <div className="flex justify-between font-bold text-espresso-brown">
                          <span>{o.orderNumber}</span>
                          <span className="uppercase">{o.status}</span>
                        </div>
                        <p className="text-espresso-brown/70 mt-0.5 truncate">
                          {o.customerName} • ₹{o.total.toFixed(0)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-lg bg-white border-2 border-espresso-brown shadow-admin-sm hover:bg-warm-cream transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-md bg-espresso-brown text-warm-cream text-xs font-extrabold flex items-center justify-center">
                AD
              </div>
              <span className="hidden sm:block text-xs font-bold text-espresso-brown">
                Admin
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-espresso-brown/70" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border-2 border-espresso-brown rounded-xl shadow-admin py-2 z-50">
                <div className="px-4 py-2 border-b border-espresso-brown/15">
                  <p className="text-xs font-extrabold text-espresso-brown">
                    {admin?.name || 'Café Administrator'}
                  </p>
                  <p className="text-[11px] text-espresso-brown/70 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" /> {admin?.email || 'Live PostgreSQL BI'}
                  </p>
                </div>
                <Link
                  to="/"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-espresso-brown hover:bg-warm-cream transition-colors"
                >
                  <Store className="w-4 h-4 text-admin-caramel" />
                  Open Customer Portal
                </Link>
                <button
                  type="button"
                  onClick={handleAdminLogout}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors cursor-pointer border-t border-espresso-brown/10"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
