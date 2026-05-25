import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  deleteTask,
  getTaskById,
  updateTask,
  type TaskPriority,
  type TaskStatus,
} from "@/lib/tasks";

async function getSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: RouteContext) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const task = await getTaskById(id, session.user.id);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(task);
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();

  const task = await updateTask(id, session.user.id, {
    title: typeof body.title === "string" ? body.title.trim() : undefined,
    description: body.description,
    status: body.status as TaskStatus | undefined,
    priority: body.priority as TaskPriority | undefined,
    due_date: body.due_date,
  });

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(task);
}

export async function DELETE(request: Request, context: RouteContext) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteTask(id, session.user.id);

  if (!deleted) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
