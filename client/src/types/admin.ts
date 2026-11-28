export type DateRangePreset =
  | 'today'
  | 'yesterday'
  | '7d'
  | '30d'
  | 'this_month'
  | 'last_month'
  | 'custom';

export type TrendGranularity = 'daily' | 'weekly' | 'monthly';

export interface KpiMetric {
  value: number;
  previousValue: number;
  changePercent: number | null;
  sparkline: number[];
}

export interface ProfitKpiMetric {
  available: true;
  value: number;
  previousValue: number;
  changePercent: number | null;
  marginPercent: number;
  sparkline: number[];
}

export interface UnavailableProfitMetric {
  available: false;
  reason: string;
}

export interface RevenueTrendPoint {
  key: string;
  label: string;
  revenue: number;
  prevRevenue: number;
  cogs: number;
  prevCogs: number;
  grossProfit: number;
  prevGrossProfit: number;
  netProfit: number;
  prevNetProfit: number;
  operatingExpenses: number;
  orders: number;
  prevOrders: number;
  aov: number;
  prevAov: number;
}

export interface WeekdaySalePoint {
  weekday: string;
  fullName: string;
  revenue: number;
  orders: number;
  aov: number;
}

export interface ProductRevenueSlice {
  productId: string | null;
  productName: string;
  revenue: number;
  units: number;
  percentage: number;
}

export interface HeatmapCell {
  day: string;
  fullDay: string;
  slotKey: string;
  slotLabel: string;
  orders: number;
  revenue: number;
}

export interface TopProductItem {
  productId: string | null;
  productName: string;
  image: string | null;
  unitsSold: number;
  revenue: number;
  percentageOfSales: number;
}

export interface AdminRecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  itemCount: number;
  itemsSummary: string;
  extraItemsCount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  orderType: string;
  createdAt: string;
}

export interface LowStockItem {
  id: string;
  name: string;
  availableQty: number;
  minStockLevel: number;
  unit: string;
  daysRemaining: number;
  status: 'low' | 'critical' | 'reorder';
}

export interface BusinessInsight {
  id: string;
  title: string;
  metric: string;
  comparison: string;
  linkTo: string;
  linkLabel: string;
}

export interface AdminDashboardData {
  meta: {
    range: DateRangePreset;
    granularity: TrendGranularity;
    currentStart: string;
    currentEnd: string;
    lastUpdated: string;
    isDemoData?: boolean;
  };
  kpis: {
    totalRevenue: KpiMetric;
    totalOrders: KpiMetric;
    averageOrderValue: KpiMetric;
    grossProfit: ProfitKpiMetric | UnavailableProfitMetric;
    netProfit: ProfitKpiMetric | UnavailableProfitMetric;
  };
  financials: {
    isDemoData: boolean;
    revenue: number;
    cogs: number;
    grossProfit: number;
    grossMargin: number;
    operatingExpenses: number;
    netProfit: number;
    netMargin: number;
    expenseBreakdown: Array<{
      category: string;
      amount: number;
      percentage: number;
    }>;
  };
  revenueTrend: RevenueTrendPoint[];
  weekdaySales: {
    days: WeekdaySalePoint[];
    busiest: WeekdaySalePoint | null;
    slowest: WeekdaySalePoint | null;
  };
  revenueByProduct: ProductRevenueSlice[];
  peakHours: {
    slots: Array<{ key: string; label: string }>;
    days: string[];
    cells: HeatmapCell[];
    peak: HeatmapCell | null;
    quietest: HeatmapCell | null;
  };
  topProducts: TopProductItem[];
  recentOrders: AdminRecentOrder[];
  lowStockAlerts: {
    configured: boolean;
    items: LowStockItem[];
  };
  insights: BusinessInsight[];
}
