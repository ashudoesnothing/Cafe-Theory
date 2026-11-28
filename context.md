# Cup Theory — Project Context

## Project Overview

Cup Theory is a premium café ordering web application. It is a customer-facing portal where users can browse the café menu, search and filter items, manage a persistent shopping cart, place orders with server-side price calculation, track order history, and manage their profile.

## Brand Identity

- **Brand Name:** CUP THEORY
- **Tagline:** Good Coffee. Better Mood. / SIP • RELAX • REPEAT
- **Design Language:** Neo-Brutalist — bold typography, thick visible borders (`2px`/`3px` `#392536`), hard offset shadows (`5px 5px 0px #392536`), high-contrast surfaces, editorial layouts
- **Color Palette:**
  - Deep Espresso: `#392536` (primary dark surfaces, text, borders, shadows)
  - Rich Plum: `#6944A5` (primary buttons, branding, active accents)
  - Soft Lavender: `#E9DDF7` (secondary backgrounds, selected states)
  - Warm Ivory: `#FFF9F1` (main page background)
  - Caramel: `#C99561` (promotional accents, highlights)
  - Muted Brown: `#8B7168` (secondary text, descriptions)
  - White: `#FFFFFF` (card surfaces)
- **Typography:** Playfair Display (display/headings), Inter (interface/body)

## Target Users

- Café customers ordering beverages, snacks, sandwiches, desserts, and combos
- Both dine-in and takeaway customers
- Desktop, tablet, and mobile users

## Customer Portal Requirements

The Customer Portal has **exactly five** main sidebar navigation items in this exact order:
1. **Home** — Hero banner, Best Sellers ("The Good Stuff"), Offers & Combos
2. **Explore Menu** — Full menu with search, category filters, and product cards
3. **My Cart** — Persistent cart management, quantity controls, tax/total calculation, checkout trigger
4. **My Orders** — Current Orders (Pending, Confirmed, Preparing, Ready) and Previous Orders (Completed, Cancelled) with Order Details and Reorder
5. **My Profile** — View/edit profile (name, phone), change password, logout

Authentication pages (`/login`, `/register`) live outside the main sidebar layout.

## Functional Features

- Customer registration & login with JWT stored in httpOnly cookies
- Menu browsing with real-time debounced search and SQLite-backed category filtering
- Persistent server-side cart in SQLite (`CartItem` model)
- Checkout with Dine-in / Takeaway selection, payment method selection (Cash, Card, UPI), and Zod validation
- Atomic order creation using Prisma transactions with server-side price calculation and `OrderItem` price snapshots
- Order history, status timeline (`OrderStatusHistory`), and one-click Reorder
- Profile management and password updates

## Technology Stack

- **Frontend:** React 19, TypeScript 5.8+, Vite 6, Tailwind CSS 3.4, React Router v7, Zustand 5, Zod 3, Sonner 2, Lucide React
- **Backend:** Node.js, Express 5, TypeScript 5.8+, bcryptjs, jsonwebtoken, cookie-parser, cors, dotenv, Zod 3
- **Database:** SQLite via Prisma ORM 6 (`prisma/cup-theory.db`)

## Backend Architecture

- Express 5 REST API under `/api`
- Layered architecture: `Route → Controller → Service → Prisma`
- Centralized error handling and Zod request validation middleware
- JWT authentication middleware protecting `/api/cart`, `/api/orders`, and `/api/profile`

## Database Architecture

- SQLite database at `prisma/cup-theory.db`
- Models: `Customer`, `Category`, `Product`, `CartItem`, `Offer`, `Order`, `OrderItem`, `OrderStatusHistory`
- Price snapshots in `OrderItem` preserve historical order accuracy even if menu prices change

## Project Limitations

- No real payment gateway integration (payment method selection records intent and marks status as pending/unpaid)
- No real-time WebSocket push for order status updates
- Single café location; no admin UI in this phase

## Future Admin Portal Integration

- A separate Admin Portal will be developed later sharing the same Express backend and SQLite/Prisma database
- The layered service architecture and normalized database schema are designed to support future admin routes (menu CRUD, order status management, offer management) without breaking changes to the customer portal.
