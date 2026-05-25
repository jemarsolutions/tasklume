import { sql } from "@/lib/db";

export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateTaskInput = {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_date?: string | null;
};

export type UpdateTaskInput = Partial<CreateTaskInput>;

export async function getTasksByUserId(userId: string): Promise<Task[]> {
  const rows = await sql`
    SELECT id, user_id, title, description, status, priority, due_date, created_at, updated_at
    FROM tasks
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
  `;
  return rows as Task[];
}

export async function getTaskById(
  taskId: string,
  userId: string
): Promise<Task | null> {
  const rows = await sql`
    SELECT id, user_id, title, description, status, priority, due_date, created_at, updated_at
    FROM tasks
    WHERE id = ${taskId} AND user_id = ${userId}
    LIMIT 1
  `;
  const task = rows[0];
  return task ? (task as Task) : null;
}

export async function createTask(
  userId: string,
  input: CreateTaskInput
): Promise<Task> {
  const status = input.status ?? "todo";
  const priority = input.priority ?? "medium";

  const rows = await sql`
    INSERT INTO tasks (user_id, title, description, status, priority, due_date)
    VALUES (
      ${userId},
      ${input.title},
      ${input.description ?? null},
      ${status},
      ${priority},
      ${input.due_date ?? null}
    )
    RETURNING id, user_id, title, description, status, priority, due_date, created_at, updated_at
  `;
  return rows[0] as Task;
}

export async function updateTask(
  taskId: string,
  userId: string,
  input: UpdateTaskInput
): Promise<Task | null> {
  const existing = await getTaskById(taskId, userId);
  if (!existing) return null;

  const title = input.title ?? existing.title;
  const description =
    input.description !== undefined ? input.description : existing.description;
  const status = input.status ?? existing.status;
  const priority = input.priority ?? existing.priority;
  const due_date =
    input.due_date !== undefined ? input.due_date : existing.due_date;

  const rows = await sql`
    UPDATE tasks
    SET
      title = ${title},
      description = ${description},
      status = ${status},
      priority = ${priority},
      due_date = ${due_date},
      updated_at = NOW()
    WHERE id = ${taskId} AND user_id = ${userId}
    RETURNING id, user_id, title, description, status, priority, due_date, created_at, updated_at
  `;
  return rows[0] ? (rows[0] as Task) : null;
}

export async function deleteTask(
  taskId: string,
  userId: string
): Promise<boolean> {
  const rows = await sql`
    DELETE FROM tasks
    WHERE id = ${taskId} AND user_id = ${userId}
    RETURNING id
  `;
  return rows.length > 0;
}
