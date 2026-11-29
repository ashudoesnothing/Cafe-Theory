# Cup Theory — SQLite to Neon PostgreSQL Migration

## Summary

Cup Theory's database layer has been migrated from local SQLite (`prisma/cup-theory.db`) to **Neon PostgreSQL** (`neondb`, production branch, connection pooling enabled).

All existing records, IDs, relationships, timestamps, order histories, and financial data were migrated from SQLite into Neon PostgreSQL without data loss.

---

## What Changed

1. **`prisma/schema.prisma`**
   - Changed `datasource db` `provider` from `"sqlite"` to `"postgresql"`.
   - Kept `url = env("DATABASE_URL")`, all 13 models, constraints, relations, and indexes intact.
2. **Prisma Migrations (`prisma/migrations/`)**
   - Archived the 4 legacy SQLite migrations to `prisma/migrations_sqlite_backup/`.
   - Generated PostgreSQL baseline migration `20261129141814_init_postgresql` via `prisma migrate diff` and applied it to Neon via `npx prisma migrate deploy`.
   - Updated `prisma/migrations/migration_lock.toml` to `provider = "postgresql"`.
3. **Prisma Client**
   - Regenerated `@prisma/client` for PostgreSQL (`npx prisma generate`).
4. **Configuration & Safety**
   - Backed up `prisma/cup-theory.db` to `prisma/cup-theory.db.backup` (original SQLite file preserved).
   - Updated `.env.example` with the PostgreSQL connection string template.
   - Updated `.gitignore` to exclude `.env`, `*.db`, `*.db.backup`, `*.db-journal`, and `dist`.

---

## Migrated Record Counts

| Model | SQLite Count | Neon PostgreSQL Count |
|---|---|---|
| `Customer` | 32 | 32 |
| `Category` | 8 | 8 |
| `Product` | 32 | 32 |
| `CartItem` | 0 | 0 |
| `Offer` | 3 | 3 |
| `Order` | 489 | 489 |
| `OrderItem` | 961 | 961 |
| `OrderStatusHistory` | 489 | 489 |
| `Ingredient` | 16 | 16 |
| `ProductIngredient` | 27 | 27 |
| `OperatingExpense` | 630 | 630 |
| `Favorite` | 0 | 0 |

- **ID & FK Integrity:** Zero missing IDs, zero duplicate IDs, zero orphaned foreign keys.
- **Financial Totals Preserved:** Total Order Revenue (`234436.65`) and Operating Expenses (`216567.10`) match identically.

---

## Rollback Procedure

The original SQLite database (`prisma/cup-theory.db`) and backup (`prisma/cup-theory.db.backup`), along with `prisma/migrations_sqlite_backup/`, remain intact locally:
1. Restore `provider = "sqlite"` in `prisma/schema.prisma`.
2. Restore `DATABASE_URL="file:./cup-theory.db"` in `.env`.
3. Restore `prisma/migrations_sqlite_backup/` to `prisma/migrations/`.
4. Run `npx prisma generate`.
