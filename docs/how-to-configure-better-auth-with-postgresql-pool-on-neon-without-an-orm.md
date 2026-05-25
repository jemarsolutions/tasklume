# How to configure Better Auth with PostgreSQL Pool on Neon (without an ORM)

## When to use

Email/password auth with Better Auth storing users and sessions in Neon — **without** Drizzle/Prisma.

## Install

```bash
npm install better-auth pg
npm install -D @types/pg
```

## Environment variables

```env
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="..."   # at least 32 chars — openssl rand -base64 32
BETTER_AUTH_URL="http://localhost:3000"
```

## Auth instance

`src/lib/auth.ts`:

```ts
import { betterAuth } from "better-auth";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
});
```

## Why `pg` Pool and not `@neondatabase/serverless`?

Better Auth’s docs use a **PostgreSQL pool** (`pg`). The Neon HTTP driver is for your **app SQL**; auth uses the pool against the same Neon URL.

This is **not** an ORM — it’s only the driver Better Auth uses for its tables.

## Enable sign-up / sign-in

```ts
emailAndPassword: { enabled: true },
```

## Related docs

- [how-to-run-better-auth-database-migrations-with-the-cli.md](./how-to-run-better-auth-database-migrations-with-the-cli.md)
- [how-to-mount-better-auth-api-route-handler-in-nextjs-app-router.md](./how-to-mount-better-auth-api-route-handler-in-nextjs-app-router.md)

## Related files

- `src/lib/auth.ts`
- `.env.example`
