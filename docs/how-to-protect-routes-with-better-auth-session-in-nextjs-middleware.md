# How to protect routes with Better Auth session in Next.js middleware

## When to use

Redirect unauthenticated users away from `/dashboard` and keep logged-in users off `/login` and `/register`.

## Middleware file

`src/middleware.ts`:

```ts
import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const authRoutes = ["/login", "/register"];
const protectedRoutes = ["/dashboard"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);
  const isLoggedIn = Boolean(sessionCookie);

  const isAuthRoute = authRoutes.some((r) => pathname.startsWith(r));
  const isProtectedRoute = protectedRoutes.some((r) =>
    pathname.startsWith(r)
  );

  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
```

## How it works

- `getSessionCookie(request)` — reads Better Auth session cookie without hitting the DB on every request
- **Not a security boundary alone** — API routes still verify session with `auth.api.getSession`
- Matcher limits which paths run middleware (performance)

## Double protection pattern

| Layer | Purpose |
| --- | --- |
| Middleware | UX redirects |
| API routes | Authoritative check + data scoping |
| Server components | `getServerSession()` + `redirect()` |

## Related docs

- [how-to-get-session-on-server-components-with-better-auth.md](./how-to-get-session-on-server-components-with-better-auth.md)

## Related files

- `src/middleware.ts`
