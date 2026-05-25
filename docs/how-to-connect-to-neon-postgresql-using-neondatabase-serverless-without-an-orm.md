# How to connect to Neon PostgreSQL using @neondatabase/serverless (without an ORM)

## When to use

- Serverless/edge-friendly SQL against Neon
- You want **raw SQL** (no Drizzle/Prisma) for your app data

## Install

```bash
npm install @neondatabase/serverless
```

## Environment variable

In `.env.local`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
```

Copy from Neon dashboard → **Connection details**.

## Create the client

`src/lib/db.ts`:

```ts
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

export const sql = neon(process.env.DATABASE_URL);
```

## Run a query

Tagged template (parameterized — safe from SQL injection):

```ts
const rows = await sql`
  SELECT id, title FROM tasks WHERE user_id = ${userId}
`;
```

## Important separation in Tasklume

| Use case | Client |
| --- | --- |
| **App data** (tasks) | `@neondatabase/serverless` (`sql`) |
| **Better Auth** tables | `pg` `Pool` (see auth doc) |

Both use the same `DATABASE_URL`; Better Auth expects a Node `Pool`, not the HTTP driver.

## Neon setup checklist

1. Create project at [neon.tech](https://neon.tech)
2. Create database (default `neondb` is fine)
3. Copy connection string with `sslmode=require`
4. Paste into `.env.local`

## Related docs

- [how-to-run-sql-queries-against-neon-with-parameterized-statements.md](./how-to-run-sql-queries-against-neon-with-parameterized-statements.md)
- [how-to-configure-better-auth-with-postgresql-pool-on-neon-without-an-orm.md](./how-to-configure-better-auth-with-postgresql-pool-on-neon-without-an-orm.md)

## Related files

- `src/lib/db.ts`
