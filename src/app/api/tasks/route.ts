import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createTask, getTasksByUserId, type TaskPriority, type TaskStatus } from "@/lib/tasks";

async function getSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function GET(request: Request) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tasks = await getTasksByUserId(session.user.id);
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const session = await getSession(request);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const status = body.status as TaskStatus | undefined;
  const priority = body.priority as TaskPriority | undefined;

  const task = await createTask(session.user.id, {
    title,
    description: body.description ?? null,
    status,
    priority,
    due_date: body.due_date ?? null,
  });

  return NextResponse.json(task, { status: 201 });
}
