# How to fix hydration mismatch on html and body from browser extensions

## When to use

Console shows:

```txt
A tree hydrated but some attributes of the server rendered HTML didn't match the client
```

Diff on `<body>` shows something like:

```diff
- cz-shortcut-listen="true"
```

Your code did not add that attribute — a **browser extension** injected it before React hydrated.

## Fix (root layout only)

`src/app/layout.tsx`:

```tsx
<html lang="en" suppressHydrationWarning>
  <body className="..." suppressHydrationWarning>
```

`suppressHydrationWarning` tells React to ignore attribute/text differences on **that element only** (not children).

## This is not a substitute for fixing app bugs

Only use on `<html>` / `<body>` for known extension noise. If mismatches appear on components you own, fix the real cause (dates, `window`, invalid HTML nesting, etc.).

## Verify

Test in incognito with extensions disabled — warning may disappear entirely.

## Related files

- `src/app/layout.tsx`
