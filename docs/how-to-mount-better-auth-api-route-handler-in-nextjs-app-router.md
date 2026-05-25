# How to mount Better Auth API route handler in Next.js App Router

## When to use

Expose Better Auth HTTP endpoints at `/api/auth/*` (sign-in, sign-up, session, sign-out).

## Create the catch-all route

`src/app/api/auth/[...all]/route.ts`:

```ts
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
```

## What this does

- `[...all]` catches all paths under `/api/auth/`
- `toNextJsHandler` wires Better Auth to Next.js Route Handlers
- Client calls like `authClient.signIn.email()` hit these routes automatically

## Default base path

Unless configured otherwise, auth lives at:

```
http://localhost:3000/api/auth/...
```

## Test

1. Start `npm run dev`
2. Register from `/register`
3. Check Neon — auth tables should have a user row (after migrate)

## Related files

- `src/app/api/auth/[...all]/route.ts`
- `src/lib/auth.ts`
