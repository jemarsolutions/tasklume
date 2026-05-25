"use client";

import { Calendar, Pencil, Trash2 } from "lucide-react";
import type { Task, TaskStatus } from "@/lib/tasks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const statusLabels: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

const priorityClass: Record<Task["priority"], string> = {
  low: "badge-neon-green",
  medium: "badge-neon-purple",
  high: "badge-neon-warn",
};

type TaskCardProps = {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: TaskStatus) => void;
};

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const dueDate = task.due_date
    ? new Date(task.due_date).toLocaleDateString()
    : null;

  return (
    <article
      className={cn(
        "glass-panel rounded-xl p-4 transition-all hover:border-neon-green/40 hover:shadow-[0_0_32px_oklch(0.6_0.22_300/0.2)]",
        task.status === "done" && "opacity-70"
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={cn(
                "text-base font-semibold leading-snug",
                task.status === "done" && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </h3>
            <Badge
              variant="outline"
              className={cn("capitalize", priorityClass[task.priority])}
            >
              {task.priority}
            </Badge>
          </div>
          {task.description && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {task.description}
            </p>
          )}
          {dueDate && (
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="size-3.5" />
              Due {dueDate}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={task.status}
            onValueChange={(value) => onStatusChange(value as TaskStatus)}
          >
            <SelectTrigger className="w-[140px]" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(statusLabels) as TaskStatus[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {statusLabels[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" onClick={onEdit} aria-label="Edit task">
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            aria-label="Delete task"
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </div>
    </article>
  );
}
