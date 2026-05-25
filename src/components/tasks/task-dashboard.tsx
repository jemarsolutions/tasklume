"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { Task, TaskPriority, TaskStatus } from "@/lib/tasks";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { TaskCard } from "@/components/tasks/task-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Filter = "all" | TaskStatus;

export function TaskDashboard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  const counts = useMemo(() => {
    return {
      all: tasks.length,
      todo: tasks.filter((t) => t.status === "todo").length,
      in_progress: tasks.filter((t) => t.status === "in_progress").length,
      done: tasks.filter((t) => t.status === "done").length,
    };
  }, [tasks]);

  async function refreshTasks() {
    const res = await fetch("/api/tasks");
    if (!res.ok) {
      toast.error("Failed to load tasks");
      return;
    }
    const data = (await res.json()) as Task[];
    setTasks(data);
  }

  async function handleDelete(taskId: string) {
    const res = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Could not delete task");
      return;
    }
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    toast.success("Task deleted");
  }

  async function handleStatusChange(taskId: string, status: TaskStatus) {
    const res = await fetch(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      toast.error("Could not update status");
      return;
    }
    const updated = (await res.json()) as Task;
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
  }

  function openCreate() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "todo", label: "To do" },
    { key: "in_progress", label: "In progress" },
    { key: "done", label: "Done" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-gradient">Your tasks</span>
          </h1>
          <p className="text-base text-muted-foreground">
            Create, filter, and track tasks by status and priority.
          </p>
        </div>
        <Button size="lg" onClick={openCreate}>
          New task
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map(({ key, label }) => (
          <Button
            key={key}
            variant={filter === key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(key)}
          >
            {label}
            <Badge
              variant="secondary"
              className="ml-1 border-neon-purple/30 bg-neon-purple/10 text-neon-green"
            >
              {counts[key]}
            </Badge>
          </Button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-dashed border-neon-green/30 p-12 text-center">
          <p className="text-base text-muted-foreground">
            {filter === "all"
              ? "No tasks yet. Create your first one!"
              : `No tasks in "${filter.replace("_", " ")}".`}
          </p>
          {filter === "all" && (
            <Button className="mt-4" onClick={openCreate}>
              Create task
            </Button>
          )}
        </div>
      ) : (
        <ul className="grid gap-3">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                onEdit={() => openEdit(task)}
                onDelete={() => handleDelete(task.id)}
                onStatusChange={(status) => handleStatusChange(task.id, status)}
              />
            </li>
          ))}
        </ul>
      )}

      <TaskFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        task={editingTask}
        onSaved={async (saved) => {
          if (editingTask) {
            setTasks((prev) =>
              prev.map((t) => (t.id === saved.id ? saved : t))
            );
          } else {
            setTasks((prev) => [saved, ...prev]);
          }
          await refreshTasks();
        }}
      />
    </div>
  );
}
