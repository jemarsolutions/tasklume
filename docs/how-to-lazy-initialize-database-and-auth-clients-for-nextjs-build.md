# How to lazy-initialize database and auth clients for Next.js build

## When to use

`next build` fails with `DATABASE_URL is not set` even though runtime would have `.env.local`.

## Problem

If you write:

```ts
export const sql = neon(process.env.DATABASE_URL!);
```

Next.js **evaluates modules** during build when collecting page data. Env vars from `.env.local` may not be loaded yet, or you simply don't have secrets in CI.

## Solution: connect on first use

### Neon SQL (`src/lib/db.ts`)

Create the client only when the first query runs:

```ts
let client: NeonQueryFunction<false, false> | null = null;

function getClient() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = neon(url);
  }
  return client;
}

export const sql = ((strings, ...values) => {
  return getClient()(strings, ...values);
}) as NeonQueryFunction<false, false>;
```

### Better Auth (`src/lib/auth.ts`)

Use a lazy singleton + Proxy so `auth.api.getSession` still works:

```ts
export function getAuth() { /* create betterAuth once */ }
export const auth = new Proxy({} as Auth, {
  get(_, prop) {
    const instance = getAuth();
    // bind methods
  },
});
```

## Rule of thumb

- **Do not** throw or connect at **top-level import**
- **Do** throw when a **request** actually needs the DB and env is missing

## Related files

- `src/lib/db.ts`
- `src/lib/auth.ts`
