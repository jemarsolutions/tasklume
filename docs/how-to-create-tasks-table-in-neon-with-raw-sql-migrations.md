# How to create a tasks table in Neon with raw SQL migrations

## When to use

Defining app tables yourself without an ORM migration tool.

## SQL file

`sql/001_tasks.sql`:

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'todo'
    CHECK (status IN ('todo', 'in_progress', 'done')),
  priority TEXT NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high')),
  due_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS tasks_user_id_idx ON tasks (user_id);
```

## Option A: Neon SQL Editor (easiest to learn)

1. Open your Neon project → **SQL Editor**
2. Paste the full contents of `sql/001_tasks.sql`
3. Run

## Option B: npm script (this repo)

```bash
npm run db:migrate:tasks
```

Put `DATABASE_URL` in `.env` or `.env.local` at the project root. The script loads both files automatically (same idea as Better Auth CLI). `.env.local` overrides `.env`.

Script: `scripts/migrate-tasks.mjs` + `scripts/load-env.mjs`.

If you see `DATABASE_URL is not set`, see [how-to-load-env-files-in-node-migration-scripts-matching-nextjs.md](./how-to-load-env-files-in-node-migration-scripts-matching-nextjs.md).

Inside the script, run each SQL statement with `await sql.query(statement)` (not `sql(statement)`).

## Design choices

| Column | Why |
| --- | --- |
| `user_id TEXT` | Matches Better Auth user id type |
| `status` / `priority` | CHECK constraints keep values valid in DB |
| `user_id` index | Fast `WHERE user_id = ?` on dashboard |

## Order of migrations

1. **Better Auth** tables first: `npm run db:migrate:auth`
2. **Tasks** table second: `npm run db:migrate:tasks` or SQL Editor

Auth and tasks are separate on purpose — auth is managed by Better Auth CLI.

## Related files

- `sql/001_tasks.sql`
- `scripts/migrate-tasks.mjs`
