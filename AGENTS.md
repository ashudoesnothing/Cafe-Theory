# AGENTS.md — Cup Theory

> **Purpose of this file:** This document provides context, conventions, and rules for any AI coding agent working on the Cup Theory codebase. Read it in full before making any changes.

---

## Project Purpose

Cup Theory is a premium café ordering platform built with a **Neo-Brutalist** design language. It is a customer-facing portal where users can:

- Browse the café menu (filterable by category)
- Add items to a persistent cart
- Place orders with server-side price calculation
- View and track order history
- Register, log in, and manage their profile

The app targets a single café location. There is no admin panel, no payment gateway integration, and no real-time order tracking at this stage — it is a clean ordering flow with authentication.

---

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 5.8+ | Type safety |
| Vite | 6.x | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| React Router | v7 (react-router-dom) | Client-side routing |
| Zustand | 5.x | Client state management (cart, auth) |
| Zod | 3.x | Schema validation |
| Sonner | 2.x | Toast notifications |
| Lucide React | 0.513+ | Icon library |
| clsx | 2.x | Conditional class names |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 20+ | Runtime |
| Express | 5.x | HTTP framework |
| TypeScript | 5.8+ | Type safety |
| Prisma | 6.x | ORM and migrations |
| SQLite | — | Database engine |
| bcryptjs | 3.x | Password hashing |
| jsonwebtoken | 9.x | JWT authentication |
| cookie-parser | 1.x | Parse httpOnly cookies |
| dotenv | 16.x | Environment variables |
| Zod | 3.x | Request validation |

---

## Architecture

Cup Theory is a **monorepo** with two independent packages:

```
Root (cup-theory)
├── client/     →  React SPA (Vite dev server on port 5173)
├── server/     →  Express REST API (dev server on port 3001)
└── prisma/     →  Database schema, migrations, and seed script
```

### How the pieces connect

1. The **Vite dev server** (`localhost:5173`) proxies all `/api` requests to the **Express server** (`localhost:3001`).
2. The Express server uses **Prisma Client** to query the **SQLite** database at `prisma/cup-theory.db`.
3. Authentication uses **JWT tokens** stored in **httpOnly cookies** — the client never reads or stores the token directly.
4. The root `package.json` orchestrates both packages with `concurrently` and provides shared Prisma/database scripts.

### Request flow

```
Browser → Vite (5173) → /api proxy → Express (3001) → Prisma → SQLite
```

---

## Folder Structure

```
cup-theory/
├── client/                          # React frontend
│   ├── public/
│   │   ├── images/                  # Product and static images
│   │   └── logo/
│   │       └── cup-theory-icon.svg  # App icon
│   ├── src/
│   │   ├── assets/                  # Bundled static assets
│   │   ├── components/
│   │   │   ├── cart/                # Cart drawer, cart items, cart summary
│   │   │   ├── common/              # Reusable UI: buttons, inputs, cards, modals
│   │   │   ├── layout/              # App shell, header, footer, page wrappers
│   │   │   ├── navigation/          # Navbar, mobile menu, breadcrumbs
│   │   │   ├── orders/              # Order cards, order detail, order history list
│   │   │   └── products/            # Product cards, product grid, category filters
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── pages/                   # Route-level page components
│   │   ├── services/                # API service functions (fetch wrappers)
│   │   ├── store/                   # Zustand stores (auth, cart)
│   │   ├── styles/                  # Global CSS, Tailwind base overrides
│   │   ├── types/                   # Shared TypeScript interfaces and types
│   │   └── utils/                   # Helper functions (formatting, validation)
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
├── server/                          # Express backend
│   ├── src/
│   │   ├── config/                  # App config, environment variables, constants
│   │   ├── controllers/             # Route handlers (req/res logic)
│   │   ├── middleware/              # Auth middleware, error handler, validators
│   │   ├── routes/                  # Express router definitions
│   │   ├── services/                # Business logic layer (called by controllers)
│   │   ├── utils/                   # Helpers (token generation, password hashing)
│   │   └── validators/             # Zod schemas for request validation
│   ├── package.json
│   └── tsconfig.json
│
├── prisma/                          # Database layer
│   ├── schema.prisma                # Prisma schema (models, relations)
│   ├── migrations/                  # Auto-generated migration SQL
│   ├── seed.ts                      # Seed script for sample data
│   └── cup-theory.db                # SQLite database file (gitignored)
│
├── docs/                            # Project documentation
│
├── .env                             # Environment variables (gitignored)
├── .env.example                     # Template for required env vars
├── .gitignore
├── package.json                     # Root orchestrator (scripts, shared deps)
├── package-lock.json
└── README.md
```

