# Cup Theory — Implementation Memory

## Architectural Decisions
- Monorepo structure with separate client/ and server/ directories
- React 19 with Vite for fast development
- Express 5 for backend (latest major version)
- SQLite via Prisma for zero-config database
- JWT authentication stored in httpOnly cookies
- Zustand for client-side state (auth, cart UI state)
- Server-side cart persistence in SQLite (CartItem model)
- Server-side price calculation for all orders
- Tailwind CSS with custom theme for Neo-Brutalist design tokens
- Google Fonts: Playfair Display (display) + Inter (sans)

## Completed Functionality
- [x] Project structure initialized
- [x] Dependencies installed
- [x] Configuration files created (TypeScript, Vite, Tailwind, ESLint, PostCSS)
- [ ] Prisma schema and migrations
- [ ] Seed data
- [ ] Backend API
- [ ] Authentication system
- [ ] Frontend pages and components
- [ ] Full integration

## Database Decisions
- SQLite chosen for zero-configuration, file-based persistence
- Database file: prisma/cup-theory.db
- OrderItem stores productName and unitPrice snapshots
- OrderStatusHistory tracks all status changes
- CartItem linked to Customer (server-side cart)
- Unique constraint on Customer.email
- Unique constraint on Order.orderNumber
- Category.slug for URL-friendly category filtering

## Important File Locations
- Root config: package.json, .env, .gitignore
- Prisma: prisma/schema.prisma, prisma/seed.ts
- Backend entry: server/src/index.ts
- Frontend entry: client/src/main.tsx
- Tailwind config: client/tailwind.config.js
- Vite config: client/vite.config.ts

## Known Bugs
(None yet — project is being initialized)

## Technical Limitations
- No real payment gateway integration
- No real-time WebSocket updates for order status
- No image upload — using external URLs or placeholder images
- No email verification or password reset flow
- Single SQLite database (not suitable for high-concurrency production)

## Important Dependencies
- @prisma/client ^6.8.2 — Database ORM
- express ^5.1.0 — HTTP server
- bcryptjs ^3.0.2 — Password hashing
- jsonwebtoken ^9.0.2 — JWT authentication
- react ^19.1.0 — UI framework
- zustand ^5.0.5 — State management
- sonner ^2.0.3 — Toast notifications
- lucide-react ^0.513.0 — Icons

## Changes That Must Not Be Reversed
- Color palette: #392536, #6944A5, #E9DDF7, #FFF9F1, #C99561, #8B7168
- Five sidebar items in order: Home, Explore Menu, My Cart, My Orders, My Profile
- Neo-Brutalist design language (thick borders, hard shadows)
- Server-side cart persistence (not localStorage)
- Server-side price calculation for orders

## Pending Work
- Prisma schema and database setup
- Backend REST API implementation
- Frontend component development
- Sidebar with curved active indicator
- All page implementations
- Authentication flow
- Full integration testing
