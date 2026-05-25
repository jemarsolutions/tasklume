# How to run Better Auth database migrations with the CLI

## When to use

Create Better Auth tables (`user`, `session`, `account`, etc.) in Neon before first login.

## Command (Tasklume)

```bash
npm run db:migrate:auth
```

Which runs:

```bash
npx @better-auth/cli@latest migrate --config src/lib/auth.ts
```

## Prerequisites

- `DATABASE_URL` set (CLI reads from env — export it or use a tool that loads `.env.local`)
- `src/lib/auth.ts` exports `auth` with `database: pool` configured

## What it creates

Core auth schema (names may vary by version) — users, sessions, verification tokens, etc. **Do not** hand-edit these tables; use the CLI when upgrading Better Auth.

## Tasks table is separate

App tasks use `sql/001_tasks.sql` — see [how-to-create-tasks-table-in-neon-with-raw-sql-migrations.md](./how-to-create-tasks-table-in-neon-with-raw-sql-migrations.md).

## Troubleshooting

| Issue | Fix |
| --- | --- |
| Connection refused | Check `DATABASE_URL`, SSL, Neon project active |
| Config not found | Point `--config` to the file that exports `auth` |
| Tables exist | CLI may skip or error — check Neon table list |

## Alternative: manual SQL

Better Auth docs list core schema if you cannot use `migrate` — prefer CLI when possible.
