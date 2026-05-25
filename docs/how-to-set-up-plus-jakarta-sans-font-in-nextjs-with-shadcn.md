# How to set up Plus Jakarta Sans font in Next.js with shadcn

## When to use

Default Geist/shadcn font wiring looks off (circular `--font-sans` CSS) or you want a readable modern sans for a dashboard app.

## Font: Plus Jakarta Sans

`src/app/layout.tsx`:

```ts
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-app-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// on <html>:
className={plusJakarta.variable}
// on <body>:
className="font-sans"
```

Use a **distinct CSS variable name** (`--font-app-sans`) so Tailwind theme does not circular-reference itself.

## Wire into Tailwind / shadcn

`src/app/globals.css` in `@theme inline`:

```css
--font-sans: var(--font-app-sans), ui-sans-serif, system-ui, sans-serif;
--font-heading: var(--font-app-sans), ui-sans-serif, system-ui, sans-serif;
```

## Typography base styles

```css
@layer base {
  body {
    @apply bg-background text-foreground antialiased;
    font-feature-settings: "ss02", "cv02";
    text-rendering: optimizeLegibility;
  }
  h1, h2, h3, h4 {
    @apply font-heading tracking-tight;
  }
}
```

Use `font-heading` on titles. Use `.text-gradient` for neon hero titles (see theme doc).

## Hydration on root (browser extensions)

If console shows mismatches on `<body>` from extensions (e.g. `cz-shortcut-listen`), add `suppressHydrationWarning` on `<html>` and `<body>`. See [how-to-fix-hydration-mismatch-on-html-and-body-from-browser-extensions.md](./how-to-fix-hydration-mismatch-on-html-and-body-from-browser-extensions.md).

## Colors / neon theme

Font setup is separate from colors. For the purple–green neon UI, see [how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md](./how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md).

## Related files

- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/components/layout/page-shell.tsx`
