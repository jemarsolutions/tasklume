# How to create Next.js API routes for CRUD with session auth

## When to use

Browser or client components call REST endpoints; server verifies session before touching the database.

## Session check pattern

```ts
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

async function getSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function GET(request: Request) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // use session.user.id
}
```

Cookies from the browser are sent automatically on `fetch("/api/tasks")`.

## Routes in Tasklume

| Method | Path | Action |
| --- | --- | --- |
| GET | `/api/tasks` | List user tasks |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/[id]` | Get one task |
| PATCH | `/api/tasks/[id]` | Update task |
| DELETE | `/api/tasks/[id]` | Delete task |

## Dynamic route params (Next.js 15+)

```ts
type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
}
```

## Always scope by user id

```ts
await getTaskById(id, session.user.id);
await updateTask(id, session.user.id, input);
```

Never trust `user_id` from the request body.

## Client fetch example

```ts
await fetch("/api/tasks", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Learn Neon", priority: "high" }),
});
```

## Related files

- `src/app/api/tasks/route.ts`
- `src/app/api/tasks/[id]/route.ts`
- `src/lib/tasks.ts`
