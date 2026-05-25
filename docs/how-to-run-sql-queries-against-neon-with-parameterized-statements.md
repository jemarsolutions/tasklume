# How to run SQL queries against Neon with parameterized statements

## When to use

CRUD for tasks (or any table) using raw SQL in `src/lib/tasks.ts` or API routes.

## Pattern: tagged template

```ts
import { sql } from "@/lib/db";

const rows = await sql`
  SELECT * FROM tasks WHERE user_id = ${userId} ORDER BY created_at DESC
`;
```

Neon’s client sends values as **parameters**, not string concatenation — avoids SQL injection.

## INSERT with RETURNING

```ts
const rows = await sql`
  INSERT INTO tasks (user_id, title, status)
  VALUES (${userId}, ${title}, ${status})
  RETURNING *
`;
const task = rows[0];
```

## UPDATE

```ts
await sql`
  UPDATE tasks
  SET title = ${title}, updated_at = NOW()
  WHERE id = ${taskId} AND user_id = ${userId}
  RETURNING *
`;
```

## DELETE

```ts
const rows = await sql`
  DELETE FROM tasks
  WHERE id = ${taskId} AND user_id = ${userId}
  RETURNING id
`;
const deleted = rows.length > 0;
```

## Always scope by user

Every query that reads/writes tasks must include `user_id = ${session.user.id}` so users cannot access each other’s tasks.

## TypeScript types

Define types manually (no ORM inference):

```ts
export type Task = {
  id: string;
  user_id: string;
  title: string;
  // ...
};
```

Cast query results: `rows[0] as Task` or `rows as Task[]`.

## Related files

- `src/lib/tasks.ts`
- `src/lib/db.ts`