---

## Coding Conventions

### TypeScript
- **Strict mode** is enabled in every `tsconfig.json`. Do not weaken it.
- Use explicit return types on exported functions and service methods.
- Prefer `interface` for object shapes; use `type` for unions, intersections, and mapped types.
- Never use `any`. Use `unknown` and narrow with type guards when the type is truly dynamic.

### React
- **Functional components only** — no class components.
- Use hooks for all side effects and state.
- Keep components focused: if a component exceeds ~150 lines, extract sub-components.
- Co-locate component-specific types within the component file or a sibling `types.ts`.

### State Management
- **Zustand** manages global client state: authentication status, user data, and cart contents.
- Stores live in `client/src/store/`.
- Keep stores flat — avoid deeply nested state.
- Derive computed values (e.g., cart total) with selectors, not stored duplicates.

### Validation
- **Zod** is used on both client and server for schema validation.
- Server validators live in `server/src/validators/`.
- Client-side form validation may reuse Zod schemas from `client/src/utils/` or `client/src/types/`.
- Always validate request bodies on the server — never trust client input.

### Styling — Neo-Brutalist Design

The visual identity is **Neo-Brutalist**: raw, bold, and unapologetically graphic. Every UI element should feel deliberate and tactile.

**Core design tokens:**

| Token | Value | Usage |
|---|---|---|
| Border width | `2px` or `3px` | All card, button, and input borders |
| Border color | `#392536` (Deep Espresso) | Primary border color everywhere |
| Box shadow | `5px 5px 0px #392536` | Hard offset shadow on cards, buttons, modals |
| Border radius | `0px` to `8px` max | Keep it sharp — avoid pill shapes |
| Font weight | `bold` / `extrabold` | Headlines and CTAs are heavy |

**Color palette:**

| Name | Hex | Usage |
|---|---|---|
| Deep Espresso | `#392536` | Borders, shadows, primary text |
| Rich Plum | `#6944A5` | Primary accent, CTAs, active states |
| Soft Lavender | `#E9DDF7` | Backgrounds, hover states, subtle fills |
| Warm Ivory | `#FFF9F1` | Page background, card backgrounds |
| Caramel | `#C99561` | Secondary accent, prices, highlights |
| Muted Brown | `#8B7168` | Muted text, descriptions, placeholders |

**Rules:**
- All interactive elements (buttons, cards, inputs) must have a visible `border` and `box-shadow`.
- Hover states should shift the shadow (e.g., `3px 3px 0px` or `translate` the element) to feel like a physical press.
- Use `Warm Ivory (#FFF9F1)` as the default page background — not pure white.
- Keep the palette consistent. Do not introduce new colors without documenting them here.

---

## Component Conventions

### Organization
- Group components by **feature domain**: `cart/`, `products/`, `orders/`, `navigation/`, `layout/`, `common/`.
- Shared, reusable primitives (buttons, inputs, modals, loaders) go in `common/`.
- Page-level components go in `client/src/pages/` and compose feature components.

### Naming
- Component files: `PascalCase.tsx` (e.g., `ProductCard.tsx`, `CartDrawer.tsx`).
- Hook files: `camelCase.ts` prefixed with `use` (e.g., `useAuth.ts`, `useCart.ts`).
- Service files: `camelCase.ts` (e.g., `authService.ts`, `productService.ts`).
- Store files: `camelCase.ts` (e.g., `authStore.ts`, `cartStore.ts`).

### Patterns
- **Services** (`client/src/services/`) encapsulate all HTTP calls. Components never call `fetch` directly.
- **Stores** expose actions alongside state. Components call `store.addToCart(item)`, not raw `setState`.
- **Pages** are thin wrappers: fetch data via services, pass it to feature components.

---

## Database Conventions

### Schema & Migrations
- The Prisma schema lives at `prisma/schema.prisma`.
- The SQLite database file is at `prisma/cup-theory.db` (gitignored).
- **All schema changes** go through Prisma migrations — never edit the database directly.
- After changing `schema.prisma`, run `npm run db:migrate` to generate and apply the migration.
- Run `npm run db:generate` if you only need to regenerate the Prisma Client without migrating.

### Seed Data
- `prisma/seed.ts` populates the database with sample categories, products, and optionally a test user.
- Run with `npm run db:seed`.
- To fully reset (drop + migrate + seed): `npm run db:reset`.

### Data Integrity Rules
- Always use **transactions** when creating orders (order + order items must succeed or fail together).
- **Store price snapshots** in `OrderItem` at the time of purchase. Historical orders must reflect the price the customer actually paid, not the current product price.
- Soft-delete products (mark as unavailable) rather than hard-deleting, to preserve order history integrity.

