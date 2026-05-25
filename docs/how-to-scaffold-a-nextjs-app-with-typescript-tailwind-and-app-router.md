# How to scaffold a Next.js app with TypeScript, Tailwind, and App Router

## When to use

Starting a new Next.js project from scratch with modern defaults (App Router, `src/` folder, Tailwind).

## Command used in Tasklume

From an **empty** project folder:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack --yes
```

| Flag | Meaning |
| --- | --- |
| `.` | Create in current directory |
| `--typescript` | TypeScript template |
| `--tailwind` | Tailwind CSS |
| `--eslint` | ESLint config |
| `--app` | App Router (not Pages Router) |
| `--src-dir` | Code under `src/` |
| `--import-alias "@/*"` | Short imports like `@/components/...` |
| `--turbopack` | Faster dev bundler |
| `--yes` | Non-interactive defaults |

## What you get

- `src/app/` — routes and layouts
- `src/app/layout.tsx` — root layout
- `src/app/page.tsx` — home page
- `src/app/globals.css` — global styles
- `package.json` — scripts: `dev`, `build`, `start`, `lint`

## Run locally

```bash
npm run dev
```

## Tips

- Use an empty folder, or create-next-app will refuse to overwrite files.
- On Windows PowerShell, use `;` instead of `&&` between commands if chaining.

## Related files in this repo

- `package.json`
- `src/app/layout.tsx`
- `src/app/page.tsx`
