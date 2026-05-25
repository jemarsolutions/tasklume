# How to create a Better Auth React client for sign-in and sign-up

## When to use

Client components that sign users in/up/out without writing fetch calls manually.

## Create the client

`src/lib/auth-client.ts`:

```ts
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});
```

## Public env var

```env
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Must match where the browser loads the app (no trailing slash). Same origin as `BETTER_AUTH_URL` in dev.

## Sign up

```ts
const { error } = await authClient.signUp.email({
  email,
  password,
  name: "Display Name",
});
if (error) toast.error(error.message);
```

## Sign in

```ts
const { error } = await authClient.signIn.email({ email, password });
```

## Sign out

```ts
await authClient.signOut();
router.push("/login");
router.refresh();
```

## Session hook (optional)

```ts
const { data: session } = authClient.useSession();
```

Tasklume uses **server session** on the dashboard and **cookie middleware** for redirects; the client is used on auth pages and sign-out.

## Related files

- `src/lib/auth-client.ts`
- `src/components/auth/auth-form.tsx`
- `src/components/layout/app-header.tsx`