---

## API Conventions

### Route Structure
All routes are prefixed with `/api`:

```
POST   /api/auth/register     # Create account
POST   /api/auth/login         # Log in (sets httpOnly cookie)
POST   /api/auth/logout        # Clear auth cookie
GET    /api/auth/me            # Get current user (from cookie)

GET    /api/products           # List all products (public)
GET    /api/products/:id       # Get single product (public)
GET    /api/categories         # List categories (public)

POST   /api/orders             # Place an order (authenticated)
GET    /api/orders             # List user's orders (authenticated)
GET    /api/orders/:id         # Get order detail (authenticated)

GET    /api/profile            # Get user profile (authenticated)
PUT    /api/profile            # Update user profile (authenticated)
```

### Layered Architecture
```
Route → Controller → Service → Prisma
```
- **Routes** (`server/src/routes/`): Define endpoints and wire up middleware + controllers.
- **Controllers** (`server/src/controllers/`): Handle `req`/`res`, call services, return JSON responses.
- **Services** (`server/src/services/`): Contain all business logic and database queries via Prisma.
- **Validators** (`server/src/validators/`): Zod schemas applied as middleware before controllers.

### Error Handling
- Use consistent error response format: `{ error: string, details?: object }`.
- Return appropriate HTTP status codes: `400` for validation, `401` for unauthorized, `403` for forbidden, `404` for not found, `500` for server errors.
- Never leak stack traces or internal error details to the client in production.

### Security Rules
- **Server-side price calculation**: When creating an order, look up product prices from the database — never accept prices from the client request body.
- **Auth middleware** protects all `/api/orders` and `/api/profile` routes.
- Passwords are hashed with **bcryptjs** before storage.
- JWT tokens are stored in **httpOnly, secure cookies** — never in localStorage or response bodies.

---

## Commands

Run all commands from the **project root**.

```bash
# Setup
npm install              # Install root + client + server dependencies (via postinstall)

# Database
npm run db:generate      # Regenerate Prisma Client after schema changes
npm run db:migrate       # Create and apply a new migration
npm run db:seed          # Seed the database with sample data
npm run db:reset         # Drop database, re-migrate, and re-seed
npm run db:studio        # Open Prisma Studio (visual database browser)

# Development
npm run dev              # Start client (5173) + server (3001) concurrently
npm run dev:client       # Start only the Vite dev server
npm run dev:server       # Start only the Express dev server

# Build & Quality
npm run build            # Build both client and server for production
npm run typecheck        # Type-check client and server without emitting
npm run lint             # Run ESLint on the client
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```env
DATABASE_URL="file:./cup-theory.db"
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
```

- `JWT_SECRET` must be a strong random string in production.
- `PORT` controls the Express server port. The Vite proxy is configured to target this port.

---

## Rules for Maintaining Documentation

1. **Update `memory.md`** after completing any significant feature, fixing a critical bug, or making an architectural change. It should always reflect the current state of what's built and what's known.
2. **Update `plan.md`** checkboxes as features are completed. Mark items `[x]` when done, and add new items if scope changes.
3. **Keep `context.md` current** with any changes to architecture, tech decisions, or design system.
4. **Never allow docs to become inconsistent with code.** If you change how something works, update the relevant docs in the same commit.
5. **This file (`AGENTS.md`)** should be updated if the tech stack, folder structure, conventions, or commands change.

---

## Before Making Changes

Follow this checklist every time you begin work:

1. **Read this file** (`AGENTS.md`) to understand project conventions.
2. **Read `memory.md`** for the current project state, known issues, and recent decisions.
3. **Read `plan.md`** to see what features are completed and what's pending.
4. **Inspect existing code** in the area you're modifying — understand patterns before changing them.
5. **Run the app** (`npm run dev`) to verify current behavior before making changes.
6. **Run type checks** (`npm run typecheck`) after your changes to catch regressions.
7. **Test manually** in the browser — verify the happy path and at least one error case.

---

## Common Pitfalls

- **Don't install new dependencies** without justification. The stack is intentionally lean.
- **Don't bypass the Vite proxy** by hardcoding `localhost:3001` in client code. Always use relative `/api/...` paths.
- **Don't store auth tokens in localStorage.** The httpOnly cookie pattern is deliberate for security.
- **Don't use `any` types.** If you're tempted, you probably need a Zod schema or a proper interface.
- **Don't modify migration files** after they've been applied. Create a new migration instead.
- **Don't use raw SQL.** All database access goes through Prisma Client.
