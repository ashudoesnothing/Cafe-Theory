# Cup Theory — Simulated Demo Financial Data & Formulas

> **Notice:** All cost prices, ingredient purchase prices, recipe quantities, and operating expenses in this repository are **simulated demo estimates** for development and demonstration purposes. Customer-facing selling prices remain unchanged.

---

## 1. Financial Formulas

- **Revenue**: Sum of eligible `Order.total` (excluding `cancelled` orders).
- **COGS**: Sum of `OrderItem.costSubtotal` (stored as cost snapshots at order creation time; falls back to `unitCost * quantity` or `Product.costPrice * quantity` only if a snapshot is absent).
- **Gross Profit**: `Revenue - COGS`
- **Gross Profit Margin**: `(Gross Profit / Revenue) * 100`
- **Operating Expenses**: Sum of prorated `OperatingExpense.amount` within the selected date range.
- **Net Profit**: `Gross Profit - Operating Expenses`
- **Net Profit Margin**: `(Net Profit / Revenue) * 100`
- **Average Order Value (AOV)**: `Revenue / Eligible Order Count`

---

## 2. Reference Product Costs & Reconciled Recipes

| Product | Selling Price | Simulated Cost | Reconciled Recipe Breakdown |
|---|---:|---:|---|
| Iced Caramel Latte | ₹149 | ₹48 | Coffee Beans 24 g (₹21.60) + Milk 200 ml (₹13.60) + Caramel Syrup 28 ml (₹9.80) + Packaging Cup 1 pc (₹3.00) |
| Strawberry Milkshake | ₹129 | ₹43 | Milk 250 ml (₹17.00) + Strawberry Pulp 100 g (₹22.00) + Sugar 20 g (₹0.96) + Packaging Cup 1 pc (₹3.00) |
| Classic Cappuccino | ₹119 | ₹35 | Coffee Beans 20 g (₹18.00) + Milk 205 ml (₹13.94) + Packaging Cup 1 pc (₹3.00) |
| Classic French Fries | ₹89 | ₹29 | Potatoes 250 g (₹8.75) + Cooking Oil 112 ml (₹16.24) + Paper Bag 1 pc (₹4.00) |
| Veg Cheese Momos | ₹109 | ₹42 | Momos Filling 140 g (₹25.20) + Cheese 30 g (₹12.60) + Paper Bag 1 pc (₹4.00) |
| Chocolate Brownie | ₹99 | ₹34 | Flour 40 g (₹1.92) + Butter 25 g (₹13.00) + Cocoa Powder 20 g (₹9.00) + Chocolate Syrup 22 ml (₹6.16) + Paper Bag 1 pc (₹4.00) |
| Red Velvet Cupcake | ₹89 | ₹31 | Flour 40 g (₹1.92) + Butter 20 g (₹10.40) + Cream Cheese 35 g (₹13.30) + Sugar 30 g (₹1.44) + Paper Bag 1 pc (₹4.00) |

---

## 3. Simulated Monthly Operating Expenses (₹73,000/month)

Prorated daily across the 90-day demo period (`monthlyAmount / daysInMonth`) with a unique `[category, expenseDate]` constraint to prevent duplicate entries when re-seeding:

- **Shop Rent**: ₹25,000 / month
- **Employee Salaries**: ₹35,000 / month
- **Electricity**: ₹5,000 / month
- **Internet**: ₹1,000 / month
- **Cleaning & Maintenance**: ₹2,000 / month
- **Marketing**: ₹3,000 / month
- **Miscellaneous**: ₹2,000 / month
