"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveDateWindow = resolveDateWindow;
exports.getAdminDashboardData = getAdminDashboardData;
exports.getAdminOrders = getAdminOrders;
exports.getAdminOrderById = getAdminOrderById;
exports.updateAdminOrderStatus = updateAdminOrderStatus;
exports.getAdminProducts = getAdminProducts;
exports.updateAdminProduct = updateAdminProduct;
exports.createAdminProduct = createAdminProduct;
exports.getAdminAnalytics = getAdminAnalytics;
exports.getAdminIngredients = getAdminIngredients;
exports.createAdminIngredient = createAdminIngredient;
exports.updateAdminIngredient = updateAdminIngredient;
exports.deleteAdminIngredient = deleteAdminIngredient;
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
function startOfDay(d) {
    const copy = new Date(d);
    copy.setHours(0, 0, 0, 0);
    return copy;
}
function endOfDay(d) {
    const copy = new Date(d);
    copy.setHours(23, 59, 59, 999);
    return copy;
}
function resolveDateWindow(range, customStart, customEnd) {
    const now = new Date();
    let currentStart;
    let currentEnd;
    switch (range) {
        case 'today': {
            currentStart = startOfDay(now);
            currentEnd = endOfDay(now);
            break;
        }
        case 'yesterday': {
            const y = new Date(now);
            y.setDate(y.getDate() - 1);
            currentStart = startOfDay(y);
            currentEnd = endOfDay(y);
            break;
        }
        case '7d': {
            const s = new Date(now);
            s.setDate(s.getDate() - 6);
            currentStart = startOfDay(s);
            currentEnd = endOfDay(now);
            break;
        }
        case 'this_month': {
            currentStart = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
            currentEnd = endOfDay(now);
            break;
        }
        case 'last_month': {
            currentStart = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0, 0);
            currentEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
            break;
        }
        case 'custom': {
            const parsedStart = customStart ? new Date(customStart) : startOfDay(now);
            const parsedEnd = customEnd ? new Date(customEnd) : endOfDay(now);
            currentStart = Number.isNaN(parsedStart.getTime())
                ? startOfDay(now)
                : startOfDay(parsedStart);
            currentEnd = Number.isNaN(parsedEnd.getTime())
                ? endOfDay(now)
                : endOfDay(parsedEnd);
            if (currentStart > currentEnd) {
                const tmp = currentStart;
                currentStart = startOfDay(currentEnd);
                currentEnd = endOfDay(tmp);
            }
            break;
        }
        case '30d':
        default: {
            const s = new Date(now);
            s.setDate(s.getDate() - 29);
            currentStart = startOfDay(s);
            currentEnd = endOfDay(now);
            break;
        }
    }
    const durationMs = Math.max(1, currentEnd.getTime() - currentStart.getTime() + 1);
    const previousEnd = new Date(currentStart.getTime() - 1);
    const previousStart = new Date(previousEnd.getTime() - durationMs + 1);
    return { currentStart, currentEnd, previousStart, previousEnd };
}
function calcChangePercent(current, previous) {
    if (previous === 0) {
        return current === 0 ? 0 : null;
    }
    return Math.round(((current - previous) / previous) * 1000) / 10;
}
function getBucketKey(date, granularity) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    if (granularity === 'monthly') {
        return `${y}-${m}`;
    }
    if (granularity === 'weekly') {
        const copy = startOfDay(date);
        const day = copy.getDay();
        const diffToMon = (day + 6) % 7;
        copy.setDate(copy.getDate() - diffToMon);
        return `${copy.getFullYear()}-${String(copy.getMonth() + 1).padStart(2, '0')}-${String(copy.getDate()).padStart(2, '0')}`;
    }
    return `${y}-${m}-${d}`;
}
function formatBucketLabel(key, granularity) {
    if (granularity === 'monthly') {
        const [y, m] = key.split('-').map(Number);
        return new Date(y, m - 1, 1).toLocaleDateString('en-IN', {
            month: 'short',
            year: '2-digit',
        });
    }
    const [y, m, d] = key.split('-').map(Number);
    const label = new Date(y, m - 1, d).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
    });
    return granularity === 'weekly' ? `Wk ${label}` : label;
}
const WEEKDAYS = [
    { index: 1, short: 'Mon', full: 'Monday' },
    { index: 2, short: 'Tue', full: 'Tuesday' },
    { index: 3, short: 'Wed', full: 'Wednesday' },
    { index: 4, short: 'Thu', full: 'Thursday' },
    { index: 5, short: 'Fri', full: 'Friday' },
    { index: 6, short: 'Sat', full: 'Saturday' },
    { index: 0, short: 'Sun', full: 'Sunday' },
];
const TIME_SLOTS = [
    { key: '06-09', label: '6–9 AM', startHour: 6, endHour: 9 },
    { key: '09-12', label: '9–12 PM', startHour: 9, endHour: 12 },
    { key: '12-15', label: '12–3 PM', startHour: 12, endHour: 15 },
    { key: '15-18', label: '3–6 PM', startHour: 15, endHour: 18 },
    { key: '18-21', label: '6–9 PM', startHour: 18, endHour: 21 },
    { key: '21-24', label: '9–12 AM', startHour: 21, endHour: 24 },
    { key: '00-06', label: '12–6 AM', startHour: 0, endHour: 6 },
];
async function getAdminDashboardData(params) {
    const range = params.range || '30d';
    const granularity = params.granularity || 'daily';
    const window = resolveDateWindow(range, params.startDate, params.endDate);
    const [currentOrders, previousOrders, recentOrders, ingredients, currentExpenses, previousExpenses] = await Promise.all([
        prisma_1.prisma.order.findMany({
            where: {
                createdAt: { gte: window.currentStart, lte: window.currentEnd },
                status: { not: 'cancelled' },
            },
            include: {
                items: {
                    include: {
                        product: {
                            select: { id: true, name: true, image: true, costPrice: true, isDemoCost: true },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'asc' },
        }),
        prisma_1.prisma.order.findMany({
            where: {
                createdAt: { gte: window.previousStart, lte: window.previousEnd },
                status: { not: 'cancelled' },
            },
            include: {
                items: {
                    include: {
                        product: {
                            select: { costPrice: true },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'asc' },
        }),
        prisma_1.prisma.order.findMany({
            take: 8,
            orderBy: { createdAt: 'desc' },
            include: {
                items: true,
                customer: {
                    select: { id: true, name: true, email: true },
                },
            },
        }),
        prisma_1.prisma.ingredient.findMany({
            orderBy: { name: 'asc' },
        }),
        prisma_1.prisma.operatingExpense.findMany({
            where: {
                expenseDate: { gte: window.currentStart, lte: window.currentEnd },
            },
        }),
        prisma_1.prisma.operatingExpense.findMany({
            where: {
                expenseDate: { gte: window.previousStart, lte: window.previousEnd },
            },
        }),
    ]);
    const itemCost = (item) => {
        if (item.costSubtotal !== null && item.costSubtotal !== undefined) {
            return item.costSubtotal;
        }
        const uc = item.unitCost ?? item.product?.costPrice ?? 0;
        return uc * item.quantity;
    };
    const orderCogs = (o) => o.items.reduce((s, i) => s + itemCost(i), 0);
    // 1. KPI Metrics
    const currentRevenue = Math.round(currentOrders.reduce((sum, o) => sum + o.total, 0) * 100) / 100;
    const previousRevenue = Math.round(previousOrders.reduce((sum, o) => sum + o.total, 0) * 100) / 100;
    const currentCogs = Math.round(currentOrders.reduce((sum, o) => sum + orderCogs(o), 0) * 100) / 100;
    const previousCogs = Math.round(previousOrders.reduce((sum, o) => sum + orderCogs(o), 0) * 100) / 100;
    const currentGrossProfit = Math.round((currentRevenue - currentCogs) * 100) / 100;
    const previousGrossProfit = Math.round((previousRevenue - previousCogs) * 100) / 100;
    const currentGrossMargin = currentRevenue > 0
        ? Math.round((currentGrossProfit / currentRevenue) * 1000) / 10
        : 0;
    const currentOpEx = Math.round(currentExpenses.reduce((sum, e) => sum + e.amount, 0) * 100) / 100;
    const previousOpEx = Math.round(previousExpenses.reduce((sum, e) => sum + e.amount, 0) * 100) / 100;
    const currentNetProfit = Math.round((currentGrossProfit - currentOpEx) * 100) / 100;
    const previousNetProfit = Math.round((previousGrossProfit - previousOpEx) * 100) / 100;
    const currentNetMargin = currentRevenue > 0
        ? Math.round((currentNetProfit / currentRevenue) * 1000) / 10
        : 0;
    const hasCostData = currentOrders.some((o) => o.items.some((i) => i.costSubtotal !== null || i.unitCost !== null || i.product?.costPrice !== null)) || currentExpenses.length > 0;
    const isDemoFinancials = currentExpenses.some((e) => e.isDemoData) ||
        currentOrders.some((o) => o.items.some((i) => i.product?.isDemoCost));
    const currentOrderCount = currentOrders.length;
    const previousOrderCount = previousOrders.length;
    const currentAov = currentOrderCount > 0
        ? Math.round((currentRevenue / currentOrderCount) * 100) / 100
        : 0;
    const previousAov = previousOrderCount > 0
        ? Math.round((previousRevenue / previousOrderCount) * 100) / 100
        : 0;
    // 2. Revenue Trend (Current vs Previous aligned by bucket index)
    const bucketKeys = [];
    const cursor = new Date(window.currentStart);
    const seenKeys = new Set();
    while (cursor <= window.currentEnd) {
        const key = getBucketKey(cursor, granularity);
        if (!seenKeys.has(key)) {
            seenKeys.add(key);
            bucketKeys.push(key);
        }
        cursor.setDate(cursor.getDate() + 1);
    }
    const currentMap = new Map();
    for (const key of bucketKeys) {
        currentMap.set(key, { revenue: 0, cogs: 0, opex: 0, orders: 0 });
    }
    for (const o of currentOrders) {
        const k = getBucketKey(o.createdAt, granularity);
        const entry = currentMap.get(k) || { revenue: 0, cogs: 0, opex: 0, orders: 0 };
        entry.revenue += o.total;
        entry.cogs += orderCogs(o);
        entry.orders += 1;
        currentMap.set(k, entry);
    }
    for (const e of currentExpenses) {
        const k = getBucketKey(e.expenseDate, granularity);
        const entry = currentMap.get(k);
        if (entry)
            entry.opex += e.amount;
    }
    const prevBucketKeys = [];
    const prevCursor = new Date(window.previousStart);
    const seenPrevKeys = new Set();
    while (prevCursor <= window.previousEnd) {
        const key = getBucketKey(prevCursor, granularity);
        if (!seenPrevKeys.has(key)) {
            seenPrevKeys.add(key);
            prevBucketKeys.push(key);
        }
        prevCursor.setDate(prevCursor.getDate() + 1);
    }
    const prevMap = new Map();
    for (const key of prevBucketKeys) {
        prevMap.set(key, { revenue: 0, cogs: 0, opex: 0, orders: 0 });
    }
    for (const o of previousOrders) {
        const k = getBucketKey(o.createdAt, granularity);
        const entry = prevMap.get(k) || { revenue: 0, cogs: 0, opex: 0, orders: 0 };
        entry.revenue += o.total;
        entry.cogs += orderCogs(o);
        entry.orders += 1;
        prevMap.set(k, entry);
    }
    for (const e of previousExpenses) {
        const k = getBucketKey(e.expenseDate, granularity);
        const entry = prevMap.get(k);
        if (entry)
            entry.opex += e.amount;
    }
    const revenueTrend = bucketKeys.map((key, idx) => {
        const cur = currentMap.get(key) || { revenue: 0, cogs: 0, opex: 0, orders: 0 };
        const prevKey = prevBucketKeys[idx];
        const prev = prevKey
            ? prevMap.get(prevKey) || { revenue: 0, cogs: 0, opex: 0, orders: 0 }
            : { revenue: 0, cogs: 0, opex: 0, orders: 0 };
        const rev = Math.round(cur.revenue * 100) / 100;
        const prevRev = Math.round(prev.revenue * 100) / 100;
        const cogs = Math.round(cur.cogs * 100) / 100;
        const prevCogs = Math.round(prev.cogs * 100) / 100;
        const grossProfit = Math.round((rev - cogs) * 100) / 100;
        const prevGrossProfit = Math.round((prevRev - prevCogs) * 100) / 100;
        const opex = Math.round(cur.opex * 100) / 100;
        const netProfit = Math.round((grossProfit - opex) * 100) / 100;
        const prevNetProfit = Math.round((prevGrossProfit - prev.opex) * 100) / 100;
        const aov = cur.orders > 0 ? Math.round((rev / cur.orders) * 100) / 100 : 0;
        const prevAov = prev.orders > 0 ? Math.round((prevRev / prev.orders) * 100) / 100 : 0;
        return {
            key,
            label: formatBucketLabel(key, granularity),
            revenue: rev,
            prevRevenue: prevRev,
            cogs,
            prevCogs,
            grossProfit,
            prevGrossProfit,
            netProfit,
            prevNetProfit,
            operatingExpenses: opex,
            orders: cur.orders,
            prevOrders: prev.orders,
            aov,
            prevAov,
        };
    });
    // Mini sparklines from trend (last 10 buckets)
    const sparkSlice = revenueTrend.slice(-10);
    // 3. Sales by Weekday
    const weekdayMap = new Map();
    for (const wd of WEEKDAYS) {
        weekdayMap.set(wd.index, { revenue: 0, orders: 0 });
    }
    for (const o of currentOrders) {
        const dayIdx = o.createdAt.getDay();
        const entry = weekdayMap.get(dayIdx);
        entry.revenue += o.total;
        entry.orders += 1;
    }
    const weekdaySales = WEEKDAYS.map((wd) => {
        const data = weekdayMap.get(wd.index);
        const rev = Math.round(data.revenue * 100) / 100;
        const aov = data.orders > 0 ? Math.round((rev / data.orders) * 100) / 100 : 0;
        return {
            weekday: wd.short,
            fullName: wd.full,
            revenue: rev,
            orders: data.orders,
            aov,
        };
    });
    const nonZeroDays = weekdaySales.filter((d) => d.orders > 0);
    const busiestWeekday = nonZeroDays.length > 0
        ? nonZeroDays.reduce((a, b) => (b.revenue > a.revenue ? b : a))
        : null;
    const slowestWeekday = nonZeroDays.length > 1
        ? nonZeroDays.reduce((a, b) => (b.revenue < a.revenue ? b : a))
        : null;
    // 4. Revenue by Product & Top 5 Best-Selling Products
    const productAgg = new Map();
    let totalUnitsSold = 0;
    let totalItemRevenue = 0;
    for (const o of currentOrders) {
        for (const item of o.items) {
            const key = item.productId || item.productName;
            const existing = productAgg.get(key) || {
                productId: item.productId,
                productName: item.productName,
                image: item.product?.image || null,
                revenue: 0,
                units: 0,
            };
            existing.revenue += item.subtotal;
            existing.units += item.quantity;
            productAgg.set(key, existing);
            totalUnitsSold += item.quantity;
            totalItemRevenue += item.subtotal;
        }
    }
    const allProductStats = Array.from(productAgg.values());
    const revenueByProduct = [...allProductStats]
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 6)
        .map((p) => ({
        productId: p.productId,
        productName: p.productName,
        revenue: Math.round(p.revenue * 100) / 100,
        units: p.units,
        percentage: totalItemRevenue > 0
            ? Math.round((p.revenue / totalItemRevenue) * 1000) / 10
            : 0,
    }));
    const topProducts = [...allProductStats]
        .sort((a, b) => b.units - a.units || b.revenue - a.revenue)
        .slice(0, 5)
        .map((p) => ({
        productId: p.productId,
        productName: p.productName,
        image: p.image,
        unitsSold: p.units,
        revenue: Math.round(p.revenue * 100) / 100,
        percentageOfSales: totalUnitsSold > 0
            ? Math.round((p.units / totalUnitsSold) * 1000) / 10
            : 0,
    }));
    // 5. Peak Hours Heatmap
    const heatmapGrid = [];
    for (const wd of WEEKDAYS) {
        for (const slot of TIME_SLOTS) {
            heatmapGrid.push({
                day: wd.short,
                fullDay: wd.full,
                slotKey: slot.key,
                slotLabel: slot.label,
                orders: 0,
                revenue: 0,
            });
        }
    }
    for (const o of currentOrders) {
        const dayIdx = o.createdAt.getDay();
        const wd = WEEKDAYS.find((w) => w.index === dayIdx);
        const hour = o.createdAt.getHours();
        const slot = TIME_SLOTS.find((s) => hour >= s.startHour && hour < s.endHour) ||
            TIME_SLOTS[0];
        const cell = heatmapGrid.find((c) => c.day === wd.short && c.slotKey === slot.key);
        if (cell) {
            cell.orders += 1;
            cell.revenue = Math.round((cell.revenue + o.total) * 100) / 100;
        }
    }
    const activeCells = heatmapGrid.filter((c) => c.orders > 0);
    const peakActivity = activeCells.length > 0
        ? activeCells.reduce((a, b) => (b.orders > a.orders ? b : a))
        : null;
    const quietestActivity = activeCells.length > 1
        ? activeCells.reduce((a, b) => (b.orders < a.orders ? b : a))
        : null;
    // 6. Quick Business Insights (strictly derived from actual DB data)
    const insights = [];
    if (topProducts.length > 0) {
        const top = topProducts[0];
        insights.push({
            id: 'top-product',
            title: 'Top Performing Brew',
            metric: `${top.productName} (${top.unitsSold} sold • ₹${top.revenue.toFixed(0)})`,
            comparison: `${top.percentageOfSales}% of units sold in selected period`,
            linkTo: '/admin/menu',
            linkLabel: 'View Menu & Products',
        });
    }
    if (busiestWeekday) {
        insights.push({
            id: 'busiest-day',
            title: 'Highest-Revenue Weekday',
            metric: `${busiestWeekday.fullName} (₹${busiestWeekday.revenue.toFixed(0)})`,
            comparison: `${busiestWeekday.orders} orders • ₹${busiestWeekday.aov.toFixed(0)} avg order`,
            linkTo: '/admin/analytics',
            linkLabel: 'Explore Analytics',
        });
    }
    const aovChange = calcChangePercent(currentAov, previousAov);
    if (currentOrderCount > 0) {
        insights.push({
            id: 'aov-trend',
            title: 'Average Order Value',
            metric: `₹${currentAov.toFixed(0)} per order`,
            comparison: aovChange === null
                ? 'No orders in previous period for comparison'
                : `${aovChange >= 0 ? '+' : ''}${aovChange}% vs previous period`,
            linkTo: '/admin/orders',
            linkLabel: 'Inspect Orders',
        });
    }
    // Expense Breakdown by Category
    const expenseByCat = new Map();
    for (const e of currentExpenses) {
        expenseByCat.set(e.category, (expenseByCat.get(e.category) || 0) + e.amount);
    }
    const expenseBreakdown = Array.from(expenseByCat.entries())
        .map(([category, amount]) => ({
        category,
        amount: Math.round(amount * 100) / 100,
        percentage: currentOpEx > 0 ? Math.round((amount / currentOpEx) * 1000) / 10 : 0,
    }))
        .sort((a, b) => b.amount - a.amount);
    return {
        meta: {
            range,
            granularity,
            currentStart: window.currentStart.toISOString(),
            currentEnd: window.currentEnd.toISOString(),
            lastUpdated: new Date().toISOString(),
            isDemoData: isDemoFinancials,
        },
        kpis: {
            totalRevenue: {
                value: currentRevenue,
                previousValue: previousRevenue,
                changePercent: calcChangePercent(currentRevenue, previousRevenue),
                sparkline: sparkSlice.map((s) => s.revenue),
            },
            totalOrders: {
                value: currentOrderCount,
                previousValue: previousOrderCount,
                changePercent: calcChangePercent(currentOrderCount, previousOrderCount),
                sparkline: sparkSlice.map((s) => s.orders),
            },
            averageOrderValue: {
                value: currentAov,
                previousValue: previousAov,
                changePercent: aovChange,
                sparkline: sparkSlice.map((s) => s.aov),
            },
            grossProfit: hasCostData
                ? {
                    available: true,
                    value: currentGrossProfit,
                    previousValue: previousGrossProfit,
                    changePercent: calcChangePercent(currentGrossProfit, previousGrossProfit),
                    marginPercent: currentGrossMargin,
                    sparkline: sparkSlice.map((s) => s.grossProfit),
                }
                : {
                    available: false,
                    reason: 'Cost of goods (COGS) data is not configured yet.',
                },
            netProfit: hasCostData
                ? {
                    available: true,
                    value: currentNetProfit,
                    previousValue: previousNetProfit,
                    changePercent: calcChangePercent(currentNetProfit, previousNetProfit),
                    marginPercent: currentNetMargin,
                    sparkline: sparkSlice.map((s) => s.netProfit),
                }
                : {
                    available: false,
                    reason: 'Operating expense & cost data is not configured yet.',
                },
        },
        financials: {
            isDemoData: isDemoFinancials,
            revenue: currentRevenue,
            cogs: currentCogs,
            grossProfit: currentGrossProfit,
            grossMargin: currentGrossMargin,
            operatingExpenses: currentOpEx,
            netProfit: currentNetProfit,
            netMargin: currentNetMargin,
            expenseBreakdown,
        },
        revenueTrend,
        weekdaySales: {
            days: weekdaySales,
            busiest: busiestWeekday,
            slowest: slowestWeekday,
        },
        revenueByProduct,
        peakHours: {
            slots: TIME_SLOTS.map((s) => ({ key: s.key, label: s.label })),
            days: WEEKDAYS.map((w) => w.short),
            cells: heatmapGrid,
            peak: peakActivity,
            quietest: quietestActivity,
        },
        topProducts,
        recentOrders: recentOrders.map((o) => ({
            id: o.id,
            orderNumber: o.orderNumber,
            customerName: o.customerName || o.customer?.name || 'Guest',
            customerEmail: o.customerEmail || o.customer?.email || '',
            itemCount: o.items.reduce((sum, i) => sum + i.quantity, 0),
            itemsSummary: o.items
                .slice(0, 2)
                .map((i) => `${i.quantity}× ${i.productName}`)
                .join(', '),
            extraItemsCount: Math.max(0, o.items.length - 2),
            total: o.total,
            paymentMethod: o.paymentMethod,
            paymentStatus: o.paymentStatus,
            status: o.status,
            orderType: o.orderType,
            createdAt: o.createdAt.toISOString(),
        })),
        lowStockAlerts: {
            configured: ingredients.length > 0,
            items: ingredients
                .filter((ing) => ing.availableQty <= ing.minStockLevel * 1.15)
                .map((ing) => {
                const ratio = ing.minStockLevel > 0 ? ing.availableQty / ing.minStockLevel : 1;
                const status = ratio <= 0.5 ? 'critical' : ratio <= 0.85 ? 'reorder' : 'low';
                const daysRemaining = ing.dailyUsage > 0
                    ? Math.max(0, Math.round((ing.availableQty / ing.dailyUsage) * 10) / 10)
                    : 0;
                return {
                    id: ing.id,
                    name: ing.name,
                    availableQty: ing.availableQty,
                    minStockLevel: ing.minStockLevel,
                    unit: ing.unit,
                    daysRemaining,
                    status,
                };
            })
                .sort((a, b) => a.daysRemaining - b.daysRemaining)
                .slice(0, 6),
        },
        insights,
    };
}
async function getAdminOrders() {
    return prisma_1.prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            items: true,
            customer: {
                select: { id: true, name: true, email: true, phone: true },
            },
            statusHistory: {
                orderBy: { createdAt: 'asc' },
            },
        },
    });
}
async function getAdminOrderById(id) {
    const order = await prisma_1.prisma.order.findUnique({
        where: { id },
        include: {
            items: true,
            customer: {
                select: { id: true, name: true, email: true, phone: true },
            },
            statusHistory: {
                orderBy: { createdAt: 'asc' },
            },
        },
    });
    if (!order) {
        throw new errors_1.NotFoundError('Order not found');
    }
    return order;
}
const VALID_ORDER_STATUSES = [
    'pending',
    'confirmed',
    'preparing',
    'ready',
    'completed',
    'cancelled',
];
const VALID_PAYMENT_STATUSES = ['pending', 'paid', 'failed'];
async function updateAdminOrderStatus(id, input) {
    const existing = await prisma_1.prisma.order.findUnique({ where: { id } });
    if (!existing) {
        throw new errors_1.NotFoundError('Order not found');
    }
    if (input.status &&
        !VALID_ORDER_STATUSES.includes(input.status)) {
        throw new errors_1.ValidationError('Invalid order status');
    }
    if (input.paymentStatus &&
        !VALID_PAYMENT_STATUSES.includes(input.paymentStatus)) {
        throw new errors_1.ValidationError('Invalid payment status');
    }
    return prisma_1.prisma.$transaction(async (tx) => {
        const updated = await tx.order.update({
            where: { id },
            data: {
                ...(input.status ? { status: input.status } : {}),
                ...(input.paymentStatus ? { paymentStatus: input.paymentStatus } : {}),
            },
            include: {
                items: true,
                customer: {
                    select: { id: true, name: true, email: true, phone: true },
                },
                statusHistory: {
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
        if (input.status && input.status !== existing.status) {
            await tx.orderStatusHistory.create({
                data: {
                    orderId: id,
                    status: input.status,
                    note: input.note || `Updated to ${input.status} by Admin`,
                },
            });
        }
        return tx.order.findUnique({
            where: { id: updated.id },
            include: {
                items: true,
                customer: {
                    select: { id: true, name: true, email: true, phone: true },
                },
                statusHistory: {
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
    }, { maxWait: 10000, timeout: 20000 });
}
async function getAdminProducts() {
    const [products, categories] = await Promise.all([
        prisma_1.prisma.product.findMany({
            include: { category: true },
            orderBy: [{ category: { sortOrder: 'asc' } }, { name: 'asc' }],
        }),
        prisma_1.prisma.category.findMany({
            orderBy: { sortOrder: 'asc' },
        }),
    ]);
    return { products, categories };
}
async function updateAdminProduct(id, input) {
    const existing = await prisma_1.prisma.product.findUnique({ where: { id } });
    if (!existing) {
        throw new errors_1.NotFoundError('Product not found');
    }
    if (input.price !== undefined && (Number.isNaN(input.price) || input.price <= 0)) {
        throw new errors_1.ValidationError('Price must be greater than 0');
    }
    return prisma_1.prisma.product.update({
        where: { id },
        data: {
            ...(input.isAvailable !== undefined ? { isAvailable: input.isAvailable } : {}),
            ...(input.isFeatured !== undefined ? { isFeatured: input.isFeatured } : {}),
            ...(input.price !== undefined ? { price: input.price } : {}),
        },
        include: { category: true },
    });
}
async function createAdminProduct(input) {
    if (!input.name || input.name.trim().length < 2) {
        throw new errors_1.ValidationError('Product name must be at least 2 characters');
    }
    if (!input.price || input.price <= 0) {
        throw new errors_1.ValidationError('Price must be greater than 0');
    }
    return prisma_1.prisma.product.create({
        data: {
            name: input.name.trim(),
            description: input.description?.trim() || null,
            price: Number(input.price),
            categoryId: input.categoryId,
            image: input.image?.trim() || null,
            isAvailable: input.isAvailable ?? true,
            isFeatured: input.isFeatured ?? false,
        },
        include: { category: true },
    });
}
async function getAdminAnalytics() {
    const [orders, customerCount] = await Promise.all([
        prisma_1.prisma.order.findMany({
            where: { status: { not: 'cancelled' } },
            include: {
                items: {
                    include: {
                        product: { include: { category: true } },
                    },
                },
            },
        }),
        prisma_1.prisma.customer.count(),
    ]);
    const categoryMap = new Map();
    const orderTypeMap = new Map();
    const paymentMap = new Map();
    const productProfitMap = new Map();
    let totalRevenue = 0;
    let totalTax = 0;
    for (const o of orders) {
        totalRevenue += o.total;
        totalTax += o.tax;
        const ot = orderTypeMap.get(o.orderType) || { type: o.orderType, count: 0, revenue: 0 };
        ot.count += 1;
        ot.revenue += o.total;
        orderTypeMap.set(o.orderType, ot);
        const pm = paymentMap.get(o.paymentMethod) || {
            method: o.paymentMethod,
            count: 0,
            revenue: 0,
        };
        pm.count += 1;
        pm.revenue += o.total;
        paymentMap.set(o.paymentMethod, pm);
        for (const item of o.items) {
            const catName = item.product?.category?.name || 'Uncategorized';
            const c = categoryMap.get(catName) || { name: catName, revenue: 0, units: 0 };
            c.revenue += item.subtotal;
            c.units += item.quantity;
            categoryMap.set(catName, c);
            const cost = item.costSubtotal ??
                ((item.unitCost ?? item.product?.costPrice ?? 0) * item.quantity);
            const pp = productProfitMap.get(item.productName) || {
                productName: item.productName,
                units: 0,
                revenue: 0,
                cogs: 0,
                grossProfit: 0,
                marginPercent: 0,
            };
            pp.units += item.quantity;
            pp.revenue += item.subtotal;
            pp.cogs += cost;
            pp.grossProfit = pp.revenue - pp.cogs;
            pp.marginPercent = pp.revenue > 0 ? (pp.grossProfit / pp.revenue) * 100 : 0;
            productProfitMap.set(item.productName, pp);
        }
    }
    const productProfitability = Array.from(productProfitMap.values()).map((p) => ({
        ...p,
        revenue: Math.round(p.revenue * 100) / 100,
        cogs: Math.round(p.cogs * 100) / 100,
        grossProfit: Math.round(p.grossProfit * 100) / 100,
        marginPercent: Math.round(p.marginPercent * 10) / 10,
    }));
    return {
        totalOrders: orders.length,
        totalCustomers: customerCount,
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        totalTax: Math.round(totalTax * 100) / 100,
        categoryBreakdown: Array.from(categoryMap.values())
            .map((c) => ({ ...c, revenue: Math.round(c.revenue * 100) / 100 }))
            .sort((a, b) => b.revenue - a.revenue),
        orderTypeSplit: Array.from(orderTypeMap.values()).map((o) => ({
            ...o,
            revenue: Math.round(o.revenue * 100) / 100,
        })),
        paymentMethodSplit: Array.from(paymentMap.values()).map((p) => ({
            ...p,
            revenue: Math.round(p.revenue * 100) / 100,
        })),
        mostProfitableProducts: [...productProfitability]
            .sort((a, b) => b.grossProfit - a.grossProfit)
            .slice(0, 5),
        highestMarginProducts: [...productProfitability]
            .sort((a, b) => b.marginPercent - a.marginPercent)
            .slice(0, 5),
        highVolumeLowMargin: [...productProfitability]
            .filter((p) => p.units >= 4)
            .sort((a, b) => a.marginPercent - b.marginPercent)
            .slice(0, 5),
    };
}
async function getAdminIngredients() {
    return prisma_1.prisma.ingredient.findMany({
        orderBy: { name: 'asc' },
    });
}
async function createAdminIngredient(input) {
    if (!input.name || input.name.trim().length < 2) {
        throw new errors_1.ValidationError('Ingredient name must be at least 2 characters');
    }
    if (!input.unit || !input.unit.trim()) {
        throw new errors_1.ValidationError('Unit is required (e.g. kg, L, packs)');
    }
    const existing = await prisma_1.prisma.ingredient.findUnique({
        where: { name: input.name.trim() },
    });
    if (existing) {
        throw new errors_1.ValidationError('An ingredient with this name already exists');
    }
    return prisma_1.prisma.ingredient.create({
        data: {
            name: input.name.trim(),
            unit: input.unit.trim(),
            availableQty: Math.max(0, Number(input.availableQty) || 0),
            minStockLevel: Math.max(0.1, Number(input.minStockLevel) || 1),
            dailyUsage: Math.max(0.1, Number(input.dailyUsage) || 1),
        },
    });
}
async function updateAdminIngredient(id, input) {
    const existing = await prisma_1.prisma.ingredient.findUnique({ where: { id } });
    if (!existing) {
        throw new errors_1.NotFoundError('Ingredient not found');
    }
    return prisma_1.prisma.ingredient.update({
        where: { id },
        data: {
            ...(input.availableQty !== undefined
                ? { availableQty: Math.max(0, Number(input.availableQty)) }
                : {}),
            ...(input.minStockLevel !== undefined
                ? { minStockLevel: Math.max(0.1, Number(input.minStockLevel)) }
                : {}),
            ...(input.dailyUsage !== undefined
                ? { dailyUsage: Math.max(0.1, Number(input.dailyUsage)) }
                : {}),
        },
    });
}
async function deleteAdminIngredient(id) {
    const existing = await prisma_1.prisma.ingredient.findUnique({ where: { id } });
    if (!existing) {
        throw new errors_1.NotFoundError('Ingredient not found');
    }
    await prisma_1.prisma.ingredient.delete({ where: { id } });
}
//# sourceMappingURL=adminDashboardService.js.map