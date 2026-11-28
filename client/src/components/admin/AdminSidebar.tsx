import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Coffee,
  BarChart3,
  Lightbulb,
  TrendingUp,
  Boxes,
  Wallet,
  FileSpreadsheet,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useState } from 'react';

export interface AdminNavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Orders & Sales', to: '/admin/orders', icon: ShoppingBag },
  { label: 'Menu & Products', to: '/admin/menu', icon: Coffee },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Smart Insights', to: '/admin/insights', icon: Lightbulb },
  { label: 'Sales Forecasting', to: '/admin/forecasting', icon: TrendingUp },
  { label: 'Inventory', to: '/admin/inventory', icon: Boxes },
  { label: 'Financials', to: '/admin/financials', icon: Wallet },
  { label: 'One-Click Reports', to: '/admin/reports', icon: FileSpreadsheet },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export interface AdminSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function AdminSidebar({
  isCollapsed,
  onToggleCollapse,
}: AdminSidebarProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActiveItem = (item: AdminNavItem) => {
    if (item.exact) return location.pathname === item.to;
    return location.pathname.startsWith(item.to);
  };

  const renderLinks = (collapsed: boolean, onNavigate?: () => void) => (
    <ul className="space-y-1.5 px-3">
      {ADMIN_NAV_ITEMS.map((item, idx) => {
        const Icon = item.icon;
        const active = isActiveItem(item);
        const showDivider = idx === 3 || idx === 6 || idx === 8;

        return (
          <li key={item.to}>
            {showDivider && !collapsed && (
              <div className="my-2.5 border-t border-white/15" />
            )}
            <NavLink
              to={item.to}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 transition-all text-sm font-semibold',
                collapsed && 'justify-center px-0',
                active
                  ? 'bg-warm-cream text-espresso-brown border-espresso-brown shadow-[3px_3px_0px_#B9855B]'
                  : 'border-transparent text-warm-cream/80 hover:text-white hover:bg-white/10'
              )}
            >
              <Icon
                className={clsx(
                  'w-4 h-4 shrink-0',
                  active ? 'text-espresso-brown' : 'text-admin-caramel'
                )}
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={clsx(
          'hidden lg:flex flex-col justify-between bg-espresso-brown text-warm-cream shrink-0 sticky top-0 h-screen border-r-3 border-espresso-brown transition-[width] duration-200 z-30 select-none',
          isCollapsed ? 'w-[76px]' : 'w-[256px]'
        )}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand Header */}
          <div
            className={clsx(
              'h-20 flex items-center gap-3 border-b-2 border-white/15 shrink-0',
              isCollapsed ? 'justify-center px-2' : 'px-5'
            )}
          >
            <div className="w-10 h-10 rounded-lg bg-warm-cream border-2 border-admin-caramel flex items-center justify-center shrink-0">
              <img
                src="/logo/cup-theory-icon.svg"
                alt="Cup Theory"
                className="w-6 h-6"
              />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <span className="font-display text-lg font-extrabold tracking-tight text-warm-cream block leading-none">
                  CUP THEORY
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-admin-caramel mt-1 block">
                  Admin BI
                </span>
              </div>
            )}
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Admin Navigation"
            className="flex-1 overflow-y-auto py-4 scrollbar-hide"
          >
            {renderLinks(isCollapsed)}
          </nav>
        </div>

        {/* Collapse Toggle */}
        <div className="p-3 border-t border-white/15 shrink-0">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={clsx(
              'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border-2 border-white/20 text-warm-cream/90 hover:bg-white/10 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer',
              isCollapsed && 'justify-center px-0'
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Menu Trigger Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open admin menu"
        className="lg:hidden fixed bottom-5 right-5 z-40 w-12 h-12 rounded-xl bg-espresso-brown text-warm-cream border-2 border-espresso-brown shadow-[4px_4px_0px_#B9855B] flex items-center justify-center cursor-pointer"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-espresso-brown/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-espresso-brown text-warm-cream h-full flex flex-col border-r-3 border-espresso-brown z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-warm-cream border-2 border-admin-caramel flex items-center justify-center">
                  <img
                    src="/logo/cup-theory-icon.svg"
                    alt="Cup Theory"
                    className="w-5 h-5"
                  />
                </div>
                <span className="font-display text-lg font-extrabold text-warm-cream">
                  CUP THEORY
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              {renderLinks(false, () => setMobileOpen(false))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
