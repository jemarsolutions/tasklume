# How to install and initialize shadcn/ui in a Next.js app with Tailwind v4

## When to use

You want accessible, copy-paste UI components (Button, Card, Dialog, etc.) styled with Tailwind and CSS variables.

## Steps

### 1. Initialize shadcn (after Next.js + Tailwind exist)

```bash
npx shadcn@latest init -y --defaults
```

This creates:

- `components.json` — shadcn config (paths, style, Tailwind file)
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
- `src/components/ui/button.tsx` — first component
- Updates `src/app/globals.css` with design tokens

### 2. Configure aliases (already set if you used `@/*`)

In `components.json`:

```json
"aliases": {
  "components": "@/components",
  "utils": "@/lib/utils",
  "ui": "@/components/ui"
}
```

### 3. Add more components later

```bash
npx shadcn@latest add input label card dialog -y
```

## Key files

| File | Role |
| --- | --- |
| `components.json` | Registry and paths |
| `src/lib/utils.ts` | `cn()` for class names |
| `src/app/globals.css` | Theme variables (`--primary`, etc.) |

## Tasklume note

This project uses shadcn v4 with **base-nova** style and **@base-ui/react** primitives under the hood.

## Related docs

- [how-to-add-shadcn-ui-components-with-the-cli.md](./how-to-add-shadcn-ui-components-with-the-cli.md)
