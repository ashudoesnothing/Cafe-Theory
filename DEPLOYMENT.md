# Cup Theory — Deployment Guide

## Architecture Overview

- **Frontend (Vercel):** React 19 + Vite SPA (`client/`), built to `client/dist/`
- **Backend (Render):** Express 5 REST API (`server/`), compiled to `server/dist/`
- **Database (Neon):** Neon PostgreSQL (`neondb`, connection pooling enabled) via Prisma ORM (`prisma/schema.prisma`)

---

## 1. Backend Deployment (Render)

Configured in [render.yaml](file:///c:/Users/Ashu/OneDrive/Documents/GitHub/Cafe%20Theory/render.yaml):

| Setting | Value |
|---|---|
| **Root Directory** | `.` (repository root) |
| **Runtime** | Node |
| **Build Command** | `npm install --include=dev && npm --prefix server install --include=dev && npx prisma generate && npm run build:server` |
| **Start Command** | `npx prisma migrate deploy && npm --prefix server start` |
| **Health Check Path** | `/health` |

### Required Render Environment Variables

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Your Neon PostgreSQL connection string (`?sslmode=require`) |
| `JWT_SECRET` | Strong random secret (auto-generated via `render.yaml` or set manually) |
| `JWT_EXPIRES_IN` | `7d` |
| `CLIENT_URL` | Your Vercel frontend URL (e.g. `https://cup-theory.vercel.app`) |

> `DIRECT_URL` is **not required** — `npx prisma migrate deploy` works directly with your Neon `DATABASE_URL`.

---

## 2. Frontend Deployment (Vercel)

Configured in [client/vercel.json](file:///c:/Users/Ashu/OneDrive/Documents/GitHub/Cafe%20Theory/client/vercel.json):

| Setting | Value |
|---|---|
| **Root Directory** | `client` |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

### Before Deploying to Vercel

1. Deploy the backend on Render first and copy its public URL (e.g. `https://cup-theory-api.onrender.com`).
2. Replace `https://YOUR-RENDER-SERVICE.onrender.com` in `client/vercel.json` with your actual Render service URL.
3. Deploy `client/` on Vercel.
4. Set `CLIENT_URL` in Render to your Vercel URL (e.g. `https://cup-theory.vercel.app`) so CORS allows your frontend.

### How Routing & Auth Cookies Work

- Relative `/api/:path*` requests from `client/src/services/api.ts` and `adminApi.ts` are proxied by Vercel to your Render backend, preserving `credentials: 'include'` and `httpOnly` auth cookies.
- All React Router routes (`/`, `/explore`, `/orders`, `/admin`, `/admin/login`, etc.) fall back to `/index.html` on browser refresh.

---

## 3. Local Development

```bash
# 1. Install dependencies (root + client + server)
npm install

# 2. Configure .env with your Neon DATABASE_URL (copy from .env.example)

# 3. Generate Prisma Client & apply migrations (safe, non-destructive)
npx prisma generate
npx prisma migrate deploy

# 4. Start both Vite (5173) and Express (3001)
npm run dev
```

Vite proxies `/api/*` to `http://localhost:3001` automatically via `client/vite.config.ts`.
