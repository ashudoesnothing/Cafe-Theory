# Cup Theory — Implementation Memory

## Architectural Decisions
- Monorepo structure with separate `client/` and `server/` directories
- React 19 with Vite 6 for fast development and `/api` proxy to Express 5 on port 3001
- SQLite via Prisma 6 ORM (`prisma/cup-theory.db`)
- JWT authentication stored in `httpOnly` cookies (`cup-theory-token`)
- Zustand for client-side auth and cart state; SQLite `CartItem` is the source of truth
- Server-side price calculation inside `prisma.$transaction` for all orders
- Tailwind CSS with custom Neo-Brutalist tokens (`#392536`, `#6944A5`, `#E9DDF7`, `#FFF9F1`, `#C99561`, `#8B7168`)
- Sliding SVG concave cutout indicator in `Sidebar.tsx` moves vertically via `transform: translateY(...)` while icons and labels remain fixed

## Completed Functionality
- [x] Project structure, dependencies, and all 6 documentation files
- [x] Prisma schema (`Customer`, `Category`, `Product`, `CartItem`, `Offer`, `Order`, `OrderItem`, `OrderStatusHistory`), initial migration, and seed script
- [x] Complete Express 5 REST API (`/api/auth`, `/api/products`, `/api/categories`, `/api/offers`, `/api/cart`, `/api/orders`, `/api/profile`)
- [x] Neo-Brutalist design system, reusable components, curved-indicator Sidebar, Header, and AppLayout
- [x] All 9 customer portal pages (`Home`, `ExploreMenu`, `Cart`, `Checkout`, `Orders`, `OrderDetails`, `Profile`, `Login`, `Register`)
- [x] Full-stack integration verified via API test suite through `http://localhost:5173/api`

## Important File Locations
- Root config: `package.json`, `.env`, `.env.example`, `.gitignore`, `README.md`
- Prisma: `prisma/schema.prisma`, `prisma/seed.ts`, `prisma/cup-theory.db`
- Backend entry: `server/src/index.ts`
- Frontend entry: `client/src/main.tsx`, `client/src/App.tsx`
- Sidebar: `client/src/components/navigation/Sidebar.tsx`
- API client: `client/src/services/api.ts`

## Known Limitations
- No real payment gateway integration (payment status recorded as `pending` until counter collection)
- No real-time WebSocket updates for order status
- Live Chrome DevTools browser test could not connect because Chrome remote debugging was not enabled on the host
