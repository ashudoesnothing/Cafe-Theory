export type DateRangePreset = 'today' | 'yesterday' | '7d' | '30d' | 'this_month' | 'last_month' | 'custom';
export type TrendGranularity = 'daily' | 'weekly' | 'monthly';
interface DateWindow {
    currentStart: Date;
    currentEnd: Date;
    previousStart: Date;
    previousEnd: Date;
}
export declare function resolveDateWindow(range: DateRangePreset, customStart?: string, customEnd?: string): DateWindow;
export declare function getAdminDashboardData(params: {
    range?: DateRangePreset;
    granularity?: TrendGranularity;
    startDate?: string;
    endDate?: string;
}): Promise<{
    meta: {
        range: DateRangePreset;
        granularity: TrendGranularity;
        currentStart: string;
        currentEnd: string;
        lastUpdated: string;
        isDemoData: boolean;
    };
    kpis: {
        totalRevenue: {
            value: number;
            previousValue: number;
            changePercent: number | null;
            sparkline: number[];
        };
        totalOrders: {
            value: number;
            previousValue: number;
            changePercent: number | null;
            sparkline: number[];
        };
        averageOrderValue: {
            value: number;
            previousValue: number;
            changePercent: number | null;
            sparkline: number[];
        };
        grossProfit: {
            available: true;
            value: number;
            previousValue: number;
            changePercent: number | null;
            marginPercent: number;
            sparkline: number[];
            reason?: undefined;
        } | {
            available: false;
            reason: string;
            value?: undefined;
            previousValue?: undefined;
            changePercent?: undefined;
            marginPercent?: undefined;
            sparkline?: undefined;
        };
        netProfit: {
            available: true;
            value: number;
            previousValue: number;
            changePercent: number | null;
            marginPercent: number;
            sparkline: number[];
            reason?: undefined;
        } | {
            available: false;
            reason: string;
            value?: undefined;
            previousValue?: undefined;
            changePercent?: undefined;
            marginPercent?: undefined;
            sparkline?: undefined;
        };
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
        expenseBreakdown: {
            category: string;
            amount: number;
            percentage: number;
        }[];
    };
    revenueTrend: {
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
    }[];
    weekdaySales: {
        days: {
            weekday: string;
            fullName: string;
            revenue: number;
            orders: number;
            aov: number;
        }[];
        busiest: {
            weekday: string;
            fullName: string;
            revenue: number;
            orders: number;
            aov: number;
        } | null;
        slowest: {
            weekday: string;
            fullName: string;
            revenue: number;
            orders: number;
            aov: number;
        } | null;
    };
    revenueByProduct: {
        productId: string | null;
        productName: string;
        revenue: number;
        units: number;
        percentage: number;
    }[];
    peakHours: {
        slots: {
            key: string;
            label: string;
        }[];
        days: string[];
        cells: {
            day: string;
            fullDay: string;
            slotKey: string;
            slotLabel: string;
            orders: number;
            revenue: number;
        }[];
        peak: {
            day: string;
            fullDay: string;
            slotKey: string;
            slotLabel: string;
            orders: number;
            revenue: number;
        } | null;
        quietest: {
            day: string;
            fullDay: string;
            slotKey: string;
            slotLabel: string;
            orders: number;
            revenue: number;
        } | null;
    };
    topProducts: {
        productId: string | null;
        productName: string;
        image: string | null;
        unitsSold: number;
        revenue: number;
        percentageOfSales: number;
    }[];
    recentOrders: {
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
    }[];
    lowStockAlerts: {
        configured: boolean;
        items: {
            id: string;
            name: string;
            availableQty: number;
            minStockLevel: number;
            unit: string;
            daysRemaining: number;
            status: "critical" | "reorder" | "low";
        }[];
    };
    insights: {
        id: string;
        title: string;
        metric: string;
        comparison: string;
        linkTo: string;
        linkLabel: string;
    }[];
}>;
export declare function getAdminOrders(): Promise<({
    customer: {
        id: string;
        email: string;
        name: string;
        phone: string | null;
    };
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
})[]>;
export declare function getAdminOrderById(id: string): Promise<{
    customer: {
        id: string;
        email: string;
        name: string;
        phone: string | null;
    };
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
}>;
export declare function updateAdminOrderStatus(id: string, input: {
    status?: string;
    paymentStatus?: string;
    note?: string;
}): Promise<({
    customer: {
        id: string;
        email: string;
        name: string;
        phone: string | null;
    };
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
}) | null>;
export declare function getAdminProducts(): Promise<{
    products: ({
        category: {
            id: string;
            name: string;
            createdAt: Date;
            slug: string;
            description: string | null;
            image: string | null;
            sortOrder: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        image: string | null;
        price: number;
        costPrice: number | null;
        isDemoCost: boolean;
        categoryId: string;
        isAvailable: boolean;
        isFeatured: boolean;
    })[];
    categories: {
        id: string;
        name: string;
        createdAt: Date;
        slug: string;
        description: string | null;
        image: string | null;
        sortOrder: number;
    }[];
}>;
export declare function updateAdminProduct(id: string, input: {
    isAvailable?: boolean;
    isFeatured?: boolean;
    price?: number;
}): Promise<{
    category: {
        id: string;
        name: string;
        createdAt: Date;
        slug: string;
        description: string | null;
        image: string | null;
        sortOrder: number;
    };
} & {
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
    price: number;
    costPrice: number | null;
    isDemoCost: boolean;
    categoryId: string;
    isAvailable: boolean;
    isFeatured: boolean;
}>;
export declare function createAdminProduct(input: {
    name: string;
    description?: string;
    price: number;
    categoryId: string;
    image?: string;
    isAvailable?: boolean;
    isFeatured?: boolean;
}): Promise<{
    category: {
        id: string;
        name: string;
        createdAt: Date;
        slug: string;
        description: string | null;
        image: string | null;
        sortOrder: number;
    };
} & {
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
    price: number;
    costPrice: number | null;
    isDemoCost: boolean;
    categoryId: string;
    isAvailable: boolean;
    isFeatured: boolean;
}>;
export declare function getAdminAnalytics(): Promise<{
    totalOrders: number;
    totalCustomers: number;
    totalRevenue: number;
    totalTax: number;
    categoryBreakdown: {
        revenue: number;
        name: string;
        units: number;
    }[];
    orderTypeSplit: {
        revenue: number;
        type: string;
        count: number;
    }[];
    paymentMethodSplit: {
        revenue: number;
        method: string;
        count: number;
    }[];
    mostProfitableProducts: {
        revenue: number;
        cogs: number;
        grossProfit: number;
        marginPercent: number;
        productName: string;
        units: number;
    }[];
    highestMarginProducts: {
        revenue: number;
        cogs: number;
        grossProfit: number;
        marginPercent: number;
        productName: string;
        units: number;
    }[];
    highVolumeLowMargin: {
        revenue: number;
        cogs: number;
        grossProfit: number;
        marginPercent: number;
        productName: string;
        units: number;
    }[];
}>;
export declare function getAdminIngredients(): Promise<{
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    unit: string;
    purchaseCost: number;
    availableQty: number;
    minStockLevel: number;
    dailyUsage: number;
    isDemoData: boolean;
}[]>;
export declare function createAdminIngredient(input: {
    name: string;
    unit: string;
    availableQty: number;
    minStockLevel: number;
    dailyUsage?: number;
}): Promise<{
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    unit: string;
    purchaseCost: number;
    availableQty: number;
    minStockLevel: number;
    dailyUsage: number;
    isDemoData: boolean;
}>;
export declare function updateAdminIngredient(id: string, input: {
    availableQty?: number;
    minStockLevel?: number;
    dailyUsage?: number;
}): Promise<{
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    unit: string;
    purchaseCost: number;
    availableQty: number;
    minStockLevel: number;
    dailyUsage: number;
    isDemoData: boolean;
}>;
export declare function deleteAdminIngredient(id: string): Promise<void>;
export {};
//# sourceMappingURL=adminDashboardService.d.ts.map