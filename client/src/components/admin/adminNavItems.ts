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
} from 'lucide-react';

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
