# How to get session on server components with Better Auth

## When to use

Load user-specific data on the server (dashboard tasks) or redirect if not logged in.

## Helper

`src/lib/session.ts`:

```ts
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getServerSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}
```

## Use in a page

```ts
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/session";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/login");
  }

  const userId = session.user.id;
  const userName = session.user.name;
  // fetch data with userId...
}
```

## Session shape (common fields)

- `session.user.id` — use for `user_id` in SQL
- `session.user.email`
- `session.user.name`

## Home page redirect

```ts
const session = await getServerSession();
if (session?.user) redirect("/dashboard");
```

## Related files

- `src/lib/session.ts`
- `src/app/dashboard/page.tsx`
- `src/app/page.tsx`
