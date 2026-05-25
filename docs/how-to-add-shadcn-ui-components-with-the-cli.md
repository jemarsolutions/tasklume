# How to add shadcn/ui components with the CLI

## When to use

You need more UI pieces (forms, dialogs, toasts) after `shadcn init`.

## Command

```bash
npx shadcn@latest add input label card checkbox select textarea dialog badge sonner -y
```

- `-y` — accept defaults without prompts
- Components land in `src/components/ui/`

## Tasklume components added

| Component | Used for |
| --- | --- |
| `input`, `label` | Auth + task forms |
| `card` | Auth layout |
| `dialog` | Create/edit task modal |
| `select` | Status, priority |
| `badge` | Priority, filter counts |
| `sonner` | Toast notifications |
| `button` | Actions (from init) |

## Toaster in root layout

```tsx
import { Toaster } from "@/components/ui/sonner";

// inside <body>
<Toaster richColors position="top-right" />
```

## Usage in client components

```tsx
"use client";
import { toast } from "sonner";

toast.success("Task created");
toast.error("Something went wrong");
```

## Tip

Add components **as you need them** — keeps the repo small and each doc tied to one feature.

## Related files

- `components.json`
- `src/components/ui/*`
