# How to set the homepage logo as favicon in Next.js App Router (for production)

## When to use

You want the browser tab icon to match your in-app logo (gradient + checkmark) in **dev and production**.

## Files in `src/app/`

| File | Purpose |
| --- | --- |
| `icon.svg` | Default favicon (modern browsers) |
| `apple-icon.svg` | Apple touch icon (home screen) |

Next.js **automatically** serves these from the `app/` directory in dev and production builds (Vercel, etc.). No extra `public/` copy needed.

## Match the homepage logo

Homepage uses purple→green gradient + `CheckSquare` (white). The SVG uses:

- Gradient: `#b07cff` → `#5ee9a8` (neon purple/green)
- Rounded square background (`rx="7"` on 32×32)
- White stroked square + check inside

## Remove the default Next favicon

Delete `src/app/favicon.ico` if present — otherwise the old generic icon can override your custom one.

## Explicit metadata (optional but used in Tasklume)

`src/app/layout.tsx`:

```ts
export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: [{ url: "/apple-icon.svg", sizes: "180x180", type: "image/svg+xml" }],
  },
};
```

## Verify

1. `npm run dev` → open site → check browser tab icon.
2. `npm run build && npm run start` → same check (production mode).
3. Hard refresh (Ctrl+Shift+R) if the old icon is cached.

## Related files

- `src/app/icon.svg`
- `src/app/apple-icon.svg`
- `src/app/layout.tsx`
- `src/app/page.tsx` (homepage logo)
