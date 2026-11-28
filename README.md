# Cup Theory — Good Coffee. Better Mood.

**SIP • RELAX • REPEAT**

Cup Theory is a full-stack café customer ordering portal built with a **Neo-Brutalist** design language, React 19, TypeScript, Tailwind CSS, Express 5, Prisma ORM, and SQLite.

---

## Features

- **Customer Authentication**: Register, sign in, and sign out with `bcryptjs` password hashing and JWT stored in `httpOnly` cookies.
- **Curved-Indicator Sidebar**: Five fixed navigation items (*Home*, *Explore Menu*, *My Cart*, *My Orders*, *My Profile*) with a smooth sliding concave cutout indicator in both expanded and collapsed modes, plus a mobile bottom bar.
- **Home Dashboard**: Campaign hero banner (*Good Coffee. Better Mood.*), Best Sellers (*The Good Stuff*), and *Offers & Combos* with one-click Add to Cart.
- **Explore Menu**: SQLite-backed menu with 8 categories, real-time debounced search, category filters, availability indicators, and loading/empty states.
- **Persistent Cart**: Server-side cart stored in SQLite (`CartItem`), automatic subtotal/tax (5%)/total calculation, quantity stepper, and item removal.
- **Checkout & Orders**: Dine-in / Takeaway selection, payment method selection (UPI, Card, Cash — recorded as pending), Zod validation, and atomic Prisma transactions with server-side price calculation and `OrderItem` price snapshots.
- **Order History & Reorder**: Current vs. Previous orders, detailed order timeline (`OrderStatusHistory`), and one-click Reorder.
- **Profile Management**: Edit name/phone, change password, and sign out.
- **Admin BI Dashboard (`/admin`)**: Neo-Brutalist café analytics portal with 5 KPI cards, interactive Recharts revenue trend & weekday/product breakdowns, 7×7 peak-hours heatmap, live order & menu management, and one-click CSV reports.

---

## Screenshots

### Customer Portal — Home Dashboard
![Cup Theory Customer Home](docs/screenshots/customer-home.png)

### Customer Portal — Explore Menu
![Cup Theory Explore Menu](docs/screenshots/customer-menu.png)

### Customer Portal — Sign In
![Cup Theory Login](docs/screenshots/customer-login.png)

### Admin Portal — Business Intelligence Dashboard
![Cup Theory Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Admin Portal — Orders & Sales Management
![Cup Theory Admin Orders](docs/screenshots/admin-orders.png)

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS 3.4, React Router v7, Zustand 5, Zod 3, Sonner, Lucide React
- **Backend**: Node.js, Express 5, TypeScript, bcryptjs, jsonwebtoken, cookie-parser, Zod 3
- **Database**: SQLite via Prisma ORM 6 (`prisma/cup-theory.db`)

---

## Getting Started

### Quick Start (Windows)

1. Double-click **`setup.bat`** (creates `.env`, installs all dependencies, runs Prisma migrations, and seeds SQLite).
2. Double-click **`run.bat`** (starts both frontend and backend servers).

### Manual Setup (All Platforms)

### 1. Install Dependencies

From the project root:

```bash
npm install
```

This installs root, `client/`, and `server/` dependencies via `postinstall`.

### 2. Configure Environment

Copy `.env.example` to `.env` if not already present:

```env
NODE_ENV=development
PORT=3001
DATABASE_URL="file:./cup-theory.db"
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Initialize & Seed SQLite Database

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 4. Run Development Servers

```bash
npm run dev
```

- **Frontend (Vite)**: `http://localhost:5173` (proxies `/api/*` to port `3001`)
- **Backend (Express)**: `http://localhost:3001`

---

## Demo Customer Credentials

- **Customer Portal URL**: `http://localhost:5173`
- **Email**: `demo@cuptheory.com`
- **Password**: `CupTheory123!`

(A "Use demo credentials" shortcut is also available on the `/login` page.)

---

## Demo Admin Portal Details

- **Admin Dashboard URL**: `http://localhost:5173/admin`
- **Authentication**: Direct access in development (no separate admin login required in this build)
- **Pre-seeded Demo Dataset (`npm run db:seed`)**:
  - **8** menu categories and **32** products (including beverages, snacks, desserts, and combos)
  - **3** demo customer accounts (`demo@cuptheory.com`, `aarav@cuptheory.com`, `priya@cuptheory.com`)
  - **28** orders spread across the last 30 days (`pending`, `confirmed`, `preparing`, `ready`, `completed`, and `cancelled`) powering live KPIs, revenue trends, weekday bars, product donut, peak-hours heatmap, and CSV exports
  - **Note on Profit & Inventory**: *Gross Profit* and *Net Profit* display **Unavailable** until COGS/expense data is configured; *Low Stock Alerts* displays an unconfigured empty state until an `Ingredient` inventory model is added.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run client (5173) and server (3001) concurrently |
| `npm run build` | Build client and server for production |
| `npm run typecheck` | Type-check client and server |
| `npm run lint` | Run ESLint on client |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed categories, products, offers, and demo user |
| `npm run db:reset` | Reset, re-migrate, and re-seed database |
| `npm run db:studio` | Open Prisma Studio |
