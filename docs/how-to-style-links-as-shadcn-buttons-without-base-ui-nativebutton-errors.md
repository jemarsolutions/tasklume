# How to style links as shadcn buttons without Base UI nativeButton errors

## When to use

You want a Next.js `<Link>` that looks like a shadcn `Button`, e.g. “Get started” on the home page.

## Problem

```tsx
<Button render={<Link href="/register" />}>Get started</Button>
```

Base UI warns (or errors in dev):

```txt
A component that acts as a button expected a native <button> because nativeButton is true.
Rendering a non-<button> removes native button semantics...
```

`Link` renders `<a>`, not `<button>`.

## Recommended pattern: Link + buttonVariants

```tsx
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

<Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
  Get started
</Link>

<Link
  href="/login"
  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
>
  Sign in
</Link>
```

Correct semantics: real anchor, same styles as buttons.

## Alternative (if you must use Button + render)

Set `nativeButton={false}` on `Button` when `render` is a link. Prefer `Link` + `buttonVariants` for navigation.

## Related files

- `src/app/page.tsx`
- `src/components/ui/button.tsx`
