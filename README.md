# Tasklume

Your **learning station** for full-stack Next.js apps: task management with **Better Auth**, **Neon PostgreSQL** (no ORM for app data), and **shadcn/ui**.

Every implementation step is documented under **`docs/`** — one topic per file, with a clear title and link so you can reuse patterns in any future project.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Auth | Better Auth (email/password) |
| Database | Neon PostgreSQL |
| App queries | `@neondatabase/serverless` + raw SQL |
| Auth DB | `pg` Pool (required by Better Auth, not an ORM) |
| UI | shadcn/ui + Tailwind v4 |

## Quick start

### 1. Neon database

1. Create a project at [neon.tech](https://neon.tech).
2. Copy the **connection string** (pooled or direct).

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="..."   # openssl rand -base64 32
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Run migrations

```bash
# Better Auth tables (user, session, etc.)
npm run db:migrate:auth

# Tasks table
npm run db:migrate:tasks
```

Or paste `sql/001_tasks.sql` into the Neon SQL Editor.

### 4. Dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), register, then use the dashboard.

## Project structure

```
docs/           ← All learning notes (start here for how-tos)
sql/            ← Raw SQL migrations
src/lib/        ← db, auth, tasks, session
src/app/api/    ← Auth + task API routes
src/components/ ← UI (auth, tasks, layout)
```

## Learning docs

**Complete learning index (all guides with titles and links)**

[Open docs index →](./docs/README.md)

Quick links to common guides:

**How to scaffold a Next.js app with TypeScript, Tailwind, and App Router**

[Open guide →](./docs/how-to-scaffold-a-nextjs-app-with-typescript-tailwind-and-app-router.md)

**How to configure Better Auth with a PostgreSQL pool on Neon (without an ORM)**

[Open guide →](./docs/how-to-configure-better-auth-with-postgresql-pool-on-neon-without-an-orm.md)

**How to connect to Neon PostgreSQL using `@neondatabase/serverless` without an ORM**

[Open guide →](./docs/how-to-connect-to-neon-postgresql-using-neondatabase-serverless-without-an-orm.md)

**How to build a neon purple–green gradient theme with glass panels in Tailwind v4**

[Open guide →](./docs/how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md)

**How to build a task dashboard with filtering and status updates**

[Open guide →](./docs/how-to-build-a-task-dashboard-with-filtering-and-status-updates.md)

For every other guide, use the **[complete index in docs/README.md](./docs/README.md)**.
