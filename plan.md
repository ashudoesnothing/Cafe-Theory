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

## Phase 2 — Database
- [ ] Create Prisma schema with all models
- [ ] Configure model relationships and indexes
- [ ] Run initial migration
- [ ] Create comprehensive seed script
- [ ] Seed categories, products, offers, demo customer
- [ ] Verify database operations

## Phase 3 — Backend API
- [ ] Create Express server entry point
- [ ] Configure CORS, cookie-parser, JSON parsing
- [ ] Create auth middleware (JWT verification)
- [ ] Create error handling middleware
- [ ] Implement POST /api/auth/register
- [ ] Implement POST /api/auth/login
- [ ] Implement POST /api/auth/logout
- [ ] Implement GET /api/auth/me
- [ ] Implement GET /api/products (with search & category filter)
- [ ] Implement GET /api/products/:id
- [ ] Implement GET /api/products/featured
- [ ] Implement GET /api/categories
- [ ] Implement GET /api/offers
- [ ] Implement GET /api/offers/:id
- [ ] Implement GET /api/cart
- [ ] Implement POST /api/cart/items
- [ ] Implement PATCH /api/cart/items/:id
- [ ] Implement DELETE /api/cart/items/:id
- [ ] Implement DELETE /api/cart (clear cart)
- [ ] Implement POST /api/orders
- [ ] Implement GET /api/orders
- [ ] Implement GET /api/orders/:id
- [ ] Implement POST /api/orders/:id/reorder
- [ ] Implement GET /api/profile
- [ ] Implement PATCH /api/profile
- [ ] Implement PATCH /api/profile/password
- [ ] Add Zod validation to all endpoints
- [ ] Add proper HTTP status codes and error responses

## Phase 4 — Design System
- [ ] Create global CSS with Neo-Brutalist tokens
- [ ] Create Button component (primary, secondary, ghost)
- [ ] Create Card component
- [ ] Create Input component
- [ ] Create Badge component
- [ ] Create Loading spinner
- [ ] Create Empty state component
- [ ] Implement responsive breakpoints

## Phase 5 — Main Application
- [ ] Create Sidebar component with curved active indicator
- [ ] Implement sidebar collapse/expand
- [ ] Create Header component (search, avatar, profile dropdown)
- [ ] Create AppLayout with sidebar + main content
- [ ] Set up React Router with all routes
- [ ] Build Home page (hero, best sellers, offers)
- [ ] Build Explore Menu page (search, filters, product grid)
- [ ] Build My Cart page (items, quantities, totals)
- [ ] Build Checkout page (form, validation, order summary)
- [ ] Build My Orders page (current + previous orders)
- [ ] Build Order Details page
- [ ] Build My Profile page (view/edit/password change)
- [ ] Build Login page
- [ ] Build Register page

## Phase 6 — Integration
- [ ] Create API service layer (client/src/services/)
- [ ] Create Zustand auth store
- [ ] Create Zustand cart store
- [ ] Connect all pages to backend API
- [ ] Implement auth flow (register → login → protected routes)
- [ ] Connect product listing to /api/products
- [ ] Connect cart operations to /api/cart
- [ ] Connect checkout to /api/orders
- [ ] Connect order history to /api/orders
- [ ] Connect profile to /api/profile
- [ ] Add toast notifications for all actions
- [ ] Add loading states to all data-fetching pages
- [ ] Add error states

## Phase 7 — Testing
- [ ] Test registration flow
- [ ] Test login/logout
- [ ] Test protected route redirection
- [ ] Test product search and filtering
- [ ] Test add to cart
- [ ] Test quantity changes and removal
- [ ] Test cart total calculations
- [ ] Test checkout validation
- [ ] Test order placement
- [ ] Test order history display
- [ ] Test reorder functionality
- [ ] Test profile editing
- [ ] Test password change
- [ ] Test responsive layouts
- [ ] Fix console errors
- [ ] Fix backend errors

## Phase 8 — Final Polish
- [ ] Refine Neo-Brutalist visual consistency
- [ ] Improve spacing and alignment
- [ ] Polish typography hierarchy
- [ ] Refine hover and active effects
- [ ] Verify sidebar curved indicator animation
- [ ] Check all product images
- [ ] Improve loading states
- [ ] Improve empty states
- [ ] Verify mobile usability
- [ ] Update all 6 documentation files
- [ ] Write comprehensive README.md
- [ ] Verify clean startup from scratch
