# Cup Theory — Development Plan

## Phase 1 — Foundation
- [x] Initialize project structure
- [x] Create root package.json with scripts
- [x] Create client package.json (React, Vite, Tailwind)
- [x] Create server package.json (Express, TypeScript)
- [x] Configure TypeScript for client and server
- [x] Configure Vite with proxy to backend
- [x] Configure Tailwind with Cup Theory color tokens
- [x] Configure PostCSS
- [x] Create .gitignore and .env files
- [x] Install all dependencies
- [x] Create directory structure
- [x] Create SVG logo
- [x] Create all 6 required documentation files

## Phase 2 — Database
- [x] Create Prisma schema with all models
- [x] Configure model relationships and indexes
- [x] Run initial migration
- [x] Create comprehensive seed script
- [x] Seed categories, products, offers, demo customer, sample order
- [x] Verify database operations

## Phase 3 — Backend API
- [x] Create Express server entry point
- [x] Configure CORS, cookie-parser, JSON parsing
- [x] Create auth middleware (JWT verification)
- [x] Create error handling middleware
- [x] Implement POST /api/auth/register, /login, /logout, GET /me
- [x] Implement GET /api/products, /featured, /:id, GET /api/categories
- [x] Implement GET /api/offers, /:id
- [x] Implement GET/POST/PATCH/DELETE /api/cart
- [x] Implement POST/GET /api/orders, /:id, /:id/reorder
- [x] Implement GET/PATCH /api/profile, PATCH /api/profile/password
- [x] Add Zod validation to all endpoints
- [x] Add proper HTTP status codes and error responses

## Phase 4 — Design System & Layout
- [x] Implement colour tokens and Neo-Brutalist utilities
- [x] Implement Button, Input, Card, Badge, LoadingSpinner, EmptyState
- [x] Implement ProductCard and OfferCard
- [x] Create Sidebar with sliding SVG curved active indicator & collapse/expand
- [x] Create Header with search, cart badge, and profile dropdown
- [x] Create AppLayout with responsive mobile bottom navigation

## Phase 5 — Main Application Pages
- [x] Build Home page (hero, best sellers, offers & combos)
- [x] Build Explore Menu page (search, category filters, product grid)
- [x] Build My Cart page (items, quantities, totals)
- [x] Build Checkout page (form, validation, order summary)
- [x] Build My Orders page (current + previous orders)
- [x] Build Order Details page (items, timeline, payment details)
- [x] Build My Profile page (view/edit/password change/logout)
- [x] Build Login and Register pages

## Phase 6 — Integration
- [x] Connect frontend to backend via /api proxy
- [x] Connect products, categories, offers, cart, orders, and profile to SQLite
- [x] Verify authentication and persistent data

## Phase 7 — Testing
- [x] Verify typecheck and production build (client + server)
- [x] Run automated API integration suite against Vite proxy (health, auth, 401 guard, categories, products, offers, cart, order creation, reorder, profile)
- [ ] Live Chrome visual walkthrough (blocked: Chrome remote debugging not enabled on host)

## Phase 8 — Final Polish
- [x] Refine .gitignore and README.md
- [x] Update all documentation
- [x] Verify clean startup and commit all phases

## Phase 9 — Admin Dashboard Overview
- [x] Install Recharts and add Admin colour palette tokens (`#38271F`, `#F5EFE6`, `#B9855B`, `#87917A`)
- [x] Implement `/api/admin/dashboard`, `/api/admin/orders`, `/api/admin/orders/:id`
- [x] Build AdminSidebar (10 items in exact order), AdminTopNav (date range filter, refresh, notifications, profile), and AdminLayout
- [x] Build 5 KPI cards (with unavailable states for Gross/Net Profit), Revenue Trend chart, Weekday Sales chart, Product Revenue donut, Peak Hours heatmap, Top 5 Best-Sellers, Recent Orders table, Low Stock Alerts empty state, and Quick Business Insights
- [x] Verify all date filters, granularities, zero-orders state, and SQLite data integration
