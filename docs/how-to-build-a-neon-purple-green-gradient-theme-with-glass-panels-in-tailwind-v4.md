# How to build a neon purple–green gradient theme with glass panels in Tailwind v4

## When to use

You want a **modern dark UI** with neon contrast: purple + green gradients, glowing accents, and frosted glass cards.

## Core CSS variables

In `src/app/globals.css` `:root`:

```css
:root {
  --neon-purple: oklch(0.68 0.26 300);
  --neon-green: oklch(0.78 0.22 155);
  --background: oklch(0.11 0.045 285);
  --foreground: oklch(0.97 0.02 285);
  --primary: oklch(0.68 0.26 300);
  --accent: oklch(0.78 0.22 155);
  --border: oklch(0.55 0.14 300 / 0.35);
  --ring: oklch(0.78 0.22 155);
}
```

Register in `@theme inline` so Tailwind utilities work:

```css
--color-neon-purple: var(--neon-purple);
--color-neon-green: var(--neon-green);
```

Then use `text-neon-green`, `border-neon-purple/40`, `from-neon-purple`, etc.

## Page gradient background

Utility `.page-surface` — layered radial gradients (purple top-left, green top-right) + dark linear base. Used via `PageShell` on home, auth, and dashboard.

## Reusable utilities (same file)

| Class | Purpose |
| --- | --- |
| `.text-gradient` | Purple → green gradient text on headings |
| `.glass-panel` | Frosted card: blur, neon border, soft shadow |
| `.neon-glow-purple` | Purple glow on icons / logo boxes |
| `.neon-border-gradient` | Gradient border (auth card, dialogs) |
| `.badge-neon-green` / `.badge-neon-purple` | Priority badges on task cards |

## Buttons (shadcn)

In `src/components/ui/button.tsx`, default variant:

```txt
bg-gradient-to-r from-neon-purple to-neon-green
+ box-shadow glow
```

Outline variant: glass + neon border on hover.

## Inputs

Neon focus ring: `focus-visible:border-neon-green/60 focus-visible:ring-neon-green/25`.

## Where it’s used in Tasklume

- `src/app/page.tsx` — hero, gradient title
- `src/components/layout/app-header.tsx` — glass header, gradient logo
- `src/components/auth/auth-form.tsx` — `glass-panel` card
- `src/components/tasks/task-card.tsx` — glass tasks + neon priority badges
- `src/components/tasks/task-form-dialog.tsx` — glass dialog

## Contrast tip

Keep **foreground** near `oklch(0.97 …)` on **background** near `oklch(0.11 …)`. Use neon colors for accents and CTAs, not long body paragraphs.

## Related docs

- [how-to-set-up-plus-jakarta-sans-font-in-nextjs-with-shadcn.md](./how-to-set-up-plus-jakarta-sans-font-in-nextjs-with-shadcn.md)

## Related files

- `src/app/globals.css`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
