# How to build a task dashboard with filtering and status updates

## When to use

Main app UI: list tasks, filter by status, create/edit in a dialog, change status inline.

## Architecture

```
dashboard/page.tsx (Server)
  → getServerSession() + getTasksByUserId()
  → <TaskDashboard initialTasks={tasks} /> (Client)

TaskDashboard
  → filter state, fetch refresh
  → TaskCard (per task)
  → TaskFormDialog (create/edit)
```

## Server page

`src/app/dashboard/page.tsx`:

1. `getServerSession()` — redirect if missing
2. `getTasksByUserId(session.user.id)` — initial data
3. Render `AppHeader` + `TaskDashboard`

## Client dashboard features

| Feature | Implementation |
| --- | --- |
| Filter tabs | `useState<"all" \| TaskStatus>` + `useMemo` filter |
| Counts | Badge per filter from `tasks` array |
| New / Edit | `Dialog` + `TaskFormDialog` → POST or PATCH `/api/tasks` |
| Status change | `Select` on card → PATCH with `{ status }` |
| Delete | DELETE `/api/tasks/[id]` → remove from state |
| Toasts | `sonner` on success/error |

## Task card

- Title, description, priority badge, optional due date
- Status dropdown triggers `onStatusChange`
- Edit opens dialog with existing values
- Delete with confirmation via immediate delete (add confirm dialog if you want)

## Optimistic vs refresh

Tasklume updates local state after API success; `refreshTasks()` re-fetches list after save for consistency.

## Extend later (ideas for learning)

- Drag-and-drop columns (todo / in progress / done)
- Search by title
- Due date reminders

## UI (neon theme)

Dashboard uses `.text-gradient` on the title, `glass-panel` task cards, and neon priority badges. See [how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md](./how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md).

## Related files

- `src/app/dashboard/page.tsx`
- `src/components/tasks/task-dashboard.tsx`
- `src/components/tasks/task-card.tsx`
- `src/components/tasks/task-form-dialog.tsx`
- `src/components/layout/app-header.tsx`
