# How to load .env files in Node migration scripts (matching Next.js)

## When to use

You run `npm run db:migrate:tasks` (or any Node script) and get **`DATABASE_URL is not set`**, even though `.env` works for `npm run dev` and Better Auth CLI.

Next.js loads `.env` / `.env.local` automatically. Plain `node scripts/....mjs` does **not**.

## Solution: `scripts/load-env.mjs`

```js
import { existsSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

export function loadEnvFiles() {
  for (const filename of [".env", ".env.local"]) {
    const path = join(rootDir, filename);
    if (!existsSync(path)) continue;
    // parse KEY=value lines, strip quotes...
    process.env[key] = value;
  }
}
```

Load order: `.env` first, then `.env.local` (later file **overwrites** same keys — same idea as Next.js).

## Use in a migration script

`scripts/migrate-tasks.mjs`:

```js
import { loadEnvFiles } from "./load-env.mjs";

loadEnvFiles();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set. Add it to .env or .env.local");
  process.exit(1);
}
```

## Neon: use `sql.query()` for raw SQL strings

Tagged template `sql\`...\`` is for parameterized queries. For DDL from a file, use:

```js
await sql.query(statement);
```

Not `await sql(statement)` — that throws in `@neondatabase/serverless` v1+.

## Related docs

- [how-to-create-tasks-table-in-neon-with-raw-sql-migrations.md](./how-to-create-tasks-table-in-neon-with-raw-sql-migrations.md)

## Related files

- `scripts/load-env.mjs`
- `scripts/migrate-tasks.mjs`
